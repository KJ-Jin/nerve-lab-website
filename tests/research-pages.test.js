import test from 'node:test';
import assert from 'node:assert/strict';

import { ResearchAreaPage } from '../src/pages/research-area.js';
import clinical from '../src/content/research-clinical.js';
import basic from '../src/content/research-basic.js';

function render(content) {
  return String(ResearchAreaPage(content));
}

import team from '../src/content/team.js';
import { TeamGroupPage } from '../src/pages/team-group.js';

test('Clinical Studies collaborators appear after clinical team members, not on the Research page', () => {
  const group = team.groups.find(group => group.id === 'clinical');
  const page = String(TeamGroupPage(group));
  const research = render(clinical);
  const collaborators = ['Christopher Dy, MD, MPH', 'David Brogan, MD', 'Wesley Thayer, MD, PhD'];
  const urls = [
    'https://www.uwmedicine.org/bios/christopher-crowe',
    'https://www.uwmedicine.org/bios/jeffrey-friedrich',
    'https://www.uwmedicine.org/bios/benjamin-grannan',
    'https://nerveresearch.wustl.edu/',
    'https://surgery.vcu.edu/divisions/plastic-and-reconstructive/',
  ];
  assert.ok(page.includes('Clinical Research Collaborators'));
  assert.ok(!page.includes('WORKING TOGETHER'));
  assert.ok(page.includes('Clinician scientists partnering with us on collaborative multi-institutional studies'));
  assert.equal((page.match(/class="collaborator-card"/g) ?? []).length, 3);
  assert.equal((page.match(/Washington University in St. Louis/g) ?? []).length, 2);
  assert.ok(page.includes('Virginia Commonwealth University'));
  for (const name of collaborators) assert.ok(page.includes(name), `Missing ${name}`);
  for (const url of urls) assert.ok(page.includes(url), `Missing ${url}`);
  assert.ok(page.indexOf('class="shell collaborator-section"') > page.lastIndexOf('class="member-card"'));
  assert.ok(!research.includes('class="collaborator-section"'));
  assert.ok(!('collaborators' in clinical));
});

test('Basic Sciences collaborators appear below basic sciences team members, not on Research', () => {
  const group = team.groups.find(group => group.id === 'basic');
  const page = String(TeamGroupPage(group));
  for (const name of ['Mark Bothwell, PhD', 'David Mack, PhD', 'Alec Smith, PhD', 'Shao-En Ong, PhD', 'Samuel Rayner, MD', 'David Brogan, MD', 'Aakanksha Jain, PhD']) {
    assert.ok(page.includes(name), `Missing ${name}`);
  }
  assert.ok(page.includes('Basic Science Collaborators'));
  assert.ok(!page.includes('WORKING TOGETHER'));
  assert.ok(page.includes('Scientists partnering with us on fundamental questions of nerve and muscle biology and regeneration'));
  assert.equal((page.match(/class="collaborator-card"/g) ?? []).length, 7);
  const collaboratorsSection = page.slice(page.indexOf('class="shell collaborator-section"'));
  assert.equal((collaboratorsSection.match(/University of Washington/g) || []).length, 6);
  assert.ok(page.includes('https://www.jainlab-uw.com/'));
  assert.ok(page.includes('Washington University in St. Louis'));
  assert.ok(page.includes('https://nerveresearch.wustl.edu/'));
  assert.ok(page.includes('https://ndrg.uw.edu/'));
  assert.ok(page.includes('https://www.quantbiology.org/'));
  assert.ok(page.includes('https://sites.uw.edu/raynerlab/'));
  assert.ok(page.indexOf('class="shell collaborator-section"') > page.lastIndexOf('class="member-card"'));
  assert.ok(!render(basic).includes('class="collaborator-section"'));
  assert.ok(!('collaborators' in basic));
});

test('requested clinical source links and study numbers stay removed', () => {
  const page = render(clinical);
  assert.ok(!page.includes('Research source ↗'));
  assert.ok(!page.includes('class="project-index"'));
  assert.ok(!render(basic).includes('class="project-index"'));
});

