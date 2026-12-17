// Team page (#people)
// Members and collaborators are shown on dedicated Basic Sciences and Clinical Team pages.
// Photos live in images/team/. Members without a photo show their initials.

export default {
  banner: {
    eyebrow: '',
    title: 'The Team',
  },

  pi: {
    heading: 'Principal Investigator',
    role: 'Principal Investigator',
    name: 'Yusha “Katie” Liu, MD, PhD',
    title: 'Assistant Professor · Division of Plastic Surgery, Department of Surgery',
    bio: 'Dr. Yusha “Katie” Liu is a surgeon scientist whose clinical practice and research efforts focus specifically on peripheral nerve injury. She leads the basic science laboratory team on projects examining axonal injury, muscle denervation and reinnervation, and regeneration, utilizing a range of molecular and cell culture-based methods to animal models of peripheral nerve injury. Dr. Liu is a PI within the highly collaborative UW Neuromuscular Disease Research Group and core faculty in the UW Institute for Stem Cell and Regenerative Medicine. She also conducts clinical research and leads several multi-institutional clinical trials.',
    bioLinks: {
      'UW Neuromuscular Disease Research Group': 'https://ndrg.uw.edu/',
      'UW Institute for Stem Cell and Regenerative Medicine': 'https://iscrm.uw.edu/',
      'clinical research': 'https://depts.washington.edu/uwnerve/research/clinical-studies/',
    },
    // A full biography was found in the old editor data but is not shown on the current site:
    // 'Dr. Katie Liu is a hand and peripheral nerve surgeon scientist in the Division of Plastic Surgery who cares deeply about helping people regain function after life-changing nerve injuries. She spearheaded the creation of the Northwest Institute for Nerve Injury at Harborview Medical Center, a multidisciplinary clinic providing comprehensive care for patients from diagnosis to surgery to rehabilitation. Her research program includes her basic science laboratory within the UW Institute for Stem Cell & Regenerative Medicine, focusing on molecular and cellular mechanisms of nerve and muscle degradation and regeneration, as well as translational studies and multi-institutional clinical trials exploring new ways to improve recovery after peripheral nerve injury. Dr. Liu enjoys spending quality time with her husband and two sons when she’s not in surgery or in the laboratory.'
    photo: 'images/team/yusha-katie-liu.jpg',
    profileUrl: 'https://www.uwmedicine.org/bios/yusha-katie-liu',
  },

  // Both team photo cards link to dedicated member-and-collaborator pages.
  groups: [
    {
      id: 'basic',
      title: 'Basic Science Lab Team',
      href: './team/basic-science/',
      photo: 'images/team/basic-science-team.webp',
      photoAlt: 'Illustration of six Basic Science Lab Team members with Mount Rainier and the Seattle skyline in the background.',
      members: [
        {
          name: 'Sean Yuan, PhD',
          role: 'Research Scientist',
          bio: 'Sean has a background in molecular biology and microbiology, with extensive research experience in drug discovery, cancer biology, and protein–small molecule interactions. He has worked across academia and biotech, developing assays, and studying mechanisms of disease using cell-based and molecular techniques. Outside the lab, he enjoys traveling and spending time with his family.',
          photo: 'images/team/sean-yuan.jpg',
        },
        {
          name: 'Bonnie J. Berry PhD',
          role: 'Research/Laboratory Management',
          bio: 'Bonnie has a background in tissue engineering, studying mechanisms of pathology in Alzheimer’s Disease, and astrobiology. She and her husband have two ridiculous and lovely Boston Terriers and enjoy traveling when they can get away from the lab.',
          photo: 'images/team/bonnie-berry.png',
        },
        {
          name: 'Elise Kouris',
          role: 'Research Scientist',
          bio: 'Elise is a research scientist with a background in cellular and molecular neuroscience. She has a passion for research with direct clinical implications and spent her undergraduate time researching the neuroendocrine controls and novel treatments of polycystic ovary syndrome. When she is not working in the lab, she enjoys walking with her greyhound and seeing live music.',
          photo: 'images/team/elise-kouris.jpg',
        },
        {
          name: 'Joyce Liu',
          role: 'Research Scientist',
          bio: 'Joyce is a research scientist with a background in biochemistry and experience in cardiovascular research. She is passionate about peripheral nerve regeneration and bridging basic science discoveries with clinical applications to improve patient outcomes. Outside of the lab, she enjoys traveling, exploring new places, and spending time with her three very active cats.',
          photo: 'images/team/joyce-liu.png',
        },
        {
          name: 'Haneul Ryou',
          role: 'Medical Student Research Fellow',
          bio: 'Haneul is a medical student research fellow with a background in neuroscience. Her research interests include peripheral nerve regeneration and socioeconomic barriers to care. She is hoping to pursue a career in plastic surgery. In her free time, Haneul loves cafe hopping, cooking, reading, and running!',
          photo: 'images/team/haneul-ryou.webp',
        },
      ],
      collaborators: {
        title: 'Basic Science Collaborators',
        intro: 'Scientists partnering with us on fundamental questions of nerve and muscle biology and regeneration',
        // Each collaborator: { name, affiliation, role, link, image }
        items: [
          { name: "Mark Bothwell, PhD", affiliation: "University of Washington", role: "Neuromuscular Disease Research Group", link: "https://ndrg.uw.edu/" },
          { name: "David Mack, PhD", affiliation: "University of Washington", role: "Neuromuscular Disease Research Group", link: "https://ndrg.uw.edu/" },
          { name: "Alec Smith, PhD", affiliation: "University of Washington", role: "Neuromuscular Disease Research Group", link: "https://ndrg.uw.edu/" },
          { name: "Shao-En Ong, PhD", affiliation: "University of Washington", link: "https://www.quantbiology.org/" },
          { name: "Samuel Rayner, MD", affiliation: "University of Washington", link: "https://sites.uw.edu/raynerlab/" },
          { name: "David Brogan, MD", affiliation: "Washington University in St. Louis", link: "https://nerveresearch.wustl.edu/" },
          { name: "Aakanksha Jain, PhD", affiliation: "University of Washington", link: "https://www.jainlab-uw.com/" },
        ],
      },
    },
    {
      id: 'clinical',
      title: 'Clinical Research Team',
      href: './team/clinical-research/',
      photo: 'images/team/clinical-team.webp',
      photoAlt: 'Illustrated portrait of seven Clinical Team members in front of the Seattle waterfront and Space Needle.',
      principalInvestigators: [
        {
          name: 'Jeffrey B. Friedrich, MD',
          role: 'Surgery',
          photo: 'images/team/clinical-pis-sprite.webp',
          photoPosition: '66.666667%',
          profileUrl: 'https://www.uwmedicine.org/bios/jeffrey-friedrich',
        },
        {
          name: 'Aaron E. Bunnell, MD',
          role: 'Rehabilitation Medicine',
          photo: 'images/team/clinical-pis-sprite.webp',
          photoPosition: '16.666667%',
        },
        {
          name: 'Benjamin L. Grannan, MD',
          role: 'Neurosurgery',
          photo: 'images/team/clinical-pis-sprite.webp',
          photoPosition: '33.333333%',
          profileUrl: 'https://www.uwmedicine.org/bios/benjamin-grannan',
        },
        {
          name: 'Yusha “Katie” Liu, MD, PhD',
          role: 'Surgery',
          photo: 'images/team/clinical-pis/katie-liu.webp',
          profileUrl: 'https://www.uwmedicine.org/bios/yusha-katie-liu',
        },
        {
          name: 'Sarah M. Smith, MD',
          role: 'Rehabilitation Medicine',
          photo: 'images/team/clinical-pis-sprite.webp',
          photoPosition: '83.333333%',
        },
        {
          name: 'Christopher S. Crowe, MD',
          role: 'Surgery',
          photo: 'images/team/clinical-pis-sprite.webp',
          photoPosition: '50%',
          profileUrl: 'https://www.uwmedicine.org/bios/christopher-crowe',
        },
        {
          name: 'Whitney M. Morean, PhD',
          role: 'Rehabilitation Psychology',
          photo: 'images/team/clinical-pis-sprite.webp',
          photoPosition: '100%',
        },
      ],
      members: [
        {
          name: 'Sara DePaoli',
          role: 'Research Manager',
          photo: 'images/team/clinical-team-sara-depaoli.webp',
        },
        {
          name: 'Ashtyn Moser',
          role: 'Medical Student Research Fellow',
          photo: 'images/team/clinical-team-ashtyn-moser.webp',
        },
        {
          name: 'Haneul Ryou',
          role: 'Medical Student Research Fellow',
          photo: 'images/team/haneul-ryou.webp',
        },
        {
          name: 'Jose Segura-Bermudez',
          role: 'Medical Student Research Fellow',
          photo: 'images/team/clinical-team-jose-segura-bermudez.webp',
        },
        {
          name: 'Joyce Liu',
          role: 'Research Scientist',
          photo: 'images/team/joyce-liu.png',
        },
      ],
      collaborators: {
        title: 'Clinical Research Collaborators',
        intro: 'Clinician scientists partnering with us on collaborative multi-institutional studies',
        // Each collaborator: { name, affiliation, role, link, image }
        items: [
          { name: "Christopher Dy, MD, MPH", affiliation: "Washington University in St. Louis", link: "https://nerveresearch.wustl.edu/" },
          { name: "David Brogan, MD", affiliation: "Washington University in St. Louis", link: "https://nerveresearch.wustl.edu/" },
          { name: "Wesley Thayer, MD, PhD", affiliation: "Virginia Commonwealth University", link: "https://surgery.vcu.edu/divisions/plastic-and-reconstructive/" },
        ],
      },
    },
  ],
};
