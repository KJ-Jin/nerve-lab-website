// Basic Science page (#research-basic)
// Studies are listed in the user-requested order; additional projects can follow later.

export default {
  banner: {
    title: 'Basic Science',
    breadcrumbOnly: true,
    intro: 'Overview of basic science research.',
  },

  showStudyNumbers: false,

  studies: [
    {
      title: 'Exosome-Mediated Enhancement of Axonal Outgrowth in iPSC-Derived Motor Neurons',
      description:
        'Exosomes are tiny, extracellular vesicles that carry proteins, lipids, and RNA between cells, and they are emerging as powerful mediators of tissue regeneration. We use human induced pluripotent stem cell (iPSC)-derived motor neurons grown as neurospheres to study how exosomes from different cell types affect axonal outgrowth. Using proteomics, we seek to identify key proteins carried by these exosomes and associated molecular pathways that may drive their pro-regenerative effects. This work may reveal new therapeutic strategies to enhance motor nerve recovery after injury.',
      image: 'images/research/basic-exosome-neurosphere.webp',
      imageAlt: 'Fluorescence microscopy showing green branching neuronal outgrowth around a blue-stained neurosphere with a scale bar.',
    },
    {
      title: 'Characterizing Normal and Denervated Human Nerve and Muscle After Peripheral Nerve Injury',
      description:
        'After peripheral nerve injury, the loss of nerve supply causes progressive changes in both nerve and muscle that can limit recovery. We collect human nerve and muscle specimens during peripheral nerve surgery and analyze them with tissue staining and omics approaches. Comparing normal and denervated tissue from the same patient shows how nerve and muscle change after injury. Comparing tissue across patients reveals changes that injuries have in common, as well as differences tied to key patient- and injury-specific factors such as age and the time between injury and surgery. These insights will help guide strategies to promote regeneration and restore function.',
      hideVisual: true,
    },
    {
      title: 'Developing Complementary In Vitro and In Vivo Approaches to Model and Study the Neuromuscular Junction',
      description:
        'The neuromuscular junction (NMJ), the connection between a motor nerve and muscle, is essential for movement. After nerve injury, its breakdown during prolonged denervation is a major barrier to recovering function. We are developing new methods to model and study the NMJ in vitro and in vivo. Through close collaborations within the Neuromuscular Disease Research Group, we are creating 3D co-cultures of human iPSC-derived motor neuron neurospheres with engineered skeletal muscle tissue to study how NMJs form and function in a dish. In parallel, we are developing novel in vivo techniques to study the NMJ in a living system. Together, these approaches will help identify ways to preserve and restore neuromuscular connections after nerve injury.',
      image: 'images/research/basic-nmj-imaging.webp',
      imageAlt: 'Fluorescence microscopy showing green striated muscle fibers and a magenta-stained structure.',
    },
  ],
};
