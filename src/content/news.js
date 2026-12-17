// Lab News page (#news)
// Listed in the order below (newest first). `url` is optional.

export default {
  banner: {
    eyebrow: '',
    title: 'News',
  },

  // Add new conference/event photos to images/news/events/ and list NEWEST FIRST.
  // The newest nine eligible photos appear in Recent Happenings; older photos go to Gallery Archive.
  // Use archiveOnly: true and archiveCategory: 'team' for clinic/lab gatherings.
  // Archived photos without a team category appear under Featured Presentations.
  // Give photos of the same talk a unique archiveGroup to share one event card.
  // When any photo in a group is archived, the card includes all photos in that group.
  gallery: {
    intervalMs: 6000,
    photos: [
      {
        src: "images/news/events/crowe-2026-10-16-pstm-presentation.webp",
        archiveGroup: 'crowe-2026-10-16-pstm',
        alt: "Conference presentation with Northwest Institute for Nerve Injury slide and panel of speakers",
        caption: "Dr. Crowe speaks on “Management of Severe, Delayed Ulnar Neuropathy” at Plastic Surgery: The Meeting 2026 in Houston, Texas.",
        date: "October 16, 2026",
        talkId: "2026-10-16",
      },
      {
        src: "images/news/events/crowe-2026-10-16-pstm-colleagues.webp",
        archiveGroup: 'crowe-2026-10-16-pstm',
        archiveOnly: true,
        alt: "Five conference speakers posing together in front of the podium",
        caption: "Dr. Crowe at the “Management of Severe, Delayed Ulnar Neuropathy” presentation during Plastic Surgery: The Meeting 2026 in Houston, Texas.",
        date: "October 16, 2026",
        talkId: "2026-10-16",
      },
      {
        src: "images/news/events/crowe-2026-10-09-cadaver-course.webp",
        alt: "Faculty and participants working together at a cadaveric surgery course",
        caption: "Dr. Crowe serves as faculty for the “Surgery of the Spastic Elbow and Hand Cadaveric Course” at the Checkpoint Surgical Nerve Master Series in Chicago, IL.",
        date: "October 9–10, 2026",
        talkId: "2026-10-09",
      },
      {
        src: 'images/news/events/aanem-2026.jpg',
        alt: '2026 AANEM Annual Meeting presentation screen and conference attendees',
        caption: 'Dr. Liu speaks on “Surgical Strategies for Functional Upper Extremity Reconstruction After Spinal Cord Injury” at the American Association of Neuromuscular & Electrodiagnostic Medicine Annual Meeting in Orlando, FL.',
        date: 'September 30, 2026',
      },
      {
        src: 'images/news/events/assh-2026-panel.jpg',
        archiveGroup: 'liu-2026-09-19-assh',
        archiveOnly: true, // Keep this panel photo and its original description in Gallery Archive.
        alt: 'Panel discussion at the 2026 American Society for Surgery of the Hand Annual Meeting',
        caption: 'Dr. Liu speaks on “Does Free Functional Muscle Transfer Outperform Nerve-Based Hand Reconstruction?” at the American Society for Surgery of the Hand Annual Meeting, during CCC15: Adult Brachial Plexus Reconstruction: Controversies in Strategy and Priorities, in Boston, MA.',
        date: 'September 19, 2026',
      },
      {
        src: 'images/news/events/assh-2026-presentation.jpg',
        archiveGroup: 'liu-2026-09-19-assh',
        alt: 'Speaker at the podium during the 2026 ASSH Annual Meeting',
        caption: 'Dr. Liu speaks on “Does Free Functional Muscle Transfer Outperform Nerve-Based Hand Reconstruction?” at the American Society for Surgery of the Hand Annual Meeting, during CCC15: Adult Brachial Plexus Reconstruction: Controversies in Strategy and Priorities, in Boston, MA.',
        date: 'September 19, 2026',
      },
      {
        src: "images/news/events/crowe-2026-09-16-assh.webp",
        alt: "Presentation screen and conference audience at the ASSH Annual Meeting",
        caption: "Dr. Crowe speaks on “Nerve Transfer for Wrist Extension and Hand Opening” during the Pre-Course: Nerve and Tendon Transfers for Peripheral Nerve and Spinal Cord Injuries at the American Society for Surgery of the Hand Annual Meeting in Boston, MA.",
        date: "September 16, 2026",
        talkId: "2026-09-16",
      },
      {
        src: "images/news/events/crowe-2026-09-06-ascip.webp",
        alt: "Speaker at a podium beside a presentation on surgical reconstruction in tetraplegia",
        caption: "Dr. Crowe speaks on “Principles of Surgical Reconstruction in Tetraplegia” during the Pre-Course: Upper Extremity Reconstruction for Spinal Cord Injury at the American Spinal Cord Injury Professionals Annual Conference and Expo in Salt Lake City, Utah.",
        date: "September 6, 2026",
        talkId: "2026-09-06",
      },
      {
        src: "images/news/events/crowe-2026-05-21-dublin-presentation.webp",
        archiveGroup: 'crowe-2026-05-21-dublin',
        alt: "Presentation screen showing Standardized Spasticity Examination and Decision-Making Principles",
        caption: "Dr. Crowe speaks on “Standardized Spasticity Examination and Decision-Making Principles” at the 6th International Symposium on Surgery of the Spastic Upper Limb in Dublin, Ireland.",
        date: "May 21, 2026",
        talkId: "2026-05-21",
      },
      {
        src: "images/news/events/crowe-2026-05-22-dublin-colleagues.webp",
        archiveGroup: 'crowe-2026-05-21-dublin',
        archiveOnly: true,
        alt: "Group photograph of three colleagues at the Dublin symposium",
        caption: "Dr. Crowe at the “Standardized Spasticity Examination and Decision-Making Principles” presentation during the 6th International Symposium on Surgery of the Spastic Upper Limb in Dublin, Ireland.",
        date: "May 21, 2026",
        talkId: "2026-05-21",
      },
      {
        src: 'images/news/events/grannan-2026-04-17-ohsu.webp',
        alt: 'Dr. Benjamin Grannan at the OHSU podium beside his Nerve Transfer Surgery for Nerve Injury presentation slide.',
        caption: 'Dr. Grannan speaks on “Nerve Transfer Surgery for Nerve Injury” at the OHSU Stereotactic and Functional Neurosurgery Course in Portland, OR.',
        date: 'April 17, 2026',
      },
      {
        src: 'images/news/events/nerve-clinic-two-year-2025.webp',
        archiveOnly: true,
        archiveCategory: 'team',
        alt: 'Northwest Institute for Nerve Injury multidisciplinary team gathered to celebrate the clinic’s second anniversary',
        caption: 'The Northwest Institute for Nerve Injury at Harborview Medical Center celebrates its two-year anniversary. Our multidisciplinary team is comprised of surgeons, rehabilitation medicine physicians, psychologists, hand and physical therapists, and radiologists. Our clinical staff, including nurses, medical assistants, referral coordinators, and surgery schedulers, work together to provide streamlined care for our patients.',
        captionLinkText: 'Northwest Institute for Nerve Injury at Harborview Medical Center',
        captionLinkUrl: 'https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview',
        date: 'October 2025',
      },
      {
        src: 'images/news/events/assh-2025-presentation.jpg',
        alt: 'Dr. Katie Liu presenting at the 2025 ASSH Annual Meeting',
        caption: 'Dr. Liu speaks on “Patient Selection: Who, When, and What to Prioritize?” at the American Society for Surgery of the Hand Annual Meeting, during Pre-Course 12 – A Little Is A Lot: Brachial Plexus From The Ground Up, in Vancouver, BC, Canada.',
        date: 'October 9, 2025',
      },
      {
        src: 'images/news/events/nerve-clinic-launch-2023.webp',
        archiveOnly: true,
        archiveCategory: 'team',
        alt: 'Northwest Institute for Nerve Injury team together at the launch of the first clinic',
        caption: 'The Northwest Institute for Nerve Injury at Harborview Medical Center launches its first clinic to provide comprehensive care for patients with peripheral nerve injuries, from diagnosis to surgery to rehabilitation.',
        captionLinkText: 'Northwest Institute for Nerve Injury at Harborview Medical Center',
        captionLinkUrl: 'https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview',
        date: 'October 2023',
      },
    ],
  },

  // Dr. Crowe’s speaking engagements, newest first. Photos link by talkId.
  speakingEngagements: [
    {
      "id": "2026-11-14",
      "date": "November 14, 2026",
      "title": "Surgical Techniques for Functional Limb Restoration in Spinal Cord Injury",
      "event": "American Association of Physical Medicine and Rehabilitation Annual Assembly",
      "location": "Orlando, FL"
    },
    {
      "id": "2026-11-05",
      "date": "November 5, 2026",
      "title": "Building Bridges in Spasticity Care: The Interdisciplinary Approach",
      "event": "Harborview Medical Center Occupational Therapy Grand Grounds",
      "location": "Seattle, WA"
    },
    {
      "id": "2026-10-28",
      "date": "October 28, 2026",
      "title": "Current Concepts in Spasticity Surgery",
      "event": "Washington State Hand Study Group",
      "location": "Seattle, WA"
    },
    {
      id: "2026-10-16",
      date: "October 16, 2026",
      title: "Management of Severe, Delayed Ulnar Neuropathy",
      event: "Plastic Surgery: The Meeting 2026",
      location: "Houston, Texas",
    },
    {
      "id": "2026-10-09",
      "date": "October 9–10, 2026",
      "title": "Surgery of the Spastic Elbow and Hand Cadaveric Course (faculty)",
      "event": "Checkpoint Surgical Nerve Master Series",
      "location": "Chicago, IL"
    },
    {
      "id": "2026-09-16",
      "date": "September 16, 2026",
      "title": "Nerve Transfer for Wrist Extension and Hand Opening",
      "event": "American Society for Surgery of the Hand Annual Meeting",
      "location": "Boston, MA",
      "session": "Pre-Course: Nerve and Tendon Transfers for Peripheral Nerve and Spinal Cord Injuries"
    },
    {
      "id": "2026-09-07",
      "date": "September 7, 2026",
      "title": "Spasticity Surgery: Preoperative Evaluation and Patient Selection",
      "event": "American Spinal Cord Injury Professionals Annual Conference and Expo",
      "location": "Salt Lake City, Utah",
      "session": "Pre-Course: Surgical Management of Upper Extremity Spasticity"
    },
    {
      "id": "2026-09-06",
      "date": "September 6, 2026",
      "title": "Principles of Surgical Reconstruction in Tetraplegia",
      "event": "American Spinal Cord Injury Professionals Annual Conference and Expo",
      "location": "Salt Lake City, Utah",
      "session": "Pre-Course: Upper Extremity Reconstruction for Spinal Cord Injury"
    },
    {
      "id": "2026-08-15",
      "date": "August 15, 2026",
      "title": "Reconstruction of the Neurogenic Shoulder after Failed Reinnervation",
      "event": "Checkpoint Surgical Inc, Nerve Summit",
      "location": "Cleveland, OH"
    },
    {
      "id": "2026-08-14",
      "date": "August 14, 2026",
      "title": "Hyperselective Neurectomy for Equinovarus Deformity",
      "event": "Checkpoint Surgical Inc, Nerve Summit",
      "location": "Cleveland, OH"
    },
    {
      "id": "2026-05-21",
      "date": "May 21, 2026",
      "title": "Standardized Spasticity Examination and Decision-Making Principles",
      "event": "6th International Symposium on Surgery of the Spastic Upper Limb",
      "location": "Dublin, Ireland"
    },
    {
      "id": "2026-01-17",
      "date": "January 17, 2026",
      "title": "The Role of Hyperselective Neurectomy in Spasticity Care",
      "event": "Association for Surgery of the Peripheral Nerve",
      "location": "Chula Vista, CA"
    }
  ],

  news: [
    {
      date: 'OCTOBER 2026',
      title: 'Dr. Liu receives ASSH Goldner Award for basic science research',
      description: 'Dr. Yusha Katie Liu received the 2026 J. Leonard Goldner Pioneer Research Award from the American Society for Surgery of the Hand for the highest ranking basic science research grant application for her project, “Induced Pluripotent Stem Cells to Model the Neuromuscular Junction.”',
      url: 'https://www.assh.org/annualmeeting/general-information/awards',
    },
    {
      date: 'OCTOBER 2026',
      title: 'Dr. Crowe receives ASSH Goldner Award for clinical research',
      description: 'Dr. Christopher Crowe received the 2026 J. Leonard Goldner Pioneer Research Award from the American Society for Surgery of the Hand for the highest ranking clinical research grant application for his project, “Electrodiagnostic Features of Hyperselective Neurectomy in the Spastic Upper Limb.”',
      url: 'https://www.assh.org/annualmeeting/general-information/awards',
    },
    {
      date: "JUNE 2026",
      title: "Dr. Smith named AAPM&R 2026 Innovator & Influencer",
      description: "Dr. Sarah Smith was recognized by the American Academy of Physical Medicine and Rehabilitation as a 2026 Innovator & Influencer for her significant contributions to the Northwest Institute for Nerve Injury at Harborview Medical Center. This honor celebrates early- and mid-career physiatrists who have accomplished something innovative or influential within the specialty of PM&R.",
      descriptionLinks: {"Northwest Institute for Nerve Injury at Harborview Medical Center":"https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview"},
      url: "https://rehab.washington.edu/news-and-events/smith-named-aapm-and-r-2026-innovator-and-influencer/",
    },
    {
      date: 'JUNE 2026',
      title: 'Dr. Crowe honored with Educator of the Year award',
      description: 'Dr. Christopher Crowe was named the inaugural Educator of the Year by the University of Washington Hand and Microvascular Surgery Fellowship. Chosen by the hand and microvascular surgery fellows, the new award honors the hand faculty member who has made the greatest impact on trainee education.',
    },
    {
      date: 'JUNE 2026',
      title: 'Dr. Liu awarded NIH grant to examine surface EMG-driven rehabilitation for nerve injury',
      description: 'Dr. Yusha Katie Liu received an NIH early career R03 grant through the National Center for Medical Rehabilitation Research to conduct a two-center randomized clinical trial using surface EMG biofeedback to accelerate functional recovery after peripheral nerve surgery.',
    },
    {
      date: 'JUNE 2026',
      title: 'NIH funding supports collaborative neuroma research',
      description: 'Dr. Aakanksha Jain received an NIH R03 grant through the HEAL Initiative. This funding supports a collaboration with Dr. Katie Liu examining the role of T cells in painful human neuromas.',
    },
    {
      date: 'MAY 2026',
      title: 'Award from the John H. Tietze Foundation Trust recognizes Dr. Liu’s research',
      description: 'UW ISCRM announced that Dr. Yusha Katie Liu is the 2026 recipient of the prestigious Jaconette L. Tietze Young Scientist Award for her work on adipose-derived stem cells to promote recovery after nerve injury. Dr. Mark Bothwell, a close collaborator, was also recognized with the 2026 John H. Tietze Stem Cell Scientist Award for research on the neuromuscular junction.',
      url: 'https://iscrm.uw.edu/mark-bothwell-and-yusha-katie-liu-receive-tietze-research-awards/',
    },
    {
      date: 'FEBRUARY 2026',
      title: 'Harborview Medical Center joins FASTR-TEN study and enrolls first patient',
      description: 'Checkpoint Surgical announced that UW Medicine’s Harborview Medical Center enrolled its first patient in FASTR-TEN, a multicenter randomized clinical trial studying brief electrical stimulation during peripheral nerve repair. Dr. Yusha Katie Liu is the lead investigator of this clinical study at the University of Washington.',
      url: 'https://checkpointsurgical.com/news/harborview-medical-center-fastr-ten-study-site',
    },
    {
      date: "OCTOBER 2025",
      title: "Dr. Friedrich selected for leadership role on ASSH Council",
      description: "Dr. Jeffrey Friedrich will serve as a Member-at-Large on the American Society for Surgery of the Hand Council from 2025 to 2028. As the governing body of a premier subspecialty society devoted to hand surgery, the ASSH Council is made up of a small group of leaders who guide the Society’s direction.",
      url: "https://www.assh.org/s/about/council",
    },
    {
      date: 'OCTOBER 2025',
      title: 'Neuraptive Therapeutics begins Phase 3 NTX-001 clinical trial',
      description: 'Neuraptive Therapeutics announced the first patient enrollment in its Phase 3 multicenter randomized clinical trial evaluating NTX-001 in the surgical treatment of traumatic upper extremity peripheral nerve injuries. Dr. Yusha Katie Liu is the lead investigator of this clinical study at the University of Washington.',
      url: 'https://www.businesswire.com/news/home/20251002748937/en/Neuraptive-Therapeutics-Inc.-Announces-First-Patient-Enrolled-in-Phase-3-Clinical-Trial-Evaluating-the-Safety-and-Efficacy-of-NTX-001-Compared-to-Standard-of-Care-in-the-Treatment-of-Upper-Extremity-Transected-Nerves-Requiring-Surgical-Repair',
    },
    {
      date: "NOVEMBER 2024",
      title: "Dr. Friedrich honored with 2025 ACGME Parker J. Palmer Courage to Teach Award",
      description: "Dr. Jeffrey Friedrich, Program Director for Plastic Surgery at the University of Washington, was recognized by the Accreditation Council for Graduate Medical Education (ACGME) with the 2025 Parker J. Palmer Courage to Teach Award. Among the highest honors in medical education, the award is given to only 10 program directors nationally across all specialties. It honors program directors who find innovative ways to teach residents and who provide quality health care while staying connected to their original impulse to care for others.",
      url: "https://www.acgme.org/newsroom/blog/2025/honoring-excellence-q-and-a-with-jeffrey-friedrich-md-mc-facs/",
    },
    {
      date: 'OCTOBER 2024',
      title: 'Optimizing Peripheral Nerve Injury Care',
      description: 'UW Medicine Vitals profiles the Northwest Institute for Nerve Injury at Harborview Medical Center and Dr. Yusha Katie Liu’s approach to coordinated, multidisciplinary peripheral nerve injury care. Originally published October 16, 2024; updated March 19, 2025.',
      url: 'images/news/optimizing-peripheral-nerve-injury-care.pdf',
      linkLabel: 'Read PDF',
    },
    {
      date: 'OCTOBER 2024',
      title: 'Dr. Liu receives ASSH basic science grant funding',
      description: 'Dr. Yusha Katie Liu, in collaboration with Dr. Sam Rayner, received a 2024 American Society for Surgery of the Hand basic science grant for their project, “Patterned Microvascular Patches to Promote Angiogenesis in Nerve Surgery.”',
      url: 'https://afsh.assh.org/s/basic-science-grants',
    },
    {
      date: "MAY 2024",
      title: "Dr. Friedrich appointed as a Director of ABPS",
      description: "Dr. Jeffrey Friedrich will serve as a Director of the American Board of Plastic Surgery from 2024 to 2030. The ABPS is led by a select group of directors who promote safe, ethical, efficacious plastic surgery to the public by maintaining high standards for the education, examination, certification and continuous certification of plastic surgeons.",
      url: "https://www.abplasticsurgery.org/about-us/officers-directors/",
    },
    {
      date: 'JANUARY 2024',
      title: 'UW ISCRM introduces Dr. Yusha Katie Liu',
      description: 'A profile feature through the UW Institute for Stem Cell and Regenerative Medicine highlights Dr. Liu’s surgeon-scientist career and the research directions of her new laboratory.',
      url: 'https://iscrm.uw.edu/welcome-yusha-katie-liu/',
    },
    {
      date: 'JANUARY 2023',
      title: 'Dr. Grannan is named 2023 Neurosurgeon Research Career Development Program Scholar',
      description: 'Dr. Benjamin Grannan has been selected to receive a highly competitive K12 award funded by the National Institutes of Health. This premier career development grant supports top early-career academic neurosurgeons nationwide as they establish independent, high-impact research programs.',
    },
  ],
};
