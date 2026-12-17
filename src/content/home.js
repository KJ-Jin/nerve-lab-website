// Home page (#home)

export default {
  heroImage: {
    src: 'images/home/hero-hoechst-s100-tuj.webp',
    alt: 'Green, magenta and blue fluorescence microscopy image',
  },

  kicker: {
    text: 'UNIVERSITY OF WASHINGTON',
  },

  headline: 'Advancing Care Through Research & Innovation',

  intro: [
    {
      text: 'Our team seeks to better understand the biology underlying peripheral nerve injury and regeneration and to develop novel treatments for restoring function and improving quality of life for patients. Our research spans the full spectrum from bench to bedside, addressing conditions including brachial plexus injuries, traumatic nerve injuries, spasticity, nerve compression syndromes, and neuromas.',
    },
    {
      before: 'Our clinical research draws from the diverse patients served through the ',
      linkText: 'Northwest Institute for Nerve Injury at Harborview Medical Center',
      href: 'https://www.uwmedicine.org/locations/northwest-nerve-injury-harborview',
      after: ', our multidisciplinary clinic providing comprehensive care from diagnosis to surgery to rehabilitation. We also collaborate closely on a number of prospective studies and clinical trials with other high-volume peripheral nerve injury centers across the country.',
    },
    {
      before: 'Our basic science laboratory, within the ',
      linkText: 'UW Institute for Stem Cell and Regenerative Medicine',
      href: 'https://iscrm.uw.edu/',
      after: ', focuses on mechanisms of axonal regeneration and muscle denervation/reinnervation. Our long-term goal is to accelerate regeneration and enhance functional recovery after peripheral nerve injuries.',
    },
  ],

  cta: { label: 'Learn more', href: './research/' },

  patientNote: {
    text: 'Are you a patient interested in participating in research? See if you qualify for any of our active clinical studies',
    linkText: 'here',
    href: './research/clinical-studies/',
  },
};
