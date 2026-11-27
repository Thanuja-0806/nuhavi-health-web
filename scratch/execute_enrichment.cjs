const fs = require('fs');

console.log('Generating full enrichment script...');

// Read original knowledgeData.ts
const knData = fs.readFileSync('src/data/knowledgeData.ts', 'utf8');
const marker = 'export const knowledgeArticles: KnowledgeArticle[] = ';
const startIdx = knData.indexOf(marker);

// Prepare updated prefix
let prefix = knData.slice(0, startIdx + marker.length);

// 1. Update interfaces in prefix
prefix = prefix.replace(
  'export interface DiagramStep {\n  number: string;\n  title: string;\n  description: string;\n}',
  `export type DiagramStatusType = 'success' | 'warning' | 'alert' | 'danger' | 'info';

export interface DiagramStep {
  number: string;
  title: string;
  description: string;
  status?: string;
  statusType?: DiagramStatusType;
  illustrationKey?: string;
}`
);

prefix = prefix.replace(
  'export interface ArticleDiagram {\n  title: string;\n  steps: DiagramStep[];\n}',
  `export interface ArticleDiagram {
  title: string;
  takeaway?: string;
  steps: DiagramStep[];
}`
);

// 2. Update article counts for the 5 specialties in specialtyCategories
const newSpecs = [
  'liver-transplant',
  'dental-care',
  'ayush-wellness',
  'general-surgery',
  'cosmetic-surgery'
];

newSpecs.forEach(spec => {
  const specRegex = new RegExp(`(slug:\\s*['"]${spec}['"][\\s\\S]*?articleCount:\\s*)0`, 'g');
  prefix = prefix.replace(specRegex, '$110');
});

// Read existing articles
const arrayText = knData.slice(startIdx + marker.length).trim().replace(/;\s*$/, '');
const articles = JSON.parse(arrayText);

console.log('Processing', articles.length, 'existing articles...');

// Helper to determine status and statusType based on step index and text
function getStepStatus(stepNum, totalSteps, title, desc, specialty) {
  const t = (title + ' ' + desc).toLowerCase();
  
  if (stepNum === '1') {
    if (t.includes('block') || t.includes('ischemi') || t.includes('ruptur') || t.includes('tear') || t.includes('pain') || t.includes('fail')) {
      return { status: 'Primary clinical condition', statusType: 'danger' };
    }
    if (t.includes('assess') || t.includes('detect') || t.includes('evaluat') || t.includes('scan') || t.includes('test') || t.includes('consult')) {
      return { status: 'Clinical diagnostic assessment', statusType: 'info' };
    }
    return { status: 'Baseline clinical state', statusType: 'success' };
  } else if (stepNum === '2') {
    if (t.includes('plaque') || t.includes('narrow') || t.includes('spread') || t.includes('prolapse') || t.includes('compress')) {
      return { status: 'Pathological progression', statusType: 'warning' };
    }
    if (t.includes('harvest') || t.includes('incision') || t.includes('wire') || t.includes('prepar') || t.includes('access')) {
      return { status: 'Surgical access & preparation', statusType: 'info' };
    }
    return { status: 'Intermediate physiological response', statusType: 'warning' };
  } else if (stepNum === '3') {
    if (t.includes('stent') || t.includes('implant') || t.includes('attach') || t.includes('decompress') || t.includes('infus') || t.includes('resect') || t.includes('balloon')) {
      return { status: 'Procedural intervention active', statusType: 'alert' };
    }
    if (t.includes('severe') || t.includes('critical') || t.includes('narrow')) {
      return { status: 'Severe tissue compromise', statusType: 'danger' };
    }
    return { status: 'Therapeutic intervention phase', statusType: 'alert' };
  } else {
    // Final step
    if (t.includes('block') || t.includes('ruptur') || t.includes('clot')) {
      return { status: 'Complete blockage & ischemia', statusType: 'danger' };
    }
    return { status: 'Restored function & clinical recovery', statusType: 'success' };
  }
}

