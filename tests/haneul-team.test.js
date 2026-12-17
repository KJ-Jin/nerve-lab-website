import test from 'node:test';
import assert from 'node:assert/strict';
import team from '../src/content/team.js';
import { TeamPage } from '../src/pages/team.js';
import { TeamGroupPage } from '../src/pages/team-group.js';

const basic = team.groups.find(group => group.id === 'basic');
const clinical = team.groups.find(group => group.id === 'clinical');

test('Team landing page has two vertically stacked clickable group-photo slots, without the PI portrait', () => {
  const landing = String(TeamPage());
  assert.equal(team.groups.length, 2);
  assert.equal((landing.match(/class="team-division-card"/g) || []).length, 2);
  assert.equal((landing.match(/class="team-division-placeholder"/g) || []).length, 0);
  assert.ok(landing.includes('src="images/team/basic-science-team.webp"'));
  assert.ok(landing.includes('src="images/team/clinical-team.webp"'));
  assert.ok(landing.includes('Basic Science Lab Team'));
  assert.ok(landing.includes('href="./team/basic-science/"'));
  assert.ok(landing.includes('href="./team/clinical-research/"'));
  assert.ok(!landing.includes('Yusha'));
  assert.ok(!landing.includes('pi-block'));
  assert.ok(landing.indexOf('href="./team/basic-science/"') < landing.indexOf('href="./team/clinical-research/"'));
  assert.ok(!landing.includes('Our Team'));
  assert.ok(!landing.includes('Translational Team'));
  assert.ok(!landing.includes('class="member-card"'));
  assert.ok(!landing.includes('class="collaborator-card"'));
});

test('Haneul Ryou and Joyce Liu are on both teams', () => {
  assert.ok(basic.members.some(member => member.name === 'Haneul Ryou'));
  assert.ok(basic.members.some(member => member.name === 'Joyce Liu'));
  assert.equal(clinical.members.length, 5);
  const haneul = basic.members.find(person => person.name === 'Haneul Ryou');
  assert.equal(haneul.role, 'Medical Student Research Fellow');
  assert.equal(haneul.photo, 'images/team/haneul-ryou.webp');
  assert.match(haneul.bio, /socioeconomic barriers to care/);
  assert.match(haneul.bio, /cafe hopping, cooking, reading, and running!/);
  const joyce = basic.members.find(person => person.name === 'Joyce Liu');
  assert.equal(joyce.photo, 'images/team/joyce-liu.png');
  assert.match(joyce.bio, /cardiovascular research/);
  assert.equal(basic.members.length, 5);
  assert.equal(clinical.members.length, 5);
});

test('Member cards appear on both teams, with clinical PIs unchanged', () => {
  const basics = String(TeamGroupPage(basic));
  const clinic = String(TeamGroupPage(clinical));
  assert.equal((basics.match(/class="member-card"/g) || []).length, 5);
  assert.equal((clinic.match(/class="member-card"/g) || []).length, 12);
  assert.ok(basics.includes('Team Members'));
  assert.ok(basics.includes('images/team/haneul-ryou.webp'));
  assert.ok(basics.includes('images/team/joyce-liu.png'));
  assert.ok(clinic.includes('class="team-members-section"'));
  assert.ok(clinic.includes('images/team/haneul-ryou.webp'));
  assert.ok(clinic.includes('images/team/joyce-liu.png'));
  assert.ok(clinic.includes('Joyce Liu'));
  assert.ok(clinic.includes('Haneul Ryou'));
  assert.ok(clinic.includes('Clinical Research Collaborators'));
  for (const page of [basics, clinic]) {
    assert.ok(page.includes('href="./team/"'));
    assert.ok(!page.includes('New member'));
  }
});

