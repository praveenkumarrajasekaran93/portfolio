// ============================================================
//  MASTER PROFILE DATA  —  SINGLE SOURCE OF TRUTH
// ------------------------------------------------------------
//  Edit THIS file to update your details. Everything else reads
//  from here:
//    • the live website (About, Skills, Experience, Projects,
//      Certifications, Education, Contact all render from this)
//    • every downloadable resume (your latest data is rendered
//      into the PDF layout you pick)
//
//  You never edit index.html for content again — just this file.
//  After editing, refresh the page; downloads use it automatically.
// ============================================================

const PROFILE_DATA = {

    // ---- Identity -------------------------------------------------
    identity: {
        fullName: 'Praveen Kumar Rajasekaran',
        title: 'AI Infrastructure & Operations Engineer | Cloud / DevOps Engineer',
        // The two roles, shown separately in the website hero.
        headline: ['AI Infrastructure & Operations Engineer', 'Cloud / DevOps Engineer'],
        yearsExperience: 11,
        availability: 'Open to opportunities',
        // Short professional summary — used at the top of resumes.
        summary: 'Specialist in cost-optimised, scalable infrastructure with no compromise on performance. AI Infrastructure & Operations and Cloud / DevOps Engineer with 11+ years of experience building ' +
            'resilient multi-cloud and virtualised infrastructure. NVIDIA-Certified Associate in AI Infrastructure ' +
            'and Operations (NCA-AIIO) and Cisco CCNA. Specialised in CI/CD automation, containerisation, ' +
            'and cloud security, with a track record of leading teams and acting as security SPOC.',
        // Longer hero blurb shown on the website home section.
        heroDescription: 'My core strength is cost-optimised, scalable infrastructure with no compromise on performance. ' +
            'I design, automate and secure the infrastructure that modern applications and AI workloads run on: ' +
            'multi-cloud, containers, CI/CD, networking and operations, backed by 11+ years in production environments.'
    },

    // ---- Contact --------------------------------------------------
    contact: {
        phone: '+91 8056804695',
        phoneLink: '+918056804695',
        email: 'praveenkumarrajasekaran93@gmail.com',
        location: 'Bangalore, Karnataka, India',
        linkedin: 'https://www.linkedin.com/in/praveen-kumar-itconsultant',
        github: 'https://github.com/praveenkumarrajasekaran93'
    },

    // ---- About ----------------------------------------------------
    about: {
        role: 'Infrastructure engineer for cloud, DevOps and AI workloads',
        paragraphs: [
            "I design and run scalable multi-cloud environments, automate CI/CD pipelines, and secure applications through " +
            "white-box, black-box and grey-box testing. My path runs from network engineering to senior system administration " +
            "to DevOps and cloud.",
            "I have now added the NVIDIA-Certified Associate credential in AI Infrastructure and Operations, extending that " +
            "foundation to GPU-accelerated computing: the hardware, networking, software stack and operations behind AI workloads.",
            "I have led cross-functional teams, served as Single Point of Contact (SPOC) for security incidents, and enjoy " +
            "mentoring. I also build websites and use AI tools such as Claude Code and GitHub Copilot in my daily work."
        ],
        highlights: [
            'Cost Optimisation',
            'Multi-Cloud Architecture',
            'Security SPOC',
            'ISO 27001',
            'Team Leadership',
            'AI-Assisted Development'
        ],
        awards: [
            'ACE Performance of the Year 2025',
            'Brainiac Idean 2021'
        ]
    },

    // ---- Signature strength (featured panel above About) ----------
    specialty: {
        label: 'Core strength',
        title: 'Cost-optimised, scalable infrastructure with zero compromise on performance',
        points: [
            { title: 'Cost optimised', text: 'Cloud and on-premises environments designed so that spend matches real demand.' },
            { title: 'Scalable', text: 'Auto-scaling, containers and load balancing that grow and shrink with the workload.' },
            { title: 'Performance first', text: 'Monitoring and tuning, so that savings never come at the expense of speed or availability.' }
        ]
    },

    // ---- Headline figures (website hero strip) --------------------
    stats: [
        { value: '11+', label: 'Years in IT infrastructure' },
        { value: '200+', label: 'Instances migrated' },
        { value: '300+', label: 'Mailboxes migrated' },
        { value: '2', label: 'Company awards' }
    ],

    // ---- Areas of expertise (website) -----------------------------
    expertise: [
        {
            title: 'AI Infrastructure & Operations',
            note: 'NVIDIA certified (NCA-AIIO)',
            points: [
                'GPU-accelerated computing and AI data centre fundamentals',
                'NVIDIA hardware and software stack for training and inference',
                'Networking and storage considerations for AI clusters',
                'Monitoring, orchestration and virtualisation of GPU resources'
            ]
        },
        {
            title: 'Cloud & DevOps',
            note: 'Since 2021',
            points: [
                'Scalable multi-cloud architecture with a focus on AWS',
                'CI/CD automation with Jenkins, GitLab and Terraform',
                'Docker and Kubernetes for auto-scaling workloads',
                'Load balancing with NGINX and HAProxy, cost optimisation'
            ]
        },
        {
            title: 'Systems, Network & Security',
            note: 'CCNA certified',
            points: [
                'Linux and Windows server administration',
                'Proxmox, ESXi and vCenter virtualisation',
                'Firewalls: SonicWall, FortiGate and pfSense',
                'Penetration testing, security audits and Nagios monitoring'
            ]
        }
    ],

    // ---- Categorized tool matrix (website Skills > Full Stack) ----
    skillMatrix: [
        { dir: '~/ai-infrastructure', items: ['GPU Computing', 'NVIDIA AI Enterprise', 'NGC', 'DGX Systems', 'DCGM', 'InfiniBand', 'vGPU / MIG', 'Slurm'] },
        { dir: '~/devops-tools', items: ['Jenkins', 'GitLab', 'Docker', 'Kubernetes', 'Terraform', 'SonarQube', 'Kafka', 'Git', 'Bugzilla'] },
        { dir: '~/cloud-and-web', items: ['AWS', 'IIS', 'NGINX', 'HAProxy', 'Apache', '.NET', 'Microservices'] },
        { dir: '~/security', items: ['SonicWall', 'pfSense', 'FortiGate', 'Sequrite', 'Burp Suite', 'Nmap', 'Nessus', 'ISO 27001'] },
        { dir: '~/monitoring', items: ['Nagios Core', 'New Relic', 'Resource Monitoring'] },
        { dir: '~/virtualization', items: ['Proxmox', 'ESXi', 'vCenter', 'Clustering'] },
        { dir: '~/servers-and-os', items: ['Windows Server', 'SUSE Linux', 'Ubuntu'] },
        { dir: '~/databases', items: ['Oracle', 'PostgreSQL', 'MSSQL'] },
        { dir: '~/scripting', items: ['Bash', 'PowerShell', 'Python'] },
        { dir: '~/ai-assisted-dev', items: ['Claude Code', 'GitHub Copilot', 'Website Development'] },
        { dir: '~/mail-and-bi', items: ['HMail', 'O365', 'Roundcube', 'Power BI', 'Tableau'] }
    ],

    // ---- Work experience -----------------------------------------
    experience: [
        {
            role: 'DevOps Cloud Engineer',
            company: 'Idea Infinity IT Solution Pvt. Ltd.',
            dates: 'February 2021 - Present',
            bullets: [
                'Designing and deploying scalable cloud architectures for multi-cloud environments',
                'Automating deployment pipelines & optimizing CI/CD processes using Jenkins, GitLab, & Terraform',
                'Managing containerized environments with Docker & Kubernetes for auto-scaling',
                'Leading AWS cloud infrastructure with focus on security and cost optimization',
                'Implementing load balancing solutions using NGINX & HAProxy',
                'Conducting penetration testing and vulnerability assessments',
                'Leading IT teams and mentoring professionals'
            ]
        },
        {
            role: 'Senior System Administrator',
            company: 'Idea Infinity IT Solution Pvt. Ltd.',
            dates: 'August 2016 - January 2021',
            bullets: [
                'Administered Linux & Windows servers ensuring system availability',
                'Implemented firewall solutions using SonicWall & FortiGate',
                'Optimized virtualized environments (Proxmox, ESXi, vCenter)',
                'Conducted security audits and penetration testing',
                'Managed Nagios Core for proactive monitoring',
                'Provided tier 2 & 3 technical support'
            ]
        },
        {
            role: 'Junior Network Engineer',
            company: 'Tata Teleservice, Bangalore',
            dates: 'November 2015 - July 2016',
            bullets: [
                'Configured and troubleshooted DSL modems and routers',
                'Managed DSLAM servers for broadband services',
                'Provided customer support and network troubleshooting',
                'Conducted network maintenance and software upgrades'
            ]
        }
    ],

    // ---- Notable projects ----------------------------------------
    projects: [
        { name: 'Multi-Cloud Infrastructure Migration', icon: '☁️', description: 'Migrated 200+ instances from physical servers to Proxmox virtualized environment with clustering and SAN storage for improved scalability.', tags: ['Proxmox', 'Virtualization', 'Clustering'] },
        { name: 'Email Migration & Exchange Server', icon: '📧', description: 'Successfully migrated 300+ employee email mailboxes to on-premises HMail Exchange server, ensuring seamless communication.', tags: ['HMail', 'Email Infrastructure'] },
        { name: 'Endpoint Security Implementation', icon: '🔒', description: 'Led endpoint security implementation across organization using Sequrite, providing advanced antivirus and security features.', tags: ['Sequrite', 'Security'] },
        { name: 'PostgreSQL Active Directory Integration', icon: '🔐', description: 'Implemented access control in PostgreSQL integrated with Active Directory for enhanced security and high availability.', tags: ['PostgreSQL', 'Active Directory', 'Security'] },
        { name: 'AI-Based OCR Mobile Module', icon: '🤖', description: 'Led developer team to implement AI-based OCR module in a mobile application, utilizing new technologies recognized by IdeaInfinity.', tags: ['AI/ML', 'OCR'] },
        { name: 'Nagios Enterprise Monitoring', icon: '📊', description: 'Implemented Nagios Core for enterprise-level monitoring across 200+ instances, enhancing system reliability and efficiency.', tags: ['Nagios', 'Monitoring'] }
    ],

    // ---- Certifications ------------------------------------------
    //  badge     : image path; entries with a badge are featured
    //  verifyUrl : your public Credly link (leave '' to hide the button)
    certifications: [
        { name: 'NCA-AIIO', detail: 'NVIDIA-Certified Associate: AI Infrastructure and Operations', issuer: 'NVIDIA', badge: 'assets/badges/nca-aiio.png', verifyUrl: '' },
        { name: 'CCNA', detail: 'Cisco Certified Network Associate', issuer: 'Cisco', badge: 'assets/badges/ccna.png', verifyUrl: '' },
        { name: 'DevOps Training', detail: 'Tools and Automation Practices' },
        { name: 'Cybersecurity', detail: 'Fundamentals and Advanced Techniques' },
        { name: 'Penetration Testing', detail: 'Vulnerability Assessment and Exploitation' }
    ],

    // ---- Education -----------------------------------------------
    education: [
        {
            degree: 'Bachelor of Engineering (B.E.)',
            field: 'Electronics & Communication',
            institution: 'Sri Ramakrishna Engineering College, Coimbatore',
            dates: '2015',
            notes: ['Graduated with distinction, GPA: 7.5']
        }
    ],

    // ---- Contact-section intro (website) -------------------------
    contactIntro: {
        heading: "Let's Connect",
        text: "I'm always open to discussing new opportunities, collaborations, or simply connecting with fellow professionals " +
            "in AI infrastructure, cloud and DevOps."
    }
};

window.PROFILE_DATA = PROFILE_DATA;