test('Clinical Studies has the four requested projects before the unchanged active clinical trials', () => {
  const page = render(clinical);
  const titles = [
    'Surgical Tissue Donation for Peripheral Nerve Injury Research',
    'Weighing Risk and Reward in Nerve Surgery',
    'Utility of Rehabilitation Psychology in Peripheral Nerve Injury Care',
    'Clinical and Electrodiagnostic Outcomes of Neurectomy for Spasticity',
  ];
  const investigators = [
    'Yusha Katie Liu, MD, PhD',
    'Christopher Crowe, MD',
    'Jeffrey Friedrich, MD',
    'Christopher Crowe, MD',
  ];
  assert.deepEqual(clinical.studies.slice(0,4).map(s => s.title), titles);
  assert.deepEqual(clinical.studies.slice(0,4).map(s => s.principalInvestigator), investigators);
  assert.ok(clinical.studies.slice(0,4).every(s => s.hideVisual), 'Keep existing four projects text-only');
  assert.ok(page.includes('RESEARCH'));
  assert.ok(page.includes('CLINICAL STUDIES'));
  assert.ok(!page.includes('<h1 class="display">Clinical Studies</h1>'));
  assert.ok(page.includes('Active Clinical Trials'));
  assert.equal(clinical.activeTrials.length, 3);
  for (const title of ['Neuraptive Phase III', 'Neuraptive Expanded Access', 'FASTR-TEN']) {
    assert.ok(!clinical.studies.some(s => s.title === title), 'Trials should remain in their own section: ' + title);
    assert.equal(clinical.activeTrials.filter(s => s.title === title).length, 1);
  }
  for (let i = 1; i < titles.length; i++) {
    assert.ok(page.indexOf(titles[i-1]) < page.indexOf(titles[i]), 'Wrong clinical study order');
  }
  assert.ok(page.indexOf(titles[3]) < page.indexOf('active-trials-heading'));
  assert.ok(page.indexOf('active-trials-heading') < page.indexOf('Neuraptive Phase III'));
  assert.ok(page.indexOf('FASTR-TEN') > page.indexOf('active-trials-heading'));
  assert.ok(!page.includes('class="collaborator-section"'));
  assert.ok(page.includes('class="active-trials-divider"'));
  assert.equal((page.match(/class="project(?: project--text-only)?"/g) || []).length, 11);
  assert.equal((page.match(/class="project project--text-only"/g) || []).length, 7);
  assert.ok(!page.includes('Cutaneous Thermography for Diagnosis of Nerve Injury and Recovery'));
  assert.ok(!page.includes('images/research/clinical-thermography.jpg'));
  assert.ok(page.includes('PLANeT (Prospective Longitudinal Assessment of Nerve Trauma) Study'));
  const phrase = 'our basic science laboratory';
  const url = 'https://depts.washington.edu/uwnerve/#research-basic';
  assert.equal(clinical.studies[0].descriptionLinks[phrase], url);
  assert.ok(page.includes(`href="${url}" target="_blank" rel="noopener noreferrer">${phrase}</a>`));
  assert.ok(clinical.studies[0].description.includes('Participants choose which of these uses they agree to.'));
  assert.ok(clinical.studies[1].description.includes('threshold testing'));
  assert.ok(clinical.studies[2].description.includes('survey-based study'));
  assert.ok(clinical.studies[3].description.includes('hyperselective neurectomy'));
});