test('Basic Sciences details begin with Katie as PI followed by five members', () => {
  const page = String(TeamGroupPage(basic));
  assert.ok(page.includes('Principal Investigator'));
  assert.ok(page.includes('Yusha'));
  assert.ok(page.indexOf('Yusha') < page.indexOf('Sean Yuan'));
  assert.ok(page.indexOf('class="pi-block"') < page.indexOf('class="team-members-section"'));
  assert.equal(team.pi.photo, 'images/team/yusha-katie-liu.jpg');
  assert.ok(page.includes('images/team/yusha-katie-liu.jpg'));
  assert.ok(!page.includes('images/team/clinical-pis-sprite.webp'));
  assert.ok(page.includes('Dr. Yusha “Katie” Liu is a surgeon scientist'));
  assert.ok(page.includes('projects examining axonal injury, muscle denervation and reinnervation, and regeneration'));
  assert.ok(page.includes('molecular and cell culture-based methods to animal models of peripheral nerve injury'));
  for (const [label, href] of Object.entries(team.pi.bioLinks)) {
    assert.ok(page.includes(`href="${href}"`), `Missing biography link for ${label}`);
    assert.ok(page.includes(`>${label}</a>`), `Link label missing: ${label}`);
  }
  assert.equal((page.match(/href="https:\/\/ndrg\.uw\.edu\/"/g) || []).length >= 1, true);
  assert.ok(!page.includes('([https://'));
});

test('Clinical PIs keep their portraits in the requested W layout order', () => {
  const page = String(TeamGroupPage(clinical));
  assert.equal(clinical.principalInvestigators.length, 7);
  const names = [
    'Jeffrey B. Friedrich, MD',
    'Aaron E. Bunnell, MD',
    'Benjamin L. Grannan, MD',
    'Yusha “Katie” Liu, MD, PhD',
    'Sarah M. Smith, MD',
    'Christopher S. Crowe, MD',
    'Whitney M. Morean, PhD',
  ];
  const departments = ['Surgery', 'Rehabilitation Medicine', 'Neurosurgery', 'Surgery', 'Rehabilitation Medicine', 'Surgery', 'Rehabilitation Psychology'];
  for (let i=0; i<names.length; i++) {
    assert.equal(clinical.principalInvestigators[i].name, names[i]);
    assert.equal(clinical.principalInvestigators[i].role, departments[i]);
    assert.ok(page.includes(`<div class="member-role">${departments[i]}</div>`));
    assert.equal(clinical.principalInvestigators[i].photo, i === 3 ? 'images/team/clinical-pis/katie-liu.webp' : 'images/team/clinical-pis-sprite.webp');
    assert.equal(clinical.principalInvestigators[i].photoPosition, ['66.666667%', '16.666667%', '33.333333%', undefined, '83.333333%', '50%', '100%'][i]);
    assert.ok(page.includes(names[i]));
  }
  assert.equal(clinical.members.length, 5);
  assert.ok(page.includes('Principal Investigators'));
  assert.ok(page.includes('class="team-members-section"'));
  assert.equal((page.match(/class="member-card"/g) || []).length, 12);
  assert.equal(clinical.collaborators.items.length, 3);
  assert.deepEqual(clinical.collaborators.items.map(c=>c.name), ['Christopher Dy, MD, MPH', 'David Brogan, MD', 'Wesley Thayer, MD, PhD']);
});


test('Illustrated group portrait is uploaded with a correct team label and remains uncropped', async () => {
  const { statSync, readFileSync } = await import('node:fs');
  assert.equal(basic.title, 'Basic Science Lab Team');
  assert.equal(basic.photo, 'images/team/basic-science-team.webp');
  assert.ok(statSync(new URL('../images/team/basic-science-team.webp', import.meta.url)).size > 10000);
  const landing = String(TeamPage());
  assert.ok(landing.includes('Illustration of six Basic Science Lab Team members'));
  const styles = readFileSync(new URL('../src/styles/pages/team.css', import.meta.url), 'utf8');
  assert.ok(styles.includes('aspect-ratio: 1920 / 819'));
  assert.ok(styles.includes('object-fit: contain;'));
});


test('Clinical Team photo is a permanent asset and its full waterfront illustration is shown uncropped', async () => {
  const { statSync, readFileSync } = await import('node:fs');
  assert.equal(clinical.title, 'Clinical Research Team');
  assert.equal(clinical.photo, 'images/team/clinical-team.webp');
  assert.ok(statSync(new URL('../images/team/clinical-team.webp', import.meta.url)).size > 20000);
  const landing = String(TeamPage());
  assert.ok(landing.includes('Illustrated portrait of seven Clinical Team members'));
  assert.ok(landing.includes('team-division-photo--clinical'));
  const styles = readFileSync(new URL('../src/styles/pages/team.css', import.meta.url), 'utf8');
  assert.match(styles, /\.team-division-photo--clinical\s*\{[^}]*aspect-ratio:\s*16\s*\/\s*9;/);
  assert.ok(styles.includes('object-fit: contain;'));
});


