export const PROFILE = {
  fullName: 'Josiah Mark Castor',
  shortName: 'JOSIAHDOESTECH',
  greetingAccent: "Hey, I'm an",
  displayHeadlineTop: 'Application',
  displayHeadlineBottom: 'Support.',
  headlineAccentWord: 'security.',
  headline: 'Application Support | Information Security | IT Operations',
  rotatingRoles: [
    'Application Support Engineer',
    'Backend & Integration Specialist',
    'Information Security & IT Ops Focus',
  ],
  tagline:
    'Keeping banking systems reliable, secure, and running smoothly from code to production.',
  subtagline:
    'Programmer Analyst and Application Support Engineer at Metrobank working across backend services, MFA releases, and daily ops.',
  location: 'Quezon City, Metro Manila, Philippines',
  email: 'Josiahmcastor917@gmail.com',
  linkedin: 'https://www.linkedin.com/in/josiahmarkcastor/',
  github: 'https://github.com/josiahdoestech',
  resumeUrl: './resume.pdf',
  photoUrl: './images/profile.svg',
  photoAlt: 'Josiah Mark Castor',
  heroRightCard: {
    eyebrow: 'ENTERPRISE PRODUCTION',
    title: 'Banking & FinTech',
    metric: 'Since 2022',
  },
  heroBottomCards: [
    {
      label: 'ACCESS & HARDENING',
      value: 'MFA · SASL/SSL',
      sub: 'AES & CRUD Flows',
    },
    {
      label: 'MICROSERVICES & TOOLS',
      value: 'Kafka · Grafana',
      sub: 'APIs & Data Utilities',
    },
  ],
  pillarStrip: [
    { num: '#01', label: 'Work Experiences', target: '#experience' },
    { num: '#02', label: 'Projects & Case Studies', target: '#projects' },
    { num: '#03', label: 'Technical Capabilities', target: '#skills' },
    { num: '#04', label: 'Credentials & Training', target: '#certifications' },
  ],
};

export const ABOUT_CONTENT = {
  paragraphs: [
  'I work in banking IT, where uptime, careful releases, and data protection come first. Since September 2023, I have supported backend services and day-to-day production operations.',
  'My day-to-day work connects backend engineering, operations, and security—helping roll out mobile MFA updates, supporting MFA access and app connections, protecting service credentials and messaging, and checking APIs before release.',
  'Outside of work, I advise IT students on thesis architecture, system flows, and database design—guiding their technical approach rather than coding for them—while growing my focus in information and application security.',
],
  highlights: [
    {
      label: 'Enterprise Domain',
      value: 'Banking Production Systems',
      detail: 'Supporting live backend services with careful release and change habits.',
    },
    {
      label: 'Security Implementation',
      value: 'MFA, SASL/SSL & AES',
      detail: 'Supporting MFA service connections, login flows, credentials, and service traffic.',
    },
    {
      label: 'Operational Discipline',
      value: 'Monitoring & Incident Response',
      detail: 'Watching system health, checking APIs, and helping resolve production issues.',
    },
  ],
};