test('Four additional clinical research projects display in order with their requested photos and investigator roles', async () => {
  const { readFileSync } = await import('node:fs');
  const page = render(clinical);
  const additional = clinical.studies.slice(4);
  const expectedTitles = [
    'Cutaneous Thermography Imaging for Nerve Injury and Recovery',
    'Ultrasound Assessment of Nerves After Decompression',
    'Patient Reported Outcome Measures for Brachial Plexus Injuries',
    'Adipose-Derived Stem Cells from Discarded Lipoaspirate for Regenerative Medicine Research',
  ];
  assert.equal(clinical.studies.length, 8);
  assert.deepEqual(additional.map(s => s.title), expectedTitles);
  assert.deepEqual(additional.map(s => s.principalInvestigator), [
    'Yusha Katie Liu, MD, PhD',
    'Christopher Crowe, MD',
    'Christopher Dy, MD, MPH',
    'Yusha Katie Liu, MD, PhD',
  ]);
  assert.equal(additional[2].uwLeadInvestigator, 'Yusha Katie Liu, MD, PhD');
  assert.ok(page.includes('UW Lead Investigator:</span> <span class="study-pi-name">Yusha Katie Liu, MD, PhD'));
  assert.equal((page.match(/UW Lead Investigator:/g) || []).length, 1);
  assert.equal(additional[1].hideVisual, true);
  assert.equal(additional[1].image, undefined);
  const imagePaths = [
    'images/research/clinical-thermography-2026.webp',
    'images/research/clinical-planet.webp',
    'images/research/clinical-admsc-culture.webp',
  ];
  assert.deepEqual([additional[0].image, additional[2].image, additional[3].image], imagePaths);
  for (const image of imagePaths) {
    assert.ok(page.includes(image), 'Missing image in rendered study: ' + image);
    assert.ok(readFileSync(new URL('../' + image, import.meta.url)).length > 3000, 'Uploaded image missing: ' + image);
  }
  for (let i = 0; i < expectedTitles.length; i++) {
    assert.ok(page.includes(expectedTitles[i]));
    if (i > 0) assert.ok(page.indexOf(expectedTitles[i-1]) < page.indexOf(expectedTitles[i]));
  }
  assert.ok(page.indexOf(expectedTitles[3]) < page.indexOf('active-trials-heading'));
  assert.ok(additional[0].description.includes('small, noninvasive thermal camera'));
  assert.ok(additional[1].description.includes('neuromuscular ultrasound at follow-up visits'));
  assert.ok(additional[2].description.includes('for five years after surgery'));
  assert.ok(additional[3].description.includes('fluid removed during a scheduled liposuction procedure'));
  const css = readFileSync(new URL('../src/styles/photo-sizing.css', import.meta.url), 'utf8');
  assert.ok(css.includes('#page-research-clinical .study-list .project-visual .visual-frame:has(> img)'));
  assert.ok(css.includes('max-width: min(100%, 380px)'));
});

test('Each active trial links its title and description to the supplied ClinicalTrials.gov record', () => {
  const urls = new Map([
    ['Neuraptive Phase III', 'https://clinicaltrials.gov/study/NCT06616025'],
    ['Neuraptive Expanded Access', 'https://clinicaltrials.gov/study/NCT05565846'],
    ['FASTR-TEN', 'https://clinicaltrials.gov/study/NCT06867185'],
  ]);
  const page = render(clinical);
  for (const [title, url] of urls) {
    const study = clinical.activeTrials.find(s => s.title === title);
    assert.ok(study);
    assert.ok(study.trialUrl.startsWith(url));
    assert.equal((page.match(new RegExp(url.replaceAll('/', '\\/'), 'g')) || []).length, 2);
  }
  assert.equal((page.match(/View trial details on ClinicalTrials.gov/g) || []).length, 3);
});

test('Research dropdown prioritizes Clinical Studies while overview order stays unchanged', async () => {
  const { ResearchPage } = await import('../src/pages/research.js');
  const { readFileSync } = await import('node:fs');
  const overview = String(ResearchPage());
  const nav = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
  assert.ok(nav.indexOf('>Clinical Studies</a>') < nav.indexOf('>Basic Science</a>'));
  assert.ok(!nav.includes('data-page="research-translational"'));
  assert.ok(overview.indexOf('Basic Science') < overview.indexOf('Clinical Studies'));
  assert.ok(!overview.includes('Translational'));
  assert.ok(!main.includes("'research-translational':"));
});