test('Navigation provides accessible dropdown links to both Team sections', async () => {
  const { readFileSync } = await import('node:fs');
  const markup = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const nav = readFileSync(new URL('../src/lib/nav.js', import.meta.url), 'utf8');
  assert.ok(markup.includes('id="team-menu"'));
  assert.ok(markup.includes('id="team-dropdown-toggle"'));
  assert.ok(markup.includes('aria-controls="team-submenu"'));
  assert.ok(markup.includes('href="./team/basic-science/" data-page="team-basic">Basic Science Lab Team</a>'));
  assert.ok(markup.includes('href="./team/clinical-research/" data-page="team-clinical">Clinical Research Team</a>'));
  assert.ok(nav.includes("['research', 'team', 'news']"));
  assert.ok(nav.includes("teamMenu.wrapper.classList.toggle('current'"));
});

test('Clinical principal investigators form a staggered W: four above, three centered', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../src/styles/pages/team.css', import.meta.url), 'utf8');
  assert.match(css, /\.clinical-pi-section \.members-grid\s*\{[^}]*grid-template-columns:\s*repeat\(8, minmax\(0, 1fr\)\)/);
  assert.match(css, /\.clinical-pi-section \.member-card\s*\{[^}]*grid-column:\s*span 2/);
  for (const [n, col] of [[5, 2], [6, 4], [7, 6]]) {
    assert.ok(css.includes(`.clinical-pi-section .member-card:nth-child(${n}) {\n  grid-column: ${col} / span 2;`), 'staggered placement for card ' + n);
  }
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.clinical-pi-section \.member-card:nth-child\(n\)\s*\{[^}]*grid-column:\s*auto/);
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.clinical-pi-section \.members-grid\s*\{[^}]*repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(css, /@media \(max-width: 640px\)[\s\S]*?\.clinical-pi-section \.members-grid\s*\{[^}]*grid-template-columns:\s*1fr/);
  const surname = name => name.split(',')[0].trim().split(' ').at(-1);
  const pi = clinical.principalInvestigators.map(person => person.name);
  assert.deepEqual(pi, [
    'Jeffrey B. Friedrich, MD',
    'Aaron E. Bunnell, MD',
    'Benjamin L. Grannan, MD',
    'Yusha “Katie” Liu, MD, PhD',
    'Sarah M. Smith, MD',
    'Christopher S. Crowe, MD',
    'Whitney M. Morean, PhD',
  ]);
  const members = clinical.members.filter(person => person.role === 'Medical Student Research Fellow').map(person => surname(person.name));
  assert.deepEqual(members, [...members].sort((a,b) => a.localeCompare(b, 'en')));
});


test('Clinical PI portraits use the original screenshot framing and undistorted square cards', async () => {
  const { readFileSync, statSync } = await import('node:fs');
  const sprite = 'images/team/clinical-pis-sprite.webp';
  assert.ok(statSync(new URL('../'+sprite, import.meta.url)).size > 20000);
  const page = String(TeamGroupPage(clinical));
  const positions = ['66.666667%', '16.666667%', '33.333333%', undefined, '83.333333%', '50%', '100%'];
  assert.equal(clinical.principalInvestigators.length, positions.length);
  assert.equal((page.match(/src="images\/team\/clinical-pis-sprite.webp"/g) || []).length, 6);
  const katie = 'images/team/clinical-pis/katie-liu.webp';
  assert.ok(statSync(new URL('../'+katie, import.meta.url)).size > 0);
  assert.equal((page.match(/src="images\/team\/clinical-pis\/katie-liu.webp"/g) || []).length, 1);
  for (const [i, pi] of clinical.principalInvestigators.entries()) {
    assert.equal(pi.photo, i === 3 ? katie : sprite);
    assert.equal(pi.photoPosition, positions[i]);
    if (positions[i]) assert.ok(page.includes(`object-position: ${positions[i]} center`));
  }
  const css = readFileSync(new URL('../src/styles/components/member-card.css', import.meta.url), 'utf8');
  assert.match(css, /\.member-card \.portrait\s*\{\s*aspect-ratio:\s*1;/);
  assert.match(css, /\.portrait img\s*\{[^}]*object-fit:\s*cover/);
});

test('Clinical PI portraits use the exact original screenshot grid size and W arrangement', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../src/styles/pages/team.css', import.meta.url), 'utf8');
  const responsive = readFileSync(new URL('../src/styles/photo-sizing.css', import.meta.url), 'utf8');
  assert.match(css, /\.clinical-pi-section \.members-grid\s*\{[^}]*grid-template-columns:\s*repeat\(8, minmax\(0, 1fr\)\)/);
  assert.match(responsive, /\.members-grid\s*\{[^}]*max-width:\s*970px/);
  assert.match(responsive, /\.team-group-detail\s*\{[^}]*max-width:\s*1000px/);
  assert.ok(!css.includes('max-width: 1260px'), 'no oversized clinical grid');
  assert.ok(!css.includes('Individual clinical PI framing adjustments'), 'other faces keep their natural framing');
  assert.ok(!css.includes('transform: scale(0.88)'), 'Aaron framing must be in the image, not a CSS border');
  assert.equal(clinical.principalInvestigators[1].photo, 'images/team/clinical-pis-sprite.webp');
  assert.equal(clinical.principalInvestigators.length, 7);
});


