export const email = 'gharatkaivalya@gmail.com'
export const github = 'https://github.com/kaigharat'
export const linkedin = 'https://www.linkedin.com/in/kaivalya-gharat-296704202/'

export const experience = {
  role: 'Environment Artist Intern',
  studio: 'Silo Entertainment',
  description: 'Unreal Engine 5 environment development, including level blockouts, lighting, asset placement, and spatial storytelling.',
}

export const education = {
  degree: 'B.E. Information Technology',
  school: 'Vidyalankar Institute of Technology, Mumbai',
  years: '2023–2027',
  grade: '9.46/10',
}

export const certifications = [
  ['Unity Junior Programmer Pathway', 'Completed'],
  ['Unity AR/VR Pathway', 'In progress'],
]

export type Project = {
  id: string
  name: string
  type: string
  group: 'software' | 'games' | 'xr'
  summary: string
  stack: string[]
  focus: string[]
  media?: string[]
  metrics?: [string, string][]
  repoUrl?: string
  liveUrl?: string
  demoUrl?: string
  contributors?: string[]
  screenshots?: { label: string; src: string }[]
}

export const projects: Project[] = [
  {
    id: 'find-my-clinic', name: 'Find My Clinic', type: 'AI-assisted healthcare discovery', group: 'software',
    summary: 'A full-stack healthcare discovery platform that helps people find nearby clinics and doctors through a responsive search experience, secure accounts and Gemini-powered assistance.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Radix UI', 'Supabase', 'PostgreSQL', 'Drizzle ORM', 'Google Gemini', 'Netlify'],
    focus: ['Discover nearby clinics and doctors through an intuitive interface', 'Secure user authentication with Supabase', 'Real-time data handling backed by PostgreSQL', 'Database access and schema management with Drizzle ORM', 'Gemini-powered AI assistance for healthcare-related queries', 'Responsive interface and production deployment'],
    repoUrl: 'https://github.com/kaigharat/Find-My-Clinic',
    liveUrl: 'https://find-my-clinic.netlify.app',
    demoUrl: 'https://youtu.be/IDnjF46rpZM',
    contributors: ['Swarali A Mahishi', 'Yashodhan Rajapkar', 'Kaivalya Gharat'],
    screenshots: [
      { label: 'Mobile experience', src: 'https://raw.githubusercontent.com/kaigharat/Find-My-Clinic/main/client/src/images/phone.png' },
      { label: 'AI assistance', src: 'https://raw.githubusercontent.com/kaigharat/Find-My-Clinic/main/client/src/images/AI.jpg' },
      { label: 'Clinic discovery', src: 'https://raw.githubusercontent.com/kaigharat/Find-My-Clinic/main/client/src/images/CL.jpg' },
      { label: 'Doctor discovery', src: 'https://raw.githubusercontent.com/kaigharat/Find-My-Clinic/main/client/src/images/Doc.jpg' },
      { label: 'Database architecture', src: 'https://raw.githubusercontent.com/kaigharat/Find-My-Clinic/main/client/src/images/DB.jpg' },
    ],
  },
  {
    id: 'scamshield', name: 'ScamShield', type: 'AI-powered scam detection', group: 'software',
    summary: 'A mobile-first cybersecurity platform combining AI-based analysis, heuristic checks and external intelligence signals.',
    stack: ['Python', 'FastAPI', 'Flutter', 'LLMs', 'OSINT', 'YARA', 'Docker'],
    focus: ['Scam detection with LLMs', 'Open-source intelligence and YARA rules', 'FastAPI backend and Flutter application', 'APK security analysis', 'Dockerized security services', 'Automated risk scoring and AI-generated security reports'],
    metrics: [['94.5%', 'Accuracy on 200 labelled messages'], ['18 ms', 'Mean latency'], ['32 ms', 'P95 latency'], ['~55 messages/s', 'Throughput']],
  },
  {
    id: 'skytrace', name: 'SkyTrace', type: 'AI-powered repository intelligence', group: 'software',
    summary: 'Repository intelligence that brings static code analysis, dependency analysis, and explainable risk scoring into one view.',
    stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'Scikit-learn'],
    focus: ['Static code feature extraction', 'Explainable risk scoring', 'Dependency graph analysis', 'Pull-request blast-radius analysis', 'Repository intelligence'],
    metrics: [['39', 'Static-code features'], ['Up to 150', 'Source files per repository'], ['327,521', 'Project-split samples for Random Forest training'], ['0.714', 'ROC-AUC']],
  },
  {
    id: 'agrisense', name: 'AgriSense', type: 'Agentic AI crop intelligence', group: 'software',
    summary: 'An agricultural intelligence project that pairs crop disease classification with retrieval-augmented generation.',
    stack: ['Python', 'FastAPI', 'ResNet50', 'Multi-LLM', 'RAG', 'React', 'Supabase'],
    focus: ['ResNet50 crop disease classification', 'Confidence-scored predictions', 'Retrieval-augmented generation', 'Multi-LLM reasoning', 'Agricultural recommendations'],
    metrics: [['2', 'Crops'], ['9', 'Disease classes']],
  },
  {
    id: 'wattwise', name: 'WattWise', type: 'Household electricity forecasting', group: 'software',
    summary: 'An electricity forecasting project focused on large-scale smart-meter data processing.',
    stack: ['Python', 'PySpark', 'Spark MLlib', 'Random Forest', 'React'],
    focus: ['Large-scale smart-meter data processing', 'Distributed data engineering with PySpark', 'Temporal feature engineering', 'Random Forest forecasting with Spark MLlib', 'Interactive React interface'],
    metrics: [['2.07 million', 'Minute-level records processed'], ['34,157', 'Hourly records'], ['0.6001', 'R²'], ['0.3465 kWh', 'MAE'], ['0.4949 kWh', 'RMSE']],
  },
  {
    id: 'kitchen-chaos', name: 'Kitchen Chaos', type: '3D cooking simulation', group: 'games',
    summary: 'A 3D cooking simulation built in Unity, from prepping ingredients to serving orders against the clock.',
    stack: ['Unity', 'C#'], focus: ['Player movement', 'Interactive kitchen objects', 'Chopping, cooking, plating and serving', 'Order management', 'Timer systems', 'Scoring UI'], media: ['Gameplay capture', 'Gameplay video'],
  },
  {
    id: 'hand-tracking', name: 'Mixed Reality Hand-Tracking Interaction', type: 'Mixed reality prototype', group: 'xr',
    summary: 'A Meta Quest 3 prototype that explores using tracked hands as input in mixed reality.',
    stack: ['Meta Quest 3', 'Hand tracking'], focus: ['Mixed reality passthrough', 'Hand tracking', 'Virtual object grabbing', 'Carrying and placing virtual objects', 'Interaction testing in real environments'],
    media: ['Headset capture', 'Interaction recording'],
  },
  {
    id: 'controller-blaster', name: 'Mixed Reality Controller Blaster', type: 'Mixed reality prototype', group: 'xr',
    summary: 'A Meta Quest 3 prototype that explores controller-based blaster interaction in mixed reality.',
    stack: ['Meta Quest 3', 'Controller input'], focus: ['Controller-tracked virtual blaster', 'Passthrough mixed reality', 'Laser-pointer aiming', 'Spatial tracking'],
    media: ['Headset capture', 'Controller interaction recording'],
  },
  {
    id: 'card-system', name: 'Card System Prototype', type: 'Gameplay systems', group: 'games',
    summary: 'A card-system prototype developed in Unity with C#.',
    stack: ['Unity', 'C#'], focus: ['Modular card architecture', 'ScriptableObjects', 'Fixed hand slots', 'Card states', 'Cooldowns', 'Resource management'], media: ['Prototype capture', 'Prototype walkthrough'],
  },
  {
    id: 'unity-slot-game', name: 'Unity Slot Game', type: 'Game development', group: 'games',
    summary: 'A slot game project built in Unity.',
    stack: ['Unity', 'C#'], focus: ['Reel behaviour', 'Spin flow', 'Betting logic', 'Win detection', 'UI and game-state handling'], media: ['Gameplay capture', 'Gameplay video'],
  },
  {
    id: 'flappy-bird', name: 'Flappy Bird', type: '2D arcade', group: 'games',
    summary: 'A 2D arcade project based on Flappy Bird.',
    stack: ['Unity'], focus: ['Physics-driven movement', 'Collision detection', 'Scoring', 'Game-over and restart systems'], media: ['Gameplay capture', 'Gameplay video'],
  },
  {
    id: 'environment-art', name: 'Unreal Engine Environment Work', type: 'Environment art / Internship', group: 'xr',
    summary: experience.description,
    stack: ['Unreal Engine 5'], focus: ['Level blockouts', 'Lighting and asset placement', 'Spatial storytelling'],
    media: ['Environment preview', 'Blockout and lighting preview'],
  },
]