test('Neuraptive trials are text-only with unchanged study details and external links', () => {
  const neuraptive = clinical.activeTrials.filter(s => s.title.startsWith('Neuraptive'));
  assert.equal(neuraptive.length, 2);
  for (const trial of neuraptive) {
    assert.equal(trial.hideVisual, true);
    assert.ok(!trial.image);
    assert.ok(trial.trialUrl.startsWith('https://clinicaltrials.gov/study/'));
  }
  const page = render(clinical);
  assert.equal((page.match(/class="project project--text-only"/g) ?? []).length, 7);
  assert.ok(!page.includes('images/research/clinical-neuraptive.png'));
  assert.ok(page.includes('NTX-001'));
  assert.ok(page.includes('View trial details on ClinicalTrials.gov'));
  assert.ok(!page.includes('images/research/clinical-thermography.jpg'));
});

test('Basic Science and Clinical Studies overview cards have no descriptive paragraphs', async () => {
  const { ResearchPage } = await import('../src/pages/research.js');
  const overview = String(ResearchPage());
  assert.equal((overview.match(/class="research-area-link"/g) ?? []).length, 2);
  assert.ok(overview.includes('Explore basic science'));
  assert.ok(overview.includes('Explore clinical studies'));
  assert.ok(!overview.includes('Mechanisms of peripheral nerve regeneration, Schwann cell biology, and neuromuscular junction preservation.'));
  assert.ok(!overview.includes('Patient-oriented research and clinical trials on nerve injury and functional recovery.'));
  const grid = overview.slice(overview.indexOf('class="research-area-grid"'));
  assert.ok(!grid.includes('<p>'));
});