test('Clinical team members precede collaborators with manager first, alphabetized fellows and real portraits', async () => {
  const { statSync, readFileSync } = await import('node:fs');
  const page = String(TeamGroupPage(clinical));
  const expected = [
  {
    "name": "Sara DePaoli",
    "role": "Research Manager",
    "photo": "images/team/clinical-team-sara-depaoli.webp"
  },
  {
    "name": "Ashtyn Moser",
    "role": "Medical Student Research Fellow",
    "photo": "images/team/clinical-team-ashtyn-moser.webp"
  },
  {
    "name": "Haneul Ryou",
    "role": "Medical Student Research Fellow",
    "photo": "images/team/haneul-ryou.webp"
  },
  {
    "name": "Jose Segura-Bermudez",
    "role": "Medical Student Research Fellow",
    "photo": "images/team/clinical-team-jose-segura-bermudez.webp"
  },
  {
    "name": "Joyce Liu",
    "role": "Research Scientist",
    "photo": "images/team/joyce-liu.png"
  }
];
  assert.deepEqual(clinical.members, expected);
  assert.equal(clinical.members.at(-1).photo, basic.members.find(p => p.name === 'Joyce Liu').photo);
  assert.equal(clinical.members[2].photo, basic.members.find(p => p.name === 'Haneul Ryou').photo);
  const sectionStart = page.indexOf('class="shell-wide team-group-detail clinical-team-members"');
  const collaboratorStart = page.indexOf('Clinical Research Collaborators');
  assert.ok(sectionStart > page.indexOf('class="clinical-pi-section"'));
  assert.ok(collaboratorStart > sectionStart);
  assert.ok(page.indexOf('class="shell-wide team-group-return"') > collaboratorStart);
  const section = page.slice(sectionStart, page.indexOf('class="shell collaborator-section"', sectionStart));
  assert.ok(section.includes('<h2 class="team-heading">Team Members</h2>'));
  assert.equal((section.match(/class="member-card"/g) || []).length, 5);
  assert.ok(!section.includes('member-description'));
  for (const p of expected) {
    assert.ok(statSync(new URL('../' + p.photo, import.meta.url)).size > 3000);
    assert.ok(section.includes('src="' + p.photo + '"'));
    assert.ok(section.includes('<h3 class="member-name">' + p.name + '</h3>'));
    assert.ok(section.includes('<div class="member-role">' + p.role + '</div>'));
  }
  for (let i = 1; i < expected.length; i++) assert.ok(section.indexOf(expected[i-1].name) < section.indexOf(expected[i].name));
  const styles = readFileSync(new URL('../src/styles/pages/team.css', import.meta.url), 'utf8');
  assert.match(styles, /\.clinical-team-members\s*\{[^}]*border-top:\s*1px solid var\(--line\)/);
  assert.match(styles, /\.clinical-team-members \.member-card:nth-child\(2\)\s*\{[^}]*grid-column:\s*1\s*\/\s*span 2/);
  assert.match(styles, /\.clinical-team-members \.members-grid\s*\{[^}]*grid-template-columns:\s*repeat\(8, minmax\(0, 1fr\)\)/);
  assert.match(styles, /\.clinical-team-members \.member-card\s*\{[^}]*grid-column:\s*span 2/);
  assert.match(styles, /@media \(max-width: 900px\)[\s\S]*?\.clinical-team-members \.members-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(styles, /@media \(max-width: 640px\)[\s\S]*?\.clinical-team-members \.members-grid\s*\{[^}]*grid-template-columns:\s*1fr/);
});
