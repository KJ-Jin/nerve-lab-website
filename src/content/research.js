// Research overview page (#research)
// Two featured research areas: basic science and clinical studies.

export default {
  banner: {
    eyebrow: '',
    title: 'Our Research',
  },

  overview: {
    title: 'Understanding Nerve Repair and Regeneration',
    // Each string is one paragraph.
    text: [
      'Our peripheral nerve research spans the full spectrum from bench to bedside, addressing conditions including brachial plexus injuries, traumatic nerve injuries, compressive neuropathies, and neuromas. In our laboratory within the UW Institute for Stem Cell and Regenerative Medicine, we study mechanisms of axonal regeneration and muscle denervation/reinnervation ranging from molecular and cell culture-based methods to animal models of peripheral nerve injury. Our clinical research draws from the diverse patients served through the Northwest Institute for Nerve Injury at Harborview Medical Center, our multidisciplinary clinic providing comprehensive care from diagnosis to surgery to rehabilitation. We are exploring novel applications of ultrasound and MRI and developing innovative methods for rehabilitation, as well as examining outcomes of different surgical techniques. Additionally, we are engaged in a number of multi-institutional prospective studies including randomized clinical trials; together, these efforts aim to restore function and improve quality of life for patients with nerve injuries.',
    ],
    links: {
      'UW Institute for Stem Cell and Regenerative Medicine': 'https://iscrm.uw.edu/',
      'Northwest Institute for Nerve Injury at Harborview Medical Center': 'https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview',
    },
  },

  areas: {
    title: 'EXPLORE OUR WORK',
    items: [
      {
        title: 'Basic Science Projects',
        linkText: 'Learn more',
        href: './research/basic-science/',
      },
      {
        title: 'Clinical Studies',
        linkText: 'Learn more',
        href: './research/clinical-studies/',
      },
    ],
  },
};