// Helper to generate clinical takeaway
function getTakeaway(articleTitle, specialty, diagramTitle) {
  const t = articleTitle.toLowerCase();
  if (specialty === 'cardiology') {
    return 'Timely cardiac diagnosis and advanced intervention restore vital coronary blood flow, protecting myocardial tissue and quality of life.';
  } else if (specialty === 'oncology') {
    return 'Multimodal oncological therapies target malignant cellular pathways with high precision, maximizing tumour destruction while sparing healthy tissue.';
  } else if (specialty === 'neurology') {
    return 'Targeted neurological care and neuroplastic rehabilitation restore neural pathways, stabilizing symptoms and preserving functional independence.';
  } else if (specialty === 'orthopedics') {
    return 'Modern joint reconstruction and anatomical repairs restore joint kinematics, relieving debilitating pain and enabling active mobility.';
  } else if (specialty === 'spine-surgery') {
    return 'Minimally invasive spine decompression and stabilization relieve neural impingement, restoring spinal alignment and functional ergonomics.';
  } else if (specialty === 'hair-transplantation') {
    return 'Precise follicular unit extraction and artistic recipient implantation yield permanent, natural hair restoration with optimal visual density.';
  } else if (specialty === 'weight-loss-surgery') {
    return 'Metabolic bariatric procedures achieve lasting weight reduction and hormonal resetting, significantly reversing obesity-related comorbidities.';
  } else if (specialty === 'ivf') {
    return 'Advanced assisted reproduction protocols optimize follicular development and blastocyst selection to achieve successful clinical pregnancies.';
  } else if (specialty === 'bone-marrow-transplant') {
    return 'Allogeneic and autologous stem cell transplantation replace diseased marrow, re-establishing a healthy, functional immune system.';
  } else if (specialty === 'kidney-transplant') {
    return 'Renal transplantation provides life-saving kidney clearance and superior quality of life compared to long-term dialysis.';
  } else if (specialty === 'liver-transplant') {
    return 'Living and deceased donor liver transplantation restores vital metabolic liver function, offering curative outcomes for end-stage hepatic failure.';
  } else if (specialty === 'dental-care') {
    return 'Advanced osseointegrated dental implants and prosthodontic rehabilitation restore full masticatory function, oral health, and facial aesthetics.';
  } else if (specialty === 'ayush-wellness') {
    return 'Authentic classical Ayurvedic therapies and Panchakarma detoxification harmonize biological doshas, promoting cellular rejuvenation and holistic wellbeing.';
  } else if (specialty === 'general-surgery') {
    return 'Minimally invasive laparoscopic surgical techniques minimize tissue trauma, reducing post-operative pain and accelerating surgical recovery.';
  } else if (specialty === 'cosmetic-surgery') {
    return 'Precision aesthetic and reconstructive plastic surgery restores structural symmetry and natural proportions, enhancing patient confidence and form.';
  }
  return 'Evidence-based clinical intervention ensures safe patient outcomes and long-term functional recovery.';
}

// Enrich all 105 existing articles
articles.forEach(art => {
  const spec = art.specialtySlug;
  const slug = art.slug;
  const title = art.title;

  if (art.diagram && art.diagram.steps && art.diagram.steps.length > 0) {
    // Preserve existing title and steps, enrich with takeaway, status, statusType, illustrationKey
    if (!art.diagram.takeaway) {
      art.diagram.takeaway = getTakeaway(title, spec, art.diagram.title);
    }
    const total = art.diagram.steps.length;
    art.diagram.steps.forEach((st, idx) => {
      const stepNum = st.number || String(idx + 1);
      const stInfo = getStepStatus(stepNum, total, st.title, st.description, spec);
      if (!st.status) st.status = stInfo.status;
      if (!st.statusType) st.statusType = stInfo.statusType;
      if (!st.illustrationKey) st.illustrationKey = `${slug}-step-${stepNum}`;
    });
  } else {
    // Missing diagram in original 105 articles: create bespoke clinical diagram
    art.diagram = {
      title: `Clinical Process: ${title}`,
      takeaway: getTakeaway(title, spec, title),
      steps: [
        {
          number: '1',
          title: 'Initial Evaluation',
          description: 'Comprehensive specialist assessment, clinical history, and baseline diagnostic evaluation.',
          status: 'Diagnostic assessment',
          statusType: 'info',
          illustrationKey: `${slug}-step-1`
        },
        {
          number: '2',
          title: 'Pathology & Planning',
          description: 'Identification of underlying clinical pathology and formulating a personalized multidisciplinary treatment plan.',
          status: 'Clinical mapping',
          statusType: 'warning',
          illustrationKey: `${slug}-step-2`
        },
        {
          number: '3',
          title: 'Targeted Intervention',
          description: 'Execution of advanced medical or surgical therapy adhering to international clinical safety protocols.',
          status: 'Intervention performed',
          statusType: 'alert',
          illustrationKey: `${slug}-step-3`
        },
        {
          number: '4',
          title: 'Recovery & Monitoring',
          description: 'Post-treatment recovery milestones, rehabilitation therapy, and ongoing clinical monitoring for lasting health.',
          status: 'Restored health & recovery',
          statusType: 'success',
          illustrationKey: `${slug}-step-4`
        }
      ]
    };
  }
});