export const EXPERIENCE = [
  {
    id: 'metrobank',
    role: 'Programmer Analyst / Application Support Engineer',
    organization: 'Metropolitan Bank & Trust Company (Metrobank)',
    location: 'Metro Manila, Philippines',
    period: 'September 2023 – Present',
    type: 'Full-Time · Enterprise Banking',
    summary:
      'Supporting live backend services, MFA access and connections, and mobile authentication in a banking environment.',
    responsibilities: [
      'Maintain and support Java, Spring Boot, Kafka, and PostgreSQL backend services in production.',
      'Set up SASL/SSL messaging security and AES-encrypted credentials across Kafka services.',
      'Support MFA service access and connections so bank applications can use MFA, including create, read, update, and delete (CRUD) access flows.',
      'Support iOS and Android MFA app releases, including Node.js updates and build checks.',
      'Test and verify REST APIs using Swagger and Postman before releases go out.',
      'Track system health, uptime, and latency on Grafana dashboards and help investigate issues.',
      'Run server checks and file transfers with PuTTY and WinSCP.',
      'Coordinate incidents, urgent requests, and releases using Jira, Confluence, and SharePoint.',
      'Work with developers and teams to fix issues and keep services steady.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Apache Kafka',
      'PostgreSQL',
      'SASL/SSL',
      'AES Encryption',
      'MFA (iOS & Android)',
      'CRUD Access Support',
      'Node.js',
      'Grafana',
      'Swagger / Postman',
      'Linux / SFTP',
      'Jira & Confluence',
    ],
  },
  {
    id: 'thesis-coordinator',
    role: 'Thesis IT Coordinator & Student Tutor',
    organization: 'Academic / Educational Support',
    location: 'Metro Manila, Philippines',
    period: '2020 – Present',
    type: 'Advisory & Technical Mentorship',
    summary:
      'Guiding IT students on system design, databases, and capstone projects.',
    responsibilities: [
      'Mentor students building IT thesis and capstone projects.',
      'Help with system setup, coding, databases, troubleshooting, and documentation.',
      'Guide students in planning features and fixing build or logic issues.',
      'Review progress and suggest practical improvements before final defense.',
    ],
    technologies: [
      'System Architecture',
      'Database Design',
      'Software Troubleshooting',
      'Technical Documentation',
      'Requirements Analysis',
    ],
  },
  {
    id: 'pc-green',
    role: 'Computer Technician & Sales Associate',
    organization: 'PC Green',
    location: 'Metro Manila, Philippines',
    period: '2019',
    type: 'Hardware & Technical Support',
    summary:
      'Hardware troubleshooting, PC builds, and helping customers pick the right gear.',
    responsibilities: [
      'Troubleshoot, diagnose, and maintain PC hardware and software.',
      'Help customers choose parts and accessories that fit what they need.',
      'Explain hardware specs and options in plain terms.',
      'Assemble PCs, install parts, configure systems, and demo products.',
    ],
    technologies: [
      'Hardware Diagnostics',
      'PC Assembly',
      'OS & Software Configuration',
      'Technical Consultation',
    ],
  },
];