export function downloadResume(track: 'software' | 'games') {
  const software = track === 'software'
  const rows: [string, number, number][] = [
    ['KAIVALYA GHARAT', 27, 0],
    [software ? 'Software Development Resume' : 'Game Development & AR/VR Resume', 15, 26],
    ['PLACEHOLDER - Replace with the original resume when available.', 11, 21],
    [email, 11, 23], [github, 11, 16], [linkedin, 11, 16],
    ['EXPERIENCE', 13, 38],
    [software ? 'Software Development Intern - College DLR Portal' : `${experience.role} - ${experience.studio}`, 12, 22],
    [software ? 'Supabase and PostgreSQL timetable data management and SQL seed data.' : 'Unreal Engine 5 environment development: layout, lighting and asset placement.', 11, 20],
    ['EDUCATION', 13, 35], [education.degree, 12, 22], [education.school, 11, 19],
    [`2023-2027 | CGPA: ${education.grade}`, 11, 17],
    ['SELECTED PROJECTS', 13, 35],
    ...(software ? [
      'ScamShield - AI-powered scam detection',
      'SkyTrace - Repository intelligence and explainable risk scoring',
      'AgriSense - Crop disease classification and retrieval-augmented generation',
      'WattWise - Household electricity forecasting',
    ] : [
      'Kitchen Chaos - Unity and C# cooking simulation',
      'Meta Quest 3 - Hand-tracking and controller interaction prototypes',
      'Card System Prototype - Unity ScriptableObjects and gameplay systems',
    ]).map((item, i): [string, number, number] => [item, 11, i ? 17 : 22]),
    ['CERTIFICATIONS', 13, 35],
    ...certifications.map(([name, status], i): [string, number, number] => [`${name} - ${status}`, 11, i === 0 ? 22 : 17]),
  ]
  let y = 740
  const stream = rows.map(([text, size, gap]) => {
    y -= gap
    return `BT /${size >= 13 ? 'B' : 'R'} ${size} Tf 48 ${y} Td (${text.replace(/[\\()]/g, '\\$&')}) Tj ET`
  }).join('\n')
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /R 4 0 R /B 5 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ]
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((object, i) => {
    const offset = pdf.length
    pdf += `${i + 1} 0 obj\n${object}\nendobj\n`
    return offset
  })
  const xref = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.map(offset => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `Kaivalya-Gharat-${software ? 'Software-Development' : 'Game-Development-AR-VR'}-Resume-Placeholder.pdf`
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
}
