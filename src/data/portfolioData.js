export const PROFILE = {
  fullName: 'Josiah Mark Castor',
  shortName: 'JOSIAHDOESTECH',
  greetingAccent: "Hey, I'm a",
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
    'From enterprise microservices to production security—I build, harden, and support banking systems that stay resilient.',
  subtagline:
    'Programmer Analyst & Application Support Engineer at Metrobank with hands-on SASL/SSL, AES credential encryption, MFA deployment, and Grafana operations.',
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
      label: 'SECURITY & AUTH',
      value: 'MFA · SASL/SSL',
      sub: 'AES & IAM',
    },
    {
      label: 'BACKEND & OPS',
      value: 'Java · Kafka',
      sub: 'Grafana & SQL',
    },
  ],
  pillarStrip: [
    { num: '#01', label: 'Microservices & Kafka', target: '#projects' },
    { num: '#02', label: 'MFA & Credential Security', target: '#cybersecurity' },
    { num: '#03', label: 'Grafana & Incident Ops', target: '#experience' },
    { num: '#04', label: 'Cloud & Data Credentials', target: '#certifications' },
  ],
};

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am an IT professional and Programmer Analyst working within the banking industry, where reliability, change control, and data protection are non-negotiable. Since September 2022, I have maintained and supported enterprise backend microservices built with Java, Spring Boot, Apache Kafka, and PostgreSQL while managing production operations and incident workflows.',
    'My work sits at the intersection of software engineering, infrastructure operations, and application security. In production environments, I have implemented standardized SASL/SSL messaging security and AES-encrypted credential configurations across distributed Kafka services, supported iOS and Android Multi-Factor Authentication (MFA) deployments, and validated RESTful APIs prior to release.',
    'Alongside my enterprise role, I mentor graduating IT students as a Thesis IT Coordinator and Student Tutor, helping them structure system architectures, databases, and technical documentation. I am actively building on this operational foundation toward specialized roles in Information Security, Application Security, and Security Operations.',
  ],
  highlights: [
    {
      label: 'Enterprise Domain',
      value: 'Banking Production Systems',
      detail: 'Supporting high-availability Java, Spring Boot, and Kafka microservices under strict change controls.',
    },
    {
      label: 'Security Implementation',
      value: 'MFA, SASL/SSL & AES',
      detail: 'Hands-on configuration of encrypted credentials, secure service-to-service messaging, and mobile authentication.',
    },
    {
      label: 'Operational Discipline',
      value: 'Monitoring & Incident Response',
      detail: 'Proactive telemetry tracking via Grafana, server diagnostics, API validation, and emergency release coordination.',
    },
  ],
};

