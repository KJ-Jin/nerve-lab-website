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
        'our basic science laboratory': 'https://depts.washington.edu/uwnerve/#research-basic',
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
      image: 'images/research/clinical-admsc-culture.webp',
      imageAlt: 'Fluorescence microscopy of cultured adipose-derived stem cells in green and blue.',
    },
  ],

  activeTrials: [
    {
      title: 'Neuraptive Phase III',
      trialUrl: 'https://clinicaltrials.gov/study/NCT06616025?spons=Neuraptive%20Therapeutics%20Inc.&viewType=Card&rank=2',
      principalInvestigator: 'Yusha Katie Liu, MD, PhD',
      description: [
        'NTX-001 is a single use surgical product used with standard nerve repair in patients between 18 and 80 years old. It is designed to speed nerve recovery, which is often slow and incomplete, sometimes leading to long-term motor or sensory loss. By reconnecting severed nerves (PEG fusion), NTX-001 may reduce nerve degeneration and muscle atrophy, shorten recovery time, and improve return of function.',
        'What happens to me if I agree to take part in this research?',
        'The NTX-001 surgical product contains three (3) solutions that are applied in consecutive order and timed steps to your severed nerve during the surgical repair. You will be randomly (like flipping a coin) entered into either the NTX-001 or Standard of Care group.',
        'Other procedures include collection of your vital signs and medical history, a physical exam, blood tests, a nerve stimulation test, electromyography, nerve conduction and sensory tests, muscle and sensory assessments, and questionnaires are conducted during the course of a 12-month period post operatively.',
      ],
      hideVisual: true,
    },
    {
      title: 'Neuraptive Expanded Access',
      trialUrl: 'https://clinicaltrials.gov/study/NCT05565846?spons=Neuraptive%20Therapeutics%20Inc.&viewType=Card&rank=3',
      principalInvestigator: 'Yusha Katie Liu, MD, PhD',
      description: [
        'The proposed use of NTX-001 for transections of upper extremity and facial peripheral nerves, acutely or planned. For this expanded access program, there is a case-by-case internal review process conducted by Neuraptive after the respective investigator provides a prospective case narrative for enrollment consideration. Allowed Sunderland Classifications are IV degree (Seddon’s Class II) and V degree (Seddon’s Class III). If the case is approved, the investigator can move forward.',
        'If you decide to take part in this research study, the general procedures include applying an investigational solution to the two ends of the nerve that’s being surgically repaired followed by standard of care follow-up visits. There are currently no known side effects related to the use of NTX-001.',
      ],
      hideVisual: true,
    },
    {
      title: 'FASTR-TEN',
      trialUrl: 'https://clinicaltrials.gov/study/NCT06867185?spons=Checkpoint%20Surgical%20Inc.&viewType=Card&rank=1',
      principalInvestigator: 'Yusha Katie Liu, MD, PhD',
      description: [
        'The purpose of this research is to evaluate the effects of a brief period of electrical stimulation, done during the surgery, to promote recovery and improve arm function following surgical treatment of nerve injury using the investigational Checkpoint BEST System.',
        'If you agree to participate in this research study, you will receive current standard of surgical care for your nerve injury but will also be randomly chosen to either receive electrical nerve stimulation after repair or no electrical stimulation. The surgeon will know which treatment group you are in, but neither you nor the study personnel performing the follow-up tests will know if you received the electrical stimulation or not. If you decide to participate in this study, you will have up to 8 required study visits over a time period of approximately 9 months.  These study visits will require you to visit the clinic.  Each visit to the clinic will last about 1 hour.',
      ],
      art: 'axon',
    },
  ],

};