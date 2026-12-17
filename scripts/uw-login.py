"""Drive the known Ovid shell prompts after OpenSSH authenticates.

Unknown prompts fall back to a normal interactive SSH terminal. Never parse,
record, or automatically answer passwords or MFA prompts.
"""
import errno
import os
import pty
import re
import select
import sys
import termios
import time
import tty

# Ovid's interactive shell may surround its prompt with ANSI colors,
# bracketed-paste controls, OSC shell integration markers and title updates.
# Strip only terminal control sequences, not visible text, before matching.
OSC = re.compile(rb"\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)")
CSI = re.compile(rb"\x1b\[[0-?]*[ -/]*[@-~]")
OTHER_ESCAPE = re.compile(rb"\x1b(?:[()][0-2A-Za-z]|[=>])")
PROMPT = re.compile(rb"(?:^|[\r\n])[ \t]*ovid[0-9]*\$[ \t]*$")
SUCCESS = re.compile(rb"(?:^|\r?\n)UW_NERVE_PUBLISH_OK\r?\n")


def visible_output(data):
    return OTHER_ESCAPE.sub(b"", CSI.sub(b"", OSC.sub(b"", data)))


def run(socket, target, command):
    pid, fd = pty.fork()
    if pid == 0:
        os.execvp("ssh", ["ssh", "-tt", "-S", socket, "-o", "ControlMaster=no",
                         "-o", "BatchMode=yes", target])

    old = termios.tcgetattr(sys.stdin.fileno())
    state = "login"
    deadline = time.monotonic() + 30
    tail = b""
    success = False
    try:
        tty.setraw(sys.stdin.fileno())
        while True:
            readable, _, _ = select.select([fd, sys.stdin.fileno()], [], [], 1)
            if fd in readable:
                try:
                    data = os.read(fd, 65536)
                except OSError as exc:
                    if exc.errno == errno.EIO:
                        break
                    raise
                if not data:
                    break
                os.write(sys.stdout.fileno(), data)
                tail = (tail + data)[-8192:]
                visible = visible_output(tail)
                if SUCCESS.search(visible):
                    success = True
                if state != "manual" and PROMPT.search(visible):
                    tail = b""
                    if state == "login":
                        os.write(fd, b"actas - uwnerve\r")
                        state = "actas"
                        deadline = time.monotonic() + 30
                    elif state == "actas":
                        os.write(fd, command.encode() + b"\r")
                        state = "publish"
                        deadline = time.monotonic() + 600
                    elif state == "publish":
                        # Never assume the command succeeded simply because
                        # the prompt came back; success must have been printed.
                        os.write(fd, b"exit\r")
                        state = "exit-shared"
                        deadline = time.monotonic() + 15
                    elif state == "exit-shared":
                        os.write(fd, b"exit\r")
                        state = "exit-personal"
                        deadline = time.monotonic() + 15
            if state != "manual" and time.monotonic() > deadline:
                if state in ("login", "actas"):
                    message = ("\r\nUnexpected Ovid prompt. Finish any UW authentication; "
                               "if not already uwnerve, type actas - uwnerve.\r\n"
                               "Then paste the prepared publish command (also on the clipboard):\r\n"
                               + command + "\r\nWhen finished, type exit until disconnected.\r\n")
                elif state == "publish":
                    message = ("\r\nPublish is taking longer than expected. Let it finish; "
                               "then type exit until disconnected.\r\n")
                else:
                    message = "\r\nType exit until disconnected.\r\n"
                os.write(sys.stdout.fileno(), message.encode())
                state = "manual"
            if sys.stdin.fileno() in readable:
                keys = os.read(sys.stdin.fileno(), 1024)
                if not keys:
                    break
                # A user taking over the terminal disables automatic commands.
                if state != "manual":
                    state = "manual"
                    os.write(sys.stdout.fileno(), (
                        "\r\nManual control enabled. If needed, type actas - uwnerve, then:\r\n"
                        + command + "\r\nType exit when finished.\r\n").encode())
                os.write(fd, keys)
    finally:
        termios.tcsetattr(sys.stdin.fileno(), termios.TCSADRAIN, old)
        os.close(fd)
        _, child_status = os.waitpid(pid, 0)
    if not success or child_status != 0:
        print("Publish was not confirmed by Ovid. No success will be reported.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit("Expected SSH socket, host and prepared publish command.")
    sys.exit(run(*sys.argv[1:]))