export const EXPERIENCE = [
  {
    id: 'metrobank',
    role: 'Programmer Analyst / Application Support Engineer',
    organization: 'Metropolitan Bank & Trust Company (Metrobank)',
    location: 'Metro Manila, Philippines',
    period: 'September 2022 – Present',
    type: 'Full-Time · Enterprise Banking',
    summary:
      'Maintain, secure, and support mission-critical backend microservices and mobile authentication systems in a regulated banking production environment.',
    responsibilities: [
      'Develop, maintain, and support enterprise backend microservices built with Java, Spring Boot, Apache Kafka, and PostgreSQL within a banking production environment.',
      'Implemented standardized SASL/SSL security protocols and AES-encrypted credential configurations across multiple Spring Boot Kafka producer and consumer services to strengthen secure service-to-service communication.',
      'Supported the implementation and production deployment of enterprise Multi-Factor Authentication (MFA) mobile applications across iOS and Android platforms, including Node.js runtime upgrades and build validation.',
      'Validate REST API endpoints and service integrations using Swagger and Postman, ensuring application functionality and proper API communication.',
      'Monitor application performance, service availability, latency, and infrastructure metrics through Grafana dashboards to identify operational issues and support incident investigation.',
      'Perform server diagnostics and secure file transfers using PuTTY and WinSCP while supporting enterprise application environments.',
      'Coordinate production incidents, emergency service requests, application releases, and deployment activities while maintaining technical documentation and change records through Jira, Confluence, and SharePoint.',
      'Collaborate with development teams and business stakeholders in resolving production issues, implementing application changes, and maintaining service reliability.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Apache Kafka',
      'PostgreSQL',
      'SASL/SSL',
      'AES Encryption',
      'MFA (iOS & Android)',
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
      'Provide structured technical mentorship and architectural review for undergraduate students building software engineering and database capstone systems.',
    responsibilities: [
      'Provide technical guidance and mentorship to students developing IT-related thesis projects and capstone applications.',
      'Assist students in system development, programming, database management, troubleshooting, and technical documentation.',
      'Guide students in identifying technical requirements, designing system solutions, and resolving development challenges.',
      'Review project progress and provide recommendations on software implementation, system functionality, and project deliverables.',
      'Support students in understanding IT concepts, applying problem-solving techniques, and presenting technical projects.',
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
      'Delivered hands-on hardware diagnostics, system assembly, software troubleshooting, and customer technical consultations.',
    responsibilities: [
      'Performed basic computer hardware and software troubleshooting, diagnosis, and maintenance.',
      'Assisted customers in identifying and selecting appropriate computer components, peripherals, and accessories based on their technical requirements.',
      'Provided product recommendations and technical explanations for computer hardware, peripherals, and related IT equipment.',
      'Assisted with computer assembly, hardware installation, configuration, and product demonstrations.',
      'Supported daily store operations while providing technical assistance and customer service.',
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
    id: 'kafka-security-hardening',
    category: 'Security & IAM',
    categoryLabel: 'Enterprise Integration & Security',
    title: 'Kafka Microservices SASL/SSL & AES Credential Standardization',
    sanitizationNote: 'Sanitized enterprise banking case study — internal hostnames, topics, and proprietary identifiers omitted.',
    overview:
      'Standardized transport security and externalized credential encryption across multiple Spring Boot Apache Kafka producer and consumer microservices operating in production.',
    problem:
      'Distributed event-driven services required consistent authentication, encrypted transport channels, and protected credential storage to prevent plaintext secret exposure and meet banking security standards.',
    role:
      'Programmer Analyst / Application Support Engineer responsible for configuring, validating, and rolling out standardized security properties across producer and consumer services.',
    architecture: [
      'Spring Boot Producer / Consumer Microservices',
      'AES-Encrypted Credential Store (Externalized Configuration)',
      'SASL/SSL Authenticated Broker Handshake',
      'Encrypted Event Stream Transport',
    ],
    approach:
      'Implemented uniform SASL/SSL protocol configurations for broker authentication and transport encryption, paired with AES-encrypted credential parameters so sensitive authentication properties remain protected at rest and during deployment.',
    tools: ['Java', 'Spring Boot', 'Apache Kafka', 'SASL/SSL', 'AES Encryption', 'Git', 'Jira'],
    tradeoffs:
      'Coordinating rolling deployments across interconnected producers and consumers required strict backward-compatibility checks and staged environment verification to avoid message consumption interruptions.',
    outcome:
      'Delivered standardized secure service-to-service messaging and encrypted credential handling across multiple production Kafka services without disclosing sensitive credentials in configuration files.',
  },
  {
    id: 'enterprise-mfa-deployment',
    category: 'Security & IAM',
    categoryLabel: 'Identity & Access Management',
    title: 'Enterprise Mobile Multi-Factor Authentication (MFA) Release & Runtime Upgrade',
    sanitizationNote: 'Sanitized enterprise case study — internal release pipelines and proprietary mobile identifiers omitted.',
    overview:
      'Supported cross-platform iOS and Android production releases and Node.js runtime upgrades for an enterprise Multi-Factor Authentication mobile application.',
    problem:
      'Maintaining secure, reliable customer and enterprise authentication workflows required modernizing underlying Node.js build dependencies and validating cross-platform mobile release packages prior to production rollout.',
    role:
      'Application Support Engineer supporting build validation, runtime upgrade verification, API integration checks, and coordinated production deployment.',
    architecture: [
      'iOS & Android Mobile MFA Clients',
      'Upgraded Node.js Build & Dependency Pipeline',
      'REST API & Authentication Gateway Validation',
      'Controlled Production Release & Change Governance',
    ],
    approach:
      'Assisted with Node.js runtime upgrades and cross-platform build validation, verified backend authentication API endpoints using Swagger and Postman, and coordinated change documentation and release approvals via Jira and Confluence.',
    tools: ['Multi-Factor Authentication (MFA)', 'Node.js', 'iOS & Android Builds', 'REST APIs', 'Swagger', 'Postman', 'Jira'],
    tradeoffs:
      'Upgrading runtime dependencies across dual mobile platforms required thorough regression validation of build toolchains and API handshakes before production cutover.',
    outcome:
      'Supported stable production deployment of updated iOS and Android MFA application builds with verified authentication API communication.',
  },
  {
    id: 'grafana-observability-incident-ops',
    category: 'Operations & Observability',
    categoryLabel: 'Production Operations & Observability',
    title: 'Enterprise Microservices Telemetry Monitoring & Incident Diagnostics',
    sanitizationNote: 'Sanitized operational workflow — internal dashboard URLs and server hostnames omitted.',
    overview:
      'End-to-end production observability, server diagnostics, and structured incident/change coordination for enterprise banking backend services.',
    problem:
      'Mission-critical financial services require continuous visibility into service availability, response latency, and infrastructure health to detect anomalies early and resolve production incidents rapidly.',
    role:
      'Application Support Engineer monitoring live dashboards, conducting server-level log and file diagnostics, and coordinating emergency service requests.',
    architecture: [
      'Java / Spring Boot & PostgreSQL Services',
      'Grafana Availability & Latency Dashboards',
      'SSH / SFTP Server Diagnostics (PuTTY & WinSCP)',
      'ITSM Change & Incident Governance (Jira / Confluence)',
    ],
    approach:
      'Monitored service health, throughput, and latency metrics through Grafana dashboards; executed server diagnostics and secure log/artifact transfers over SSH/SFTP using PuTTY and WinSCP; and documented root-cause findings and change records.',
    tools: ['Grafana', 'PostgreSQL', 'Linux', 'PuTTY (SSH)', 'WinSCP (SFTP)', 'Jira', 'Confluence', 'SharePoint'],
    tradeoffs:
      'Balancing rapid incident triage during emergency service requests with strict banking change-control documentation and auditability requirements.',
    outcome:
      'Maintained consistent operational visibility, structured incident investigation records, and reliable production change execution across enterprise application environments.',
  },
  {
    id: 'api-integration-validation-framework',
    category: 'Backend & APIs',
    categoryLabel: 'Backend & API Engineering',
    title: 'Enterprise RESTful API Contract & Integration Verification',
    sanitizationNote: 'Sanitized engineering workflow — internal endpoints and payloads omitted.',
    overview:
      'Systematic pre-deployment and post-release verification of RESTful service integrations connecting Spring Boot microservices and PostgreSQL data stores.',
    problem:
      'Multi-service enterprise architectures depend on strict API contract compliance and accurate database persistence across upstream and downstream consumers.',
    role:
      'Programmer Analyst / Application Support Engineer validating service endpoints, request/response schemas, and database state transitions.',
    architecture: [
      'OpenAPI / Swagger Contract Specifications',
      'Postman Integration Test Collections',
      'Spring Boot REST Controllers',
      'PostgreSQL Relational Persistence',
    ],
    approach:
      'Validated REST API endpoints against Swagger/OpenAPI definitions using structured Postman test suites, verifying authentication headers, error handling, and PostgreSQL data integrity during release cycles.',
    tools: ['RESTful APIs', 'Swagger / OpenAPI', 'Postman', 'Java', 'Spring Boot', 'PostgreSQL'],
    tradeoffs:
      'Ensuring thorough edge-case and error-response coverage within tight deployment windows without disrupting shared staging environments.',
    outcome:
      'Verified functional accuracy and reliable inter-service API communication across enterprise application releases.',
  },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Information Security & Application Security',
    evidence: 'Professional Experience',
    description: 'Applied directly in enterprise banking microservices and mobile authentication systems.',
    skills: [
      'Multi-Factor Authentication (MFA)',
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
    description: 'Production development, maintenance, and troubleshooting of enterprise services.',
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
    description: 'Relational and document databases supported in production and validated via certification.',
    skills: [
      'PostgreSQL',
      'MongoDB',
      'SQL & Data Modeling',
      'Data Pipelines (DataCamp Certified)',
    ],
  },
  {
    category: 'Monitoring, Observability & IT Operations',
    evidence: 'Professional Experience',
    description: 'Day-to-day production reliability, diagnostics, and IT service management.',
    skills: [
      'Grafana Monitoring',
      'Incident Management',
      'Production Support',
      'System Availability Monitoring',
      'IT Change Management',
      'Server Diagnostics',
    ],
  },
  {
    category: 'Infrastructure, APIs & Tooling',
    evidence: 'Hands-on Experience',
    description: 'Infrastructure utilities, API testing tools, and enterprise collaboration platforms.',
    skills: [
      'Linux',
      'Docker',
      'SFTP / SSH (PuTTY, WinSCP)',
      'Swagger / OpenAPI',
      'Postman',
      'Git / GitHub / GitLab',
      'Jira, Confluence & SharePoint',
    ],
  },
  {
    category: 'Cloud Architecture & Applied AI Workflows',
    evidence: 'Training / Foundational Knowledge',
    description: 'Structured bootcamps and technical workshops completed in 2026.',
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
      'Validated core competencies in data pipelines, SQL, data modeling, and production data engineering practices.',
  },
  {
    title: 'The AI-Powered Professional (Claude Fundamentals & Applied AI Clinic)',
    type: 'Workshop / Training',
    issuer: 'Goodman Tech Workshops',
    date: 'Completed: July 2026',
    details:
      'Hands-on program in prompt engineering, Claude fundamentals, and building applied AI workflows for software development.',
  },
  {
    title: 'IT Bootcamp – Cloud Track',
    type: 'Bootcamp / Training',
    issuer: 'Cathedral of Praise',
    date: 'Completed: 2026',
    details:
      'Intensive technical bootcamp covering cloud architecture fundamentals, cloud migration, and infrastructure as code.',
  },
];

export const SECURITY_FOCUS = {
  intro:
    'My transition toward Information Security and Security Operations is anchored in real production engineering—securing data in transit, encrypting credentials at rest, supporting multi-factor authentication, and maintaining operational resilience in banking systems.',
  appliedPractices: [
    {
      title: 'Transport & Messaging Security (SASL/SSL)',
      detail:
        'Configured authenticated, encrypted communication channels across Spring Boot Kafka producers and consumers in production.',
    },
    {
      title: 'Credential & Secret Protection (AES)',
      detail:
        'Implemented AES-encrypted credential configurations to eliminate plaintext sensitive parameters in service deployments.',
    },
    {
      title: 'Identity & Multi-Factor Authentication (MFA)',
      detail:
        'Supported cross-platform enterprise MFA mobile releases, runtime updates, and authentication API validation.',
    },
    {
      title: 'Operational Monitoring & Change Governance',
      detail:
        'Leveraged Grafana telemetry, secure SSH/SFTP administration, and strict Jira/Confluence change controls to uphold system integrity.',
    },
  ],
  roadmapSlots: [
    {
      status: 'Planned Lab Track',
      title: 'SIEM Log Analysis & Detection Engineering Labs',
      detail: 'Structured workspace reserved for documenting home-lab SIEM alert triage, log correlation, and incident response playbooks.',
    },
    {
      status: 'Planned Lab Track',
      title: 'API & Web Application Security Assessments',
      detail: 'Reserved for OWASP API Security Top 10 testing write-ups, authentication flow audits, and remediation notes.',
    },
    {
      status: 'Planned Documentation',
      title: 'Hardening & Secure Configuration Runbooks',
      detail: 'Reserved for sanitized reference guides on Spring Boot security hardening, TLS/SASL setup, and Linux baseline checks.',
    },
  ],
};