export const CASE_STUDIES = [
  {
    id: 'metrobank-mfa-google-play',
    category: 'Security & IAM',
    categoryLabel: 'Public Mobile App · Production Support',
    title: 'Metrobank MFA — Mobile Multi-Factor Authentication',
    sanitizationNote:
      'Listed on Google Play; internal systems, keys, and private details are left out.',
    externalUrl:
      'https://play.google.com/store/apps/details?id=com.metrobank.mfauthenticator&hl=en',
    externalLabel: 'View on Google Play',
    overview:
      'Helped support releases, service connections, and stability for a widely used mobile authenticator app.',
    problem:
      'High-traffic login apps need smooth updates, reliable MFA connections, and steady APIs so users do not get stuck.',
    role:
      'Application support helping with MFA access/connections, build checks, API testing, and releases and incidents.',
    architecture: [
      'Bank Apps & MFA Service Connections',
      'CRUD Access & Auth Flow Support',
      'Mobile MFA App (iOS & Android / Google Play)',
      'Production Monitoring & Incident Support',
    ],
    approach:
      'Helped connect bank apps to the MFA service, supported create, read, update, and delete access flows, checked builds and Node.js updates, and tested APIs with Swagger and Postman.',
    tools: [
      'Multi-Factor Authentication (MFA)',
      'Service Integration',
      'Google Play / Mobile Builds',
      'Node.js',
      'Jira',
    ],
    tradeoffs:
      'Keeping access changes and releases safe across platforms without slowing down urgent fixes.',
    outcome:
      'Helped keep mobile authentication rollouts and app connections reliable.',
  },
  {
    id: 'enterprise-mfa-services',
    category: 'Security & IAM',
    categoryLabel: 'Identity & Access Management',
    title: 'Enterprise MFA Services, App Connections & CRUD Access',
    sanitizationNote:
      'Sanitized summary — internal endpoints, app names, and private details are omitted.',
    overview:
      'Supported MFA services independent of the mobile app, including bank app connections, CRUD access flows, and API checks.',
    problem:
      'Bank applications needed dependable MFA service connections and working create, read, update, and delete (CRUD) access flows.',
    role:
      'Supported MFA service connections, CRUD access flows, and API checks using Swagger and Postman.',
    architecture: [
      'Standalone MFA Services & APIs',
      'Bank Application Connections',
      'CRUD Access Flows (Create, Read, Update, Delete)',
      'API Verification (Swagger, Postman & Jira)',
    ],
    approach:
      'Helped connect bank applications to the MFA services, supported create, read, update, and delete access flows, and verified APIs with Swagger and Postman.',
    tools: [
      'MFA Services',
      'REST APIs',
      'Swagger',
      'Postman',
      'Jira',
    ],
    tradeoffs:
      'Keeping service connections and CRUD access changes safe across updates without slowing down teams.',
    outcome:
      'Smoother MFA service connections and CRUD access support for bank applications.',
  },
  {
    id: 'dali-activity-html-parser',
    category: 'Backend & APIs',
    categoryLabel: 'GitHub Tool · Outlook HTML to JSON',
    title: 'DALI Activity HTML Parser',
    sanitizationNote:
      'High-level summary — internal templates, domains, and data are left out.',
    repoUrl: 'https://github.com/josiahdoestech/dali-activity-html-parser',
    overview:
      'Turns DALI details from Outlook HTML emails into clean JSON.',
    problem:
      'Pulling DALI info out of emails by hand takes time and is easy to mistype.',
    role:
      'Built and maintained the tool to automate turning email details into JSON.',
    architecture: [
      'Outlook Incident / Request HTML Email',
      'HTML DOM / Pattern Extractor',
      'DALI Field Normalization',
      'Structured JSON Output',
    ],
    approach:
      'Reads the HTML email body, grabs the DALI fields needed, and outputs JSON.',
    tools: ['GitHub', 'HTML Parsing', 'JSON', 'Outlook Workflow', 'Automation'],
    tradeoffs:
      'Dealing with messy email HTML while keeping the output consistent.',
    outcome:
      'Saved manual copy-paste work when tracking requests and incidents.',
  },
  {
    id: 'pipe-delimited-aligner',
    category: 'Operations & Observability',
    categoryLabel: 'GitHub Tool · Payment Gateway Report Utility',
    title: 'Pipe-Delimited Aligner (Payment Gateway)',
    sanitizationNote:
      'High-level summary — internal schemas, accounts, and transaction data are left out.',
    repoUrl: 'https://github.com/josiahdoestech/pipe-delimited-aligner',
    overview:
      'Helps programmer analysts pull needed rows and columns from daily payment files faster for investigations and extract requests.',
    problem:
      'Investigating issues and handling extract requests from large daily files takes too much time when you have to sift through extra fields manually.',
    role:
      'Built and maintained the script to speed up daily investigations and extract request prep.',
    architecture: [
      'Daily Payment Gateway CSV / File (100s–10,000s Rows)',
      'Record & Field Extractor',
      'Pipe-Delimited Aligner',
      'Formatted Transaction Report',
    ],
    approach:
      'Filters matching lines, extracts only the required fields, and formats them into clean pipe-delimited output.',
    tools: [
      'GitHub',
      'Payment Gateway',
      'CSV / File Parsing',
      'Pipe-Delimited Reports',
      'Data Extraction',
    ],
    tradeoffs:
      'Processing big daily files quickly while keeping the output easy to read during investigations.',
    outcome:
      'Cut down time spent on investigations and extract requests so programmer analysts can turn things around faster.',
  },
  {
    id: 'kafka-security-hardening',
    category: 'Security & IAM',
    categoryLabel: 'Enterprise Integration & Security',
    title: 'Kafka Microservices SASL/SSL & AES Credential Standardization',
    sanitizationNote:
      'Sanitized summary — internal hostnames, topics, and private identifiers are omitted.',
    overview:
      'Integrated or migrated from legacy Kafka to enterprise Kafka with SASL/SSL and AES-encrypted SSL credentials.',
    problem:
      'Moving off legacy Kafka to enterprise Kafka meant standardizing transport security and encrypting SSL credentials instead of leaving secrets exposed.',
    role:
      'Supported integration/migration to enterprise Kafka and set up SASL/SSL and AES encryption for SSL credentials across services.',
    architecture: [
      'Legacy to Enterprise Kafka Migration / Integration',
      'Spring Boot Producer / Consumer Microservices',
      'AES-Encrypted SSL Credential Store',
      'SASL/SSL Authenticated & Encrypted Broker Flow',
    ],
    approach:
      'Integrated or migrated services to enterprise Kafka, configured SASL/SSL, and applied AES encryption for SSL credentials.',
    tools: [
      'Java',
      'Spring Boot',
      'Apache Kafka',
      'SASL/SSL',
      'AES Encryption',
      'Git',
      'Jira',
    ],
    tradeoffs:
      'Migrating from legacy Kafka and rolling out encrypted SSL credentials across connected services without dropping messages.',
    outcome:
      'Smoother move to enterprise Kafka with encrypted SSL credentials and consistent service messaging.',
  },
  {
    id: 'grafana-observability-incident-ops',
    category: 'Operations & Observability',
    categoryLabel: 'Production Operations & Observability',
    title: 'Enterprise Microservices Telemetry Monitoring & Incident Diagnostics',
    sanitizationNote:
      'Sanitized summary — internal dashboard names, URLs, and hostnames are omitted.',
    overview:
      'Built Grafana dashboards and supported day-to-day monitoring, server checks, and incident handling.',
    problem:
      'Teams needed clear dashboards for transaction trends, daily ATM and transmission checks, remittance tracking, and license visibility.',
    role:
      'Created Grafana dashboards, watched system health, checked servers, and helped handle incidents and changes.',
    architecture: [
      'Grafana Dashboards (Trends, ATM, Transmissions, Remittance & Licenses)',
      'Backend Services & Databases',
      'SSH / SFTP Server Checks (PuTTY & WinSCP)',
      'Incident & Change Tracking (Jira, Confluence & SharePoint)',
    ],
    approach:
      'Built custom Grafana dashboards for transaction trends, daily operations, and license tracking, checked servers via SSH/SFTP, and logged incidents and changes.',
    tools: [
      'Grafana Labs',
      'Custom Dashboards',
      'MongoDB',
      'Docker',
    ],
    tradeoffs:
      'Keeping dashboards clear and practical for daily checks without exposing internal system details.',
    outcome:
      'Faster visibility into daily trends, operations, and incidents for support and engineering teams.',
  },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Information Security & Application Security',
    evidence: 'Professional Experience',
    description:
      'Securing banking integrations, managing MFA service access and mobile login flows, and protecting SSL credentials in production.',
    skills: [
      'Multi-Factor Authentication (MFA)',
      'CRUD Access Support',
      'AES Encryption',
      'Credential Security',
      'SASL/SSL Protocols',
      'Secure Application Configuration',
      'Authentication Mechanisms',
      'IAM Fundamentals',
    ],
  },
  {
    category: 'Backend Development & Messaging',
    evidence: 'Professional Experience',
    description:
      'Supporting, migrating, and troubleshooting Java and Spring Boot services, REST APIs, and Kafka event streams.',
    skills: [
      'Java',
      'Spring Boot',
      'Apache Kafka',
      'Event-Driven Architecture',
      'Node.js',
      'RESTful APIs',
    ],
  },
  {
    category: 'Databases & Data Engineering',
    evidence: 'Professional & Certified',
    description:
      'Querying and verifying production databases alongside certified training in SQL data modeling and structured pipelines.',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'SQL & Data Modeling',
      'Data Pipelines (DataCamp Certified)',
    ],
  },
  {
    category: 'Enterprise Apps, Monitoring & IT Operations',
    evidence: 'Professional Experience',
    description:
      'Day-to-day banking operations covering ticketing, attendance systems, Grafana dashboards, server diagnostics, and SRM rollouts.',
    skills: [
      'ITSP / Ticketing (Incidents & Requests)',
      'SharePoint (File Sharing)',
      'TKASS & BioStar (Attendance & Verification)',
      'SRM Setup & Deployment',
      'Grafana Monitoring & Dashboards',
      'Incident & Change Management',
      'Server Diagnostics',
    ],
  },
  {
    category: 'Communication & Documentation',
    evidence: 'Professional Experience',
    description:
      'Drafting clear Service Request change documentation and coordinating with servicing units and engineering teams during rollouts.',
    skills: [
      'Service Request (SR) Change Docs',
      'Servicing Unit Coordination',
      'Stakeholder Communication',
      'Release & Incident Handoffs',
      'Technical Guides & Runbooks',
    ],
  },
  {
    category: 'Infrastructure, APIs & Tooling',
    evidence: 'Hands-on Experience',
    description:
      'Daily command-line, API testing, container, and version control tools used to validate builds and troubleshoot live environments.',
    skills: [
      'Linux',
      'Docker',
      'SFTP / SSH (PuTTY, WinSCP)',
      'Swagger / OpenAPI',
      'Postman',
      'Git / GitHub / GitLab',
      'Jira & Confluence',
    ],
  },
  {
    category: 'Automation, Scripting & Report Utilities',
    evidence: 'Hands-on Experience',
    description:
      'Custom utilities built to parse Outlook emails into JSON and format payment gateway files faster during investigations and extract requests.',
    skills: [
      'HTML Email Parsing (Outlook to JSON)',
      'Pipe-Delimited & CSV File Alignment',
      'Payment Gateway Report Extraction',
      'Data Formatting & Cleanup',
      'Workflow Automation',
    ],
  },
  {
    category: 'System Builds, Databases & Hardware Diagnostics',
    evidence: 'Hands-on Experience',
    description:
      'Hands-on system architecture guidance for IT capstone projects, database troubleshooting, and PC hardware assembly and diagnostics.',
    skills: [
      'System & Database Troubleshooting',
      'Full-Stack Web & Mobile Builds (React / Node.js)',
      'PC Hardware Diagnostics & Assembly',
      'OS & Environment Configuration',
      'Technical Capstone Mentoring',
    ],
  },
  {
    category: 'Cloud Architecture & Applied AI Workflows',
    evidence: 'Training / Foundational Knowledge',
    description:
      'Structured bootcamps and hands-on workshops covering cloud migration, infrastructure as code, and practical AI development workflows.',
    skills: [
      'Cloud Architecture Fundamentals',
      'Cloud Migration Concepts',
      'Infrastructure as Code (IaC)',
      'Applied AI Development Workflows',
      'Prompt Engineering',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science in Information Technology',
  honors: 'Cum Laude',
  institution: 'Technological Institute of the Philippines — Quezon City',
  location: 'Philippines',
  year: '2022',
};

export const CERTIFICATIONS_AND_TRAINING = [
  {
    title: 'Data Engineer Associate Certification',
    type: 'Certification',
    issuer: 'DataCamp',
    date: 'Obtained: November 2025 · Expires: November 2027',
    details:
      'Covers data pipelines, SQL, data modeling, and data engineering basics.',
  },
  {
    title: 'The AI-Powered Professional (Claude Fundamentals & Applied AI Clinic)',
    type: 'Workshop / Training',
    issuer: 'Goodman Tech Workshops',
    date: 'Completed: July 2026',
    details:
      'Practical session on prompting, Claude basics, and using AI in dev workflows.',
  },
  {
    title: 'IT Bootcamp – Cloud Track',
    type: 'Bootcamp / Training',
    issuer: 'Cathedral of Praise',
    date: 'Completed: 2026',
    details:
      'Covers cloud basics, moving workloads to the cloud, and infrastructure as code.',
  },
];

export const SECURITY_FOCUS = {
  intro:
    'Growing my security skills on top of real production support—protecting data in transit, securing credentials, supporting MFA access and connections, and keeping systems steady.',
  appliedPractices: [
    {
      title: 'Transport & Messaging Security (SASL/SSL)',
      detail:
        'Configured encrypted messaging channels for Kafka services in production.',
    },
    {
      title: 'Credential & Secret Protection (AES)',
      detail:
        'Used AES encryption for credentials instead of leaving secrets in plain text.',
    },
    {
      title: 'Identity & Multi-Factor Authentication (MFA)',
      detail:
        'Supported bank app MFA connections, create/read/update/delete access flows, and mobile releases.',
    },
    {
      title: 'Operational Monitoring & Change Governance',
      detail:
        'Used Grafana, SSH/SFTP, and Jira/Confluence to monitor health and track changes.',
    },
  ],
  roadmapSlots: [
    {
      status: 'Planned Lab Track',
      title: 'SIEM Log Analysis & Detection Engineering Labs',
      detail: 'Notes and labs on log reviews, alerts, and incident handling.',
    },
    {
      status: 'Planned Lab Track',
      title: 'API & Web Application Security Assessments',
      detail: 'Notes on API security checks, auth flows, and fixes.',
    },
    {
      status: 'Planned Documentation',
      title: 'Hardening & Secure Configuration Runbooks',
      detail: 'Simple reference notes on service security and server baselines.',
    },
  ],
};