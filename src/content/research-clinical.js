// Clinical Studies page (#research-clinical)
//
// Study fields (only `title` and `description` are required):
//   title, subtitle, principalInvestigator, status (small badge),
//   description (a string, or a list of paragraphs),
//   questions (list), methods (side note), sourceUrl ("Research source ↗" link),
//   image + imageAlt (file in images/), caption (small note under the image),
//   art: 'axon' | 'nmj' | 'vascular' (generated illustration used when there is no image).
// Study numbering can be hidden per page with showStudyNumbers: false.

export default {
  banner: {
    title: 'Clinical Studies',
    breadcrumbOnly: true,
    intro: 'Learn about our team’s current research studies to improve care for nerve injuries and see if you are eligible to participate.',
  },

  showStudyNumbers: false,

  studies: [
    {
      title: 'Surgical Tissue Donation for Peripheral Nerve Injury Research',
      principalInvestigator: 'Yusha Katie Liu, MD, PhD',
      description:
        'The overarching goal of our basic science laboratory is to better understand the biology of peripheral nerve injury and regeneration. With participants’ consent, we collect tissue samples during scheduled nerve procedures. Samples may be nerve tissue that is frequently removed and discarded as part of the surgery, or sometimes a very small piece of muscle. In our lab, the tissue may be stained and examined under the microscope, or cells may be isolated and grown in culture. Participants choose which of these uses they agree to.',
      descriptionLinks: {
        'our basic science laboratory': 'https://depts.washington.edu/uwnerve/research/basic-science/',
      },
      hideVisual: true,
    },
    {
      title: 'Weighing Risk and Reward in Nerve Surgery',
      principalInvestigator: 'Christopher Crowe, MD',
      description:
        'Nerve operations such as nerve grafting for brachial plexus injury or nerve transfer after spinal cord injury can restore function, but they also carry real risks. This project uses threshold testing to measure how much risk people with different nerve injuries will accept for a given benefit, and to identify what makes some patients more willing to take risks than others. The results will help surgeons tailor treatment discussions and explain risk in a way that fits each patient.',
      hideVisual: true,
    },
    {
      title: 'Utility of Rehabilitation Psychology in Peripheral Nerve Injury Care',
      principalInvestigator: 'Jeffrey Friedrich, MD',
      description:
        "Nerve injuries can profoundly affect people's lives, work, finances, and relationships. Our clinic provides comprehensive, holistic care, and rehabilitation psychology is an integral part of our multidisciplinary team. This survey-based study aims to understand the role of rehabilitation psychology in treating patients with peripheral nerve injuries. We hope to learn which patients benefit most and which types of support are most needed.",
      hideVisual: true,
    },
    {
      title: 'Nerve Transfers for Postoperative C5 Palsy',
      principalInvestigator: 'Benjamin Grannan, MD',
      description: 'Postoperative C5 palsy is an underrecognized complication of cervical spine surgery that can cause severe weakness in the shoulder and arm, which does not always recover spontaneously. Our nerve institute performs nerve transfers to help restore motor function in these patients. This study follows patients over time to understand how C5 palsy typically presents, which risk and prognostic factors influence recovery, and how patients do after nerve transfer surgery.',
      hideVisual: true,
    },
    {
      title: 'Clinical and Electrodiagnostic Outcomes of Neurectomy for Spasticity',
      principalInvestigator: 'Christopher Crowe, MD',
      description:
        'This grant-supported group of studies looks at how neurectomy procedures, such as hyperselective neurectomy, work and how well they help patients with spasticity and related muscle overactivity after an upper motor neuron injury. The projects range from measuring nerve and muscle activity after neurectomy, including whether and how the nerve regrows, to how patients understand and describe their condition and treatment.',
      hideVisual: true,
    },
    {
      title: 'Cutaneous Thermography Imaging for Nerve Injury and Recovery',
      principalInvestigator: 'Yusha Katie Liu, MD, PhD',
      description:
        'This study explores whether infrared thermal imaging can detect skin temperature differences associated with peripheral nerve injury, and whether thermography can be used over time to track recovery after peripheral nerve surgery. Participants are photographed with a small, noninvasive thermal camera during routine clinic visits.',
      image: 'images/research/clinical-thermography-2026.webp',
      imageAlt: 'Infrared thermographic image showing temperature differences in both forearms and hands.',
    },
    {
      title: 'Ultrasound Assessment of Nerves After Decompression',
      principalInvestigator: 'Christopher Crowe, MD',
      description:
        'Some patients still have symptoms after surgery to release a compressed nerve, and it can be hard to tell whether the nerve is recovering or still compressed. These studies use neuromuscular ultrasound at follow-up visits to measure the size and shape of the nerve after decompression. They then link those images to validated patient-reported outcomes.',
      hideVisual: true,
    },
    {
      title: 'Patient Reported Outcome Measures for Brachial Plexus Injuries',
      principalInvestigator: 'Christopher Dy, MD, MPH',
      uwLeadInvestigator: 'Yusha Katie Liu, MD, PhD',
      description:
        "Led by Dr. Christopher Dy at Washington University in St. Louis, the PLANeT (Prospective Longitudinal Assessment of Nerve Trauma) Study is a multicenter prospective cohort study of patients who have surgery for traumatic brachial plexus injuries. The goal is to identify the outcome measures that best capture the patient's perspective on function, pain, and quality of life. Participants complete surveys before surgery and at follow-up visits for five years after surgery about their ability to perform daily activities, any pain they experience, how they cope with their injury, and how it has affected their lives.",
      image: 'images/research/clinical-planet.webp',
      imageAlt: 'PLANeT logo for the Prospective Longitudinal Assessment of Nerve Trauma study.',
    },
    {
      title: 'Adipose-Derived Stem Cells from Discarded Lipoaspirate for Regenerative Medicine Research',
      principalInvestigator: 'Yusha Katie Liu, MD, PhD',
      description:
        'Adipose (fat) tissue contains stem cells that show promise for promoting the healing of other cells and tissues. In this study, with participants’ consent, we collect the fluid removed during a scheduled liposuction procedure that would otherwise be discarded. In our basic science laboratory, we isolate adipose-derived stem cells from this fluid and grow them in cell culture. We then study their potential to promote regeneration. Our goal is to develop new treatments to accelerate recovery after peripheral nerve injuries.',
      image: 'images/research/clinical-admsc-svf.jpg',
      imageAlt: 'Fluorescence microscopy of adipose-derived stromal vascular fraction cells with CD105 and CD34 staining and a 100 µm scale bar.',
    },
  ],

  activeTrials: [
    {
      title: 'Phase 3 Study Evaluating the Safety and Efficacy of NTX-001 in the Treatment of Upper Extremity Transected Nerves Requiring Surgical Repair',
      trialUrl: 'https://clinicaltrials.gov/study/NCT06616025?spons=Neuraptive%20Therapeutics%20Inc.&viewType=Card&rank=2',
      sponsor: 'Neuraptive Therapeutics Inc.',
      description: 'The goal of this clinical study is to evaluate whether NTX-001 can speed up and improve recovery after nerve repair when used together with standard suture repair. NTX-001 is designed to immediately reconnect the severed nerve fibers through a process called PEG fusion. This multicenter randomized controlled trial enrolls adult participants with a complete nerve transection in the arm or hand who are undergoing peripheral nerve repair surgery within 48 hours of injury.',
      hideVisual: true,
    },
    {
      title: 'FASTR-TEN: Function And Speed of Transection Recovery After Therapeutic Electrostimulation of Nerves',
      trialUrl: 'https://clinicaltrials.gov/study/NCT06867185?spons=Checkpoint%20Surgical%20Inc.&viewType=Card&rank=1',
      sponsor: 'Checkpoint Surgical Inc.',
      description: 'The goal of this clinical study is to evaluate if a period of electrical stimulation delivered during the surgical repair procedure can speed up nerve healing. This multicenter randomized controlled trial enrolls adult participants undergoing digital nerve repair or reconstruction within 1 month of nerve injury.',
      hideVisual: true,
    },
    {
      title: 'An Open-Label Study Using NTX-001 to Repair Peripheral Nerve Transection(s)',
      trialUrl: 'https://clinicaltrials.gov/study/NCT05565846?spons=Neuraptive%20Therapeutics%20Inc.&viewType=Card&rank=3',
      sponsor: 'Neuraptive Therapeutics Inc.',
      description: 'Through this expanded access program, surgeons seek approval from the sponsor for experimental applications of NTX-001 in very specific clinical scenarios for certain subtypes of peripheral nerve surgery.',
      hideVisual: true,
    },
  ],

};