test('Basic Science projects follow the requested seven-project order, with photos only where requested', async () => {
  const { readFileSync } = await import('node:fs');
  const titles = [
    'Exosome-Mediated Enhancement of Axonal Outgrowth in iPSC-Derived Motor Neurons',
    'Characterizing Normal and Denervated Human Nerve and Muscle After Peripheral Nerve Injury',
    'Developing Complementary In Vitro and In Vivo Approaches to Model and Study the Neuromuscular Junction',
    'Patient-Derived Primary Schwann Cell and Muscle Cultures to Model Human Nerve Injury',
    'Bioengineered Microvascular Patches to Promote Angiogenesis and Improve Nerve Regeneration',
    'Adipose-Derived Stem Cells from Discarded Lipoaspirate for Regenerative Medicine Research',
    'T Cell Receptor Profiling of Painful Human Neuromas',
  ];
  assert.deepEqual(basic.studies.map(study => study.title), titles);
  assert.equal(basic.studies.length, 7);
  assert.equal(basic.studies.filter(s => s.hideVisual).length, 3);
  assert.deepEqual(basic.studies.map(s=>s.image ?? null), [
    'images/research/basic-exosomes.jpg',
    null,
    'images/research/basic-nmj-imaging.webp',
    null,
    'images/research/basic-microvascular-patches.jpg',
    'images/research/basic-admsc-comparison.webp',
    null,
  ]);
  const page = render(basic);
  assert.equal((page.match(/class="project(?: project--text-only)?"/g) ?? []).length, 7);
  assert.equal((page.match(/class="project project--text-only"/g) ?? []).length, 3);
  assert.equal((page.match(/class="project-visual"/g) ?? []).length, 4);
  assert.ok(!page.includes('images/research/basic-exosome-neurosphere.webp'), 'Keep the earlier exosome image');
  for (const title of titles) assert.ok(page.includes(title), 'Missing project: ' + title);
  for (let i = 1; i < titles.length; i++) assert.ok(page.indexOf(titles[i-1]) < page.indexOf(titles[i]), 'Wrong project order');
  for (const path of basic.studies.map(s=>s.image).filter(Boolean)) {
    assert.ok(readFileSync(new URL('../' + path, import.meta.url)).length > 3000, 'Image must exist: ' + path);
    assert.ok(page.includes(path), 'Image must render: ' + path);
  }
  assert.ok(basic.studies[0].description.includes('Using proteomics'));
  assert.ok(basic.studies[1].description.includes('the same patient'));
  assert.ok(basic.studies[2].description.includes('3D co-cultures'));
  assert.ok(basic.studies[3].description.includes('primary cultures of Schwann cells and myoblasts'));
  assert.ok(basic.studies[4].description.includes('rat sciatic nerve gap model'));
  assert.ok(basic.studies[5].description.includes('patient-to-patient variability'));
  assert.ok(basic.studies[6].description.includes("the body's own nerve proteins"));
  assert.equal(titles.filter(t => t.startsWith('Adipose-Derived')).length, 1, 'Avoid duplicate adipose study');
  const researchCSS = readFileSync(new URL('../src/styles/pages/research.css', import.meta.url), 'utf8');
  assert.ok(researchCSS.includes('#page-research-basic .project-visual .visual-frame > img {'));
  assert.ok(researchCSS.includes('object-fit: contain;'));
  const responsiveCSS = readFileSync(new URL('../src/styles/photo-sizing.css', import.meta.url), 'utf8');
  const frameSelector = '#page-research-basic .project-visual .visual-frame:has(> img) {';
  const imageSelector = '#page-research-basic .project-visual .visual-frame > img {';
  const frameStart = responsiveCSS.indexOf(frameSelector);
  const imageStart = responsiveCSS.indexOf(imageSelector);
  assert.ok(frameStart >= 0 && imageStart >= 0, 'Both Basic Science image rules must exist');
  const frameRules = responsiveCSS.slice(frameStart, responsiveCSS.indexOf('}', frameStart));
  const imageRules = responsiveCSS.slice(imageStart, responsiveCSS.indexOf('}', imageStart));
  for (const rule of ['aspect-ratio: auto;', 'background: transparent;', 'border: 0;', 'box-shadow: none;']) assert.ok(frameRules.includes(rule));
  for (const rule of ['height: auto;', 'object-fit: contain;', 'border: 0;', 'box-shadow: none;']) assert.ok(imageRules.includes(rule));
  assert.ok(!responsiveCSS.includes('#page-research-clinical .project-visual .visual-frame:has(> img)'));
  assert.ok(!page.includes('images/research/basic-denervated-tissue.jpg'));
});

test('Basic Science descriptions link the exact requested text without exposing raw markup or changing Clinical Studies', () => {
  const clinicalUrl = 'https://depts.washington.edu/uwnerve/#research-clinical';
  const expected = [
    [1, 'collect human nerve and muscle specimens during peripheral nerve surgery', clinicalUrl],
    [2, 'Neuromuscular Disease Research Group', 'https://ndrg.uw.edu/'],
    [3, 'human nerve and muscle tissue collected during peripheral nerve surgery', clinicalUrl],
    [4, 'Dr. Samuel Rayner', 'https://sites.uw.edu/raynerlab/'],
    [5, 'fluid collected during liposuction surgeries', clinicalUrl],
    [6, 'Dr. Aakanksha Jain', 'https://www.jainlab-uw.com/'],
    [6, 'neuroma tissue collected during peripheral nerve surgery', clinicalUrl],
  ];
  const page = render(basic);
  for (const [i, phrase, url] of expected) {
    assert.equal(basic.studies[i].descriptionLinks[phrase], url);
    assert.ok(basic.studies[i].description.includes(phrase), 'Phrase absent from project description: ' + phrase);
    assert.ok(page.includes(`href="${url}" target="_blank" rel="noopener noreferrer">${phrase}</a>`), 'Missing inline link: ' + phrase);
  }
  assert.equal((page.match(/<a href="https:\/\/depts\.washington\.edu\/uwnerve\/#research-clinical"/g) || []).length, 4);
  assert.ok(!render(clinical).includes('human nerve and muscle tissue collected during peripheral nerve surgery'));
});
