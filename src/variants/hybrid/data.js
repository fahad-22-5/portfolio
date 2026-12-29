// All site content lives here so copy edits never touch layout code.
// Engineering leads; the client-facing delivery work runs alongside it.

export const profile = {
  name: 'Fahad Eqbal Hashmi',
  short: 'FEH',
  role: 'Software Engineer',
  location: 'Noida, India',
  email: 'eqbalfahad@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fahadeqbalhashmi',
  linkedinHandle: 'fahadeqbalhashmi',
  github: 'https://github.com/fahad-22-5',
  githubHandle: 'fahad-22-5',
};

export const stats = [
  { value: '100K+', label: 'Parcels sorted per day by systems I architected' },
  { value: '10K/hr', label: 'Sustained peak throughput' },
  { value: '2.5 mo', label: 'On-site in Madrid, taking a system live with the client team' },
  { value: '2', label: 'Peer-reviewed papers — IEEE & Wiley' },
];

export const experiences = [
  {
    code: 'CHK-03',
    status: 'Active',
    role: 'Software Engineer',
    company: 'Falcon Autotech Pvt Ltd',
    period: 'Jul 2024 — Present',
    location: 'Noida, India',
    scope: 'Design → build → on-site go-live → support',
    bullets: [
      'Architected high-throughput core sortation services processing 100,000+ parcels a day, built to sustain peak loads of 10,000+ parcels per hour.',
      'Led a 2.5-month on-site deployment in Madrid, Spain — integrating sorting and warehouse automation software for a major European last-mile e-commerce logistics provider, working directly with their team on the floor.',
      "Delivered an end-to-end automation project for one of India's largest retail companies — PTL (Put-to-Light) systems, conveyors, a .NET web backend and client-facing RabbitMQ integration APIs — and ran integration testing and UAT sign-off on-site with the client.",
      'Developed PLC communication layers that connect software to physical sortation hardware on the warehouse floor.',
      'Trained client teams with walkthroughs and live demos, and turned their feedback into on-the-spot improvements during rollout.',
      'Implemented cron-based schedulers for automated reporting, data sync and system health monitoring, plus optimised stored procedures for high-volume SQL data flows.',
      'Owned post-go-live support — debugging live issues and shipping fixes after handover.',
      'Deployed and remotely tested high-throughput PTL and conveyor automation supporting B2B and B2C fulfilment for a leading Middle Eastern apparel brand in Riyadh.',
    ],
    tech: ['.NET', 'C#', 'RabbitMQ', 'Windows Services', 'SQL Server', 'MySQL', 'RESTful APIs', 'PLC', 'SIT / UAT'],
  },
  {
    code: 'CHK-02',
    status: 'Delivered',
    role: 'Salesforce Developer Intern',
    company: 'TheSmartBridge',
    period: 'May 2023 — Jul 2023',
    location: 'Remote',
    bullets: [
      'Completed 3+ cloud projects and 10+ comprehensive Salesforce modules.',
      'Built custom applications with Apex and Flows to automate business processes.',
      'Implemented Shield Platform Encryption to harden data security.',
    ],
    tech: ['Apex', 'Salesforce Flows', 'Shield Encryption', 'Cloud Automation'],
  },
  {
    code: 'CHK-01',
    status: 'Delivered',
    role: 'Frontend Developer Intern',
    company: 'Ulavi Technologies',
    period: 'Jan 2023 — May 2023',
    location: 'Remote',
    bullets: [
      'Built an attraction-ticketing website with React and Tailwind CSS.',
      'Cut page load times by 20% through performance optimisation.',
      'Adopted Agile practices for 25% faster project delivery.',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Performance Optimization', 'Agile'],
  },
];

// Forward deployed work. The first entry is the featured one.
// Clients are described, never named.
// geo turns the globe; without one a report counts as home ground.
export const fieldHome = { name: 'NOIDA', country: 'india', lat: 28.5, lon: 77.4 };
export const fieldReports = [
  {
    place: 'Madrid, Spain',
    geo: { name: 'MADRID', country: 'spain', lat: 40.4, lon: -3.7 },
    mode: 'On-site',
    client: 'European last-mile logistics',
    stat: '2.5 mo',
    statLabel: 'on-site with the client’s team, from integration to go-live',
    report: [
      ['The job', 'Bring sorting and warehouse automation software live for a major last-mile e-commerce logistics provider.'],
      ['My part', 'Led the deployment: integrated the software with the floor, ran it with their team and fixed things on the spot when the floor showed us something the spec didn’t.'],
      ['Outcome', 'Live, with the client’s team trained to run it.'],
    ],
    tags: ['Deployment lead', 'Integration', 'Live debugging', 'Client training'],
  },
  {
    place: 'Retail automation, India',
    mode: 'On-site',
    client: 'One of India’s largest retailers',
    report: [
      ['The job', 'Get Put-to-Light, conveyors and the client’s own systems working as one line.'],
      ['My part', 'Built the .NET web backend and the RabbitMQ APIs the client integrates with, then ran the integration testing at their site.'],
      ['Outcome', 'Delivered end to end, with UAT signed off by the client.'],
    ],
    tags: ['.NET', 'RabbitMQ', 'PTL', 'UAT sign-off'],
  },
  {
    place: 'Riyadh, Saudi Arabia',
    geo: { name: 'RIYADH', country: 'saudi', lat: 24.7, lon: 46.7 },
    mode: 'Remote',
    client: 'Leading Middle Eastern apparel brand',
    report: [
      ['The job', 'High-throughput Put-to-Light and conveyor automation for the brand’s fulfilment.'],
      ['My part', 'Deployed the system and tested it remotely, without standing on the floor.'],
      ['Outcome', 'Supports both B2B and B2C fulfilment.'],
    ],
    tags: ['PTL', 'Conveyors', 'Remote testing', 'B2B + B2C'],
  },
];

export const deployLoop = [
  { title: 'Build', desc: 'Design the services and the PLC layer that talks to the hardware.' },
  { title: 'Test together', desc: 'Integration testing and UAT with the client’s team, not just mine.' },
  { title: 'Go live', desc: 'Be there for it, and fix what the spec missed.' },
  { title: 'Train', desc: 'Walkthroughs and live demos for the people who will use it.' },
  { title: 'Stay on', desc: 'Debug live issues and ship fixes after handover.' },
];

export const skillBins = [
  { bin: 'A', title: 'Backend Core', skills: ['.NET', 'C#', 'RabbitMQ', 'Windows Services', 'RESTful APIs', 'API Design', 'Unit Testing', 'OOPs'] },
  { bin: 'B', title: 'Data & Storage', skills: ['SQL Server', 'MySQL', 'Stored Procedures', 'Database Design', 'NoSQL'] },
  { bin: 'C', title: 'Shipping to Production', skills: ['On-site deployment', 'SIT & UAT', 'Live debugging', 'Walkthroughs & demos', 'Client training', 'Stakeholder coordination', 'Documentation', 'Post-go-live support'] },
  { bin: 'D', title: 'AI, Tools & Cloud', skills: ['Claude Code', 'Codex', 'Cursor', 'Antigravity', 'RAG', 'LLMs & AI Agents', 'Vector search', 'AWS', 'GCP', 'Git · GitHub · Bitbucket'] },
];

export const softSkills = [
  'System Design', 'Debugging & Root-Cause Analysis', 'Data Structures & Algorithms', 'Clear communication',
  'Cross-team collaboration', 'Decision-making', 'Agile practices', 'Continuous learning',
];

export const publications = [
  {
    stat: '97.15%',
    statLabel: 'model accuracy on held-out data — beating a BERT baseline',
    title: 'A Pilot Study of a Gamified CBT-Based Digital Approach for Body Image Distress and Appearance-Related Concerns',
    journal: 'Human Behavior and Emerging Technologies (Wiley)',
    date: 'Jul 2026',
    abstract:
      'Body image concerns are a significant mental-health challenge, yet stigma, cost and limited access to professionals keep many from seeking help. We built a pilot-scale serious game that combines Cognitive Behavioural Therapy techniques with AI-driven, real-time emotional assessment to deliver interactive, personalised guidance. The adaptive feedback system offers more personalised support during play than traditional approaches. The AI model reached 97.15% accuracy on held-out test data, outperforming a BERT-based baseline classifier, and the study gives preliminary indications that gamification can be a scalable, accessible route to mental-health support.',
    tags: ['AI/ML', 'NLP', 'CBT', 'Serious games', 'Mental-health tech'],
  },
  {
    stat: '~99%',
    statLabel: 'ASL recognition accuracy on a self-built 40,000-image dataset',
    title: 'Impact of Colour Image and Skeleton Plotting on Sign Language Recognition Using Convolutional Neural Networks (CNN)',
    journal: 'IEEE',
    date: 'Mar 2024',
    abstract:
      'Sign language is a powerful, inclusive means of expression for the deaf and hard-of-hearing community. We introduced a CNN model for American Sign Language recognition, where users capture hand-gesture images and the model predicts the sign. The paper measures how preprocessing — colour images versus skeleton-mapped plotting — changes accuracy. With a self-created dataset of 40,000+ images and colour skeleton-mapped signs, we reached ~99% accuracy, showing how much preprocessing matters to CNN performance.',
    tags: ['CNN', 'Computer vision', 'Python', 'TensorFlow', 'Image processing'],
  },
];

export const highlights = [
  { label: '2.5 years in production', detail: 'Backend .NET/C# systems' },
  { label: 'Go-lives on two continents', detail: 'India · Madrid on-site · Riyadh' },
  { label: 'From code to sign-off', detail: 'SIT, UAT, training, support' },
  { label: '2 research publications', detail: 'IEEE + Wiley (HBET)' },
];

export const education = [
  { period: '2020 — 2024', school: 'Amity University, Noida', detail: 'B.Tech (Hons), Computer Science & Engineering · Minor in AI & Machine Learning' },
  { period: 'Study abroad', school: 'International academic exposure', places: [
    { map: 'usa', country: 'USA', city: 'New York', school: 'Adelphi University' },
    { map: 'uk', country: 'UK', city: 'London', school: 'Birkbeck, University of London' },
  ] },
  { period: 'Certifications', school: 'AWS Academy Graduate', detail: 'Elements of AI — University of Helsinki' },
];

// Games on this site, shown in the Playables section.
export const playables = [
  {
    id: 'warehouse',
    kind: 'Warehouse rover',
    input: 'Keyboard or touch',
    title: 'Drive the warehouse.',
    text: 'A 3D sortation hall. Drive the rover across the floor, reach signal towers to unlock my work history, and watch Put-to-Light and an ASRS run around you.',
    features: ['Signal towers · work history', 'Power-up modules · skills', 'Data caches · achievements'],
    hud: ['Mission 1 / 3', 'Reach the signal tower'],
    cta: 'Start the shift',
    url: '/warehouse',
    event: 'warehouse_bonus_clicked',
  },
  {
    id: 'cafe',
    kind: 'Barista sim',
    input: 'Mouse + keys or controller',
    title: 'Run the coffee bar.',
    text: 'A first-person 3D cafe where every drink is made by hand. Pull the shot, steam the milk and pour it while customers wait. The score comes from what you did, never from luck.',
    features: ['Grind and tamp · espresso', 'Steam and pour · latte art', 'Serve the queue · five shifts'],
    hud: ['Doors open', '3 customers waiting'],
    cta: 'Open the cafe',
    url: '/cafe?from=playables',
    event: 'cafe_opened',
  },
];

export const offShift = [
  { title: 'Caffeine powered', desc: 'Deep down the specialty-coffee rabbit hole. Output is now measured in espresso shots and pour-over bloom times.', play: { url: '/cafe', label: 'Open my 3D cafe', note: 'Playable' } },
  { title: 'Spider-sense, on call', desc: "Massive superhero nerd. I don't spin webs, I build the systems behind them, and my spider-sense is an alert that tingles before the warehouse floor notices anything." },
  { title: 'Globe trotter', desc: 'Have passport, will travel — getting lost in foreign cities and pretending I speak the language.' },
  { title: 'Cinema purist', desc: "If I'm watching a movie, it's in a theatre. No laptops, no small screens, no exceptions." },
];

export const conveyorItems = [
  '.NET', 'C#', 'RabbitMQ', 'SQL Server', 'PLC', 'RESTful APIs', 'SIT & UAT', 'Windows Services',
  'System Design', 'RAG', 'AI Agents', 'AWS', 'On-site deployment', 'Claude Code', 'Live debugging', 'PTL',
];