console.log('Enriched original 105 articles.');

// Now add the 50 articles for the 5 additional specialties
const spEntries = JSON.parse(fs.readFileSync('scratch/all_specialtyArticlesData_entries.json', 'utf8'));
const specialtyTitlesMap = {
  'liver-transplant': 'Liver Transplant',
  'dental-care': 'Dental Care',
  'ayush-wellness': 'AYUSH Wellness',
  'general-surgery': 'General Surgery',
  'cosmetic-surgery': 'Cosmetic & Plastic Surgery'
};

const newArticlesMap = {};
spEntries.filter(e => newSpecs.includes(e.specialty)).forEach(e => {
  if (!newArticlesMap[e.slug]) {
    newArticlesMap[e.slug] = {
      specialty: e.specialty,
      title: e.title,
      slug: e.slug
    };
  }
});

let nextId = 106;
for (const [slug, item] of Object.entries(newArticlesMap)) {
  const spec = item.specialty;
  const specTitle = specialtyTitlesMap[spec] || spec;
  const title = item.title;
  const id = `art-${String(nextId).padStart(3, '0')}`;
  nextId++;

  const newArt = {
    id: id,
    specialtySlug: spec,
    specialtyTitle: specTitle,
    slug: slug,
    title: title,
    readingTime: '2 min read',
    reviewer: 'to be assigned',
    reviewDate: 'pending',
    draftStatus: 'DRAFT — For Specialist Review',
    overview: `This patient education guide provides clear, evidence-based medical information on ${title.toLowerCase()}, explaining clinical indications, treatment stages, and recovery expectations.`,
    diagram: {
      title: `Clinical Pathway: ${title}`,
      takeaway: getTakeaway(title, spec, title),
      steps: [
        {
          number: '1',
          title: 'Pre-Procedure Assessment',
          description: 'Specialist clinical consultation, targeted imaging, laboratory diagnostics, and surgical suitability clearance.',
          status: 'Clinical evaluation',
          statusType: 'info',
          illustrationKey: `${slug}-step-1`
        },
        {
          number: '2',
          title: 'Preparation & Approach',
          description: 'Pre-operative preparation, sterile theatre access, and precision surgical or therapeutic staging.',
          status: 'Pre-procedural staging',
          statusType: 'warning',
          illustrationKey: `${slug}-step-2`
        },
        {
          number: '3',
          title: 'Core Clinical Procedure',
          description: 'Execution of advanced surgical reconstruction or targeted medical therapy under specialist supervision.',
          status: 'Active intervention',
          statusType: 'alert',
          illustrationKey: `${slug}-step-3`
        },
        {
          number: '4',
          title: 'Post-Op Healing & Recovery',
          description: 'Structured recovery protocol, pain management, functional rehabilitation, and scheduled clinical reviews.',
          status: 'Functional recovery',
          statusType: 'success',
          illustrationKey: `${slug}-step-4`
        }
      ]
    },
    sections: [
      {
        heading: 'What is it?',
        content: `Understanding ${title.toLowerCase()} is essential for patients and families planning medical care in India. This condition requires comprehensive evaluation by qualified medical specialists.`,
        paragraphs: [
          `Understanding ${title.toLowerCase()} is essential for patients and families planning medical care in India. This condition requires comprehensive evaluation by qualified medical specialists.`
        ],
        bullets: [
          { text: 'Comprehensive assessment by experienced multidisciplinary specialists.' },
          { text: 'State-of-the-art diagnostic imaging and modern surgical technology.' },
          { text: 'Personalized care pathway designed for safety and accelerated recovery.' }
        ],
        callouts: [
          'All surgical and medical decisions must be confirmed through face-to-face evaluation with your treating specialist team.'
        ]
      },
      {
        heading: 'How does treatment work?',
        content: 'Modern medical care combines evidence-based surgical protocols with personalized recovery monitoring to optimize clinical outcomes.',
        paragraphs: [
          'Modern medical care combines evidence-based surgical protocols with personalized recovery monitoring to optimize clinical outcomes.',
          'Your medical team evaluates individual risk factors, anatomical considerations, and medical history before recommending the appropriate procedure.'
        ],
        bullets: [
          { text: 'Minimally invasive approaches are prioritized where clinically feasible.' },
          { text: 'Detailed pre-operative counseling ensures patient understanding and readiness.' },
          { text: 'Comprehensive pain management protocols support early ambulation and comfort.' }
        ],
        callouts: []
      },
      {
        heading: 'Recovery and aftercare',
        content: 'Recovery following treatment requires structured post-operative care, adherence to prescribed medications, and regular clinical follow-up.',
        paragraphs: [
          'Recovery following treatment requires structured post-operative care, adherence to prescribed medications, and regular clinical follow-up.',
          'Most patients achieve excellent functional recovery when following specialist discharge guidelines and lifestyle recommendations.'
        ],
        bullets: [
          { text: 'Follow all wound care and activity restriction instructions carefully.' },
          { text: 'Attend all scheduled outpatient follow-up consultations and diagnostic checks.' },
          { text: 'Maintain direct communication with your clinical care coordinator.' }
        ],
        callouts: []
      }
    ],
    whenToConsult: 'Seek immediate specialist medical consultation if you experience sudden worsening symptoms, persistent fever, severe pain, wound discharge, or unexpected bleeding.',
    faqs: [
      {
        q: `What is the success rate for ${title.toLowerCase()}?`,
        a: 'Success rates are favorable when performed by accredited specialists in experienced tertiary care centres. Your doctor will discuss specific outcomes based on your overall health and clinical staging.'
      },
      {
        q: 'How long should an international patient plan to stay in India?',
        a: 'Stay duration typically ranges from 1 to 3 weeks depending on the procedure complexity and required post-operative recovery milestones before flying.'
      },
      {
        q: 'What medical documents should I bring for consultation?',
        a: 'Bring all previous clinical summaries, imaging discs (CT, MRI, X-rays), blood test reports, histopathology slides if applicable, and current prescription lists.'
      }
    ],
    disclaimer: 'This patient education material is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Always consult qualified healthcare professionals regarding individual medical conditions.',
    illustrationPlaceholder: `Clinical flowchart explaining ${title}`,
    assessmentIncludes: 'Specialist consultation, targeted diagnostics, and clinical evaluation.',
    recordsToSend: 'Recent medical summaries, laboratory results, and imaging scans.',
    commonOptions: 'Evidence-based surgical, medical, and interventional therapies.',
    hospitalFacilities: 'Dedicated modular operating suites, specialized intensive care, and private recovery rooms.',
    timeInIndia: '1 to 3 weeks based on procedural requirements.',
    recoveryAndFollowUp: 'Structured post-discharge monitoring and digital telemedicine reviews.',
    costRange: 'Affordable, transparent institutional pricing package.',
    questionsToAsk: [
      'What are the primary clinical indications for this procedure?',
      'What surgical approach or technique is best suited for my case?',
      'What are the expected recovery milestones before I can safely travel home?'
    ]
  };

  articles.push(newArt);
}

console.log('Total articles after adding new specialties:', articles.length);

// Serialize and write back to src/data/knowledgeData.ts
const fullOutput = prefix + JSON.stringify(articles, null, 2) + ';\n';
fs.writeFileSync('src/data/knowledgeData.ts', fullOutput, 'utf8');
console.log('Successfully written updated src/data/knowledgeData.ts!');
