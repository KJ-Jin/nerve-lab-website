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
      image: 'images/research/basic-exosomes.jpg',
      imageAlt: 'Fluorescence microscopy of neuron-like cells with green branching projections surrounding a central blue-stained cluster.',
    },
    {
      title: 'Characterizing Normal and Denervated Human Nerve and Muscle After Peripheral Nerve Injury',
      description:
        'After peripheral nerve injury, the loss of nerve supply causes progressive changes in both nerve and muscle that can limit recovery. We collect human nerve and muscle specimens during peripheral nerve surgery and analyze them with tissue staining and omics approaches. Comparing normal and denervated tissue from the same patient shows how nerve and muscle change after injury. Comparing tissue across patients reveals changes that injuries have in common, as well as differences tied to key patient- and injury-specific factors such as age and the time between injury and surgery. These insights will help guide strategies to promote regeneration and restore function.',
      descriptionLinks: {
        'collect human nerve and muscle specimens during peripheral nerve surgery': 'https://depts.washington.edu/uwnerve/research/clinical-studies/',
      },
      hideVisual: true,
    },
    {
      title: 'Developing Complementary In Vitro and In Vivo Approaches to Model and Study the Neuromuscular Junction',
      description:
        'The neuromuscular junction (NMJ), the connection between a motor nerve and muscle, is essential for movement. After nerve injury, its breakdown during prolonged denervation is a major barrier to recovering function. We are developing new methods to model and study the NMJ in vitro and in vivo. Through close collaborations within the Neuromuscular Disease Research Group, we are creating 3D co-cultures of human iPSC-derived motor neuron neurospheres with engineered skeletal muscle tissue to study how NMJs form and function in a dish. In parallel, we are developing novel in vivo techniques to study the NMJ in a living system. Together, these approaches will help identify ways to preserve and restore neuromuscular connections after nerve injury.',
      descriptionLinks: {
        'Neuromuscular Disease Research Group': 'https://ndrg.uw.edu/',
      },
      image: 'images/research/basic-nmj-imaging.webp',
      imageAlt: 'Fluorescence microscopy showing green striated muscle fibers and a magenta-stained structure.',
    },
    {
      title: 'Patient-Derived Primary Schwann Cell and Muscle Cultures to Model Human Nerve Injury',
      description:
        'Most of what we know about nerve regeneration comes from animal models, which do not always reflect human biology. Our lab has established protocols to generate primary cultures of Schwann cells and myoblasts from human nerve and muscle tissue collected during peripheral nerve surgery. These cultured cells enable us to study human Schwann cell and muscle biology in vitro, and we can test interventions in a dish to see how the cells respond and which may have therapeutic potential. The goal is to speed the translation of promising therapies to patients.',
      descriptionLinks: {
        'human nerve and muscle tissue collected during peripheral nerve surgery': 'https://depts.washington.edu/uwnerve/research/clinical-studies/',
      },
      hideVisual: true,
    },
    {
      title: 'Bioengineered Microvascular Patches to Promote Angiogenesis and Improve Nerve Regeneration',
      description:
        'Collaborating with Dr. Samuel Rayner, we are building 3D microvascular patches designed to improve nerve regeneration after peripheral nerve injury. The patches consist of engineered microvessels with a collagen base and incorporate different cell types to promote angiogenesis, the growth of new blood vessels. We test them in a rat sciatic nerve gap model of peripheral nerve injury and hypothesize that by enhancing angiogenesis, the patches create a pro-regenerative microenvironment at the surgical site that facilitates axonal regeneration.',
      descriptionLinks: {
        'Dr. Samuel Rayner': 'https://sites.uw.edu/raynerlab/',
      },
      image: 'images/research/basic-microvascular-patches.jpg',
      imageAlt: 'Fluorescence microscopy image of a microvascular patch with multiple rounded vessel-like openings.',
    },
    {
      title: 'Adipose-Derived Stem Cells from Discarded Lipoaspirate for Regenerative Medicine Research',
      description:
        'Adipose (fat) tissue contains stem cells that show promise for promoting the healing of other cells and tissues. We isolate and culture adipose-derived stem cells from fluid collected during liposuction surgeries, then study their potential to promote axonal regeneration. We are also investigating how much patient-to-patient variability exists in this stem cell population across individuals.',
      descriptionLinks: {
        'fluid collected during liposuction surgeries': 'https://depts.washington.edu/uwnerve/research/clinical-studies/',
      },
      image: 'images/research/basic-admsc-comparison.webp',
      imageAlt: 'Four-panel purple fluorescence microscopy image labeled control, ATCC ADMSC, patient 1 ADMSC, and patient 2 ADMSC.',
    },
    {
      title: 'T Cell Receptor Profiling of Painful Human Neuromas',
      description:
        "In collaboration with Dr. Aakanksha Jain, we are studying how immune cells contribute to chronic pain after peripheral nerve injuries. A neuroma may form after nerve injury and is a disorganized mass of axons that is a major source of debilitating neuropathic pain. With neuroma tissue collected during peripheral nerve surgery from patients with chronic pain, we profile the gene expression and T cell receptor sequences of these cells. We are also testing whether they react to the body's own nerve proteins, such as myelin. This work may lead to new immune-based therapies and biomarkers for neuropathic pain.",
      descriptionLinks: {
        'Dr. Aakanksha Jain': 'https://www.jainlab-uw.com/',
        'neuroma tissue collected during peripheral nerve surgery': 'https://depts.washington.edu/uwnerve/research/clinical-studies/',
      },
      hideVisual: true,
    },
  ],
};
