import type { Copy } from './types';

export const en: Copy = {
    nav: [
        {
            label: 'Services', anchor: '#solutions',
        },
        {
            label: 'Process', anchor: '#process',
        },
        {
            label: 'Cases', anchor: '#cases',
        },
        {
            label: 'About', anchor: '#about',
        },
        {
            label: 'Contact', anchor: '#contact',
        },
    ],
    header: {
        allWorks: 'All Cases',
        themeToLight: 'Switch to light theme',
        themeToDark: 'Switch to dark theme',
        languageLabel: 'Switch language',
        logoAlt: 'Gk Wang Logo',
    },
    footer: {
        lead: 'Have a process problem to solve?',
        cta: 'Contact',
        tagline: 'Your External PM + Engineering Team · Taiwan',
        sitemapHeading: 'Site',
        linksHeading: 'Links',
        sitemap: [
            {
                label: 'Services', to: '/home#solutions',
            },
            {
                label: 'Process', to: '/home#process',
            },
            {
                label: 'Cases', to: '/home#cases',
            },
            {
                label: 'All Cases', to: '/works',
            },
            {
                label: 'About', to: '/home#about',
            },
            {
                label: 'Contact', to: '/home#contact',
            },
        ],
        rights: 'Gk All rights reserved.',
    },
    sections: {
        solutions: {
            title: 'Services', subtitle: '服務',
        },
        process: {
            title: 'Process', subtitle: '合作方式',
        },
        cases: {
            title: 'Cases', subtitle: '案例',
        },
        capabilities: {
            title: 'Skills', subtitle: '能力',
        },
        about: {
            title: 'About', subtitle: '關於',
        },
        contact: {
            title: 'Contact', subtitle: '聯絡',
        },
    },
    hero: {
        eyebrow: 'AI Solutions Engineer · Taiwan',
        titleLead: 'Your External PM',
        titleAccent: '+ Engineering Team.',
        paragraph: 'With a PM mindset, I break down complex requirements, analyze them and set priorities. With an engineering mindset, I plan the right solution, then build, deploy and maintain it myself. One point of contact, from problem definition to long-term operation — a long-term partner you can trust.',
        ctaPrimary: 'See How I Work',
        ctaSecondary: 'Discuss a Project',
        availability: 'Open to long-term partnerships: AI integration, workflow automation & system integration.',
    },
    heroFlow: {
        ariaLabel: 'How we work together: complex requirements are broken down with a PM mindset, planned with an engineering mindset, then built, deployed and maintained long term',
        caption: 'One point of contact, from problem definition to long-term operation',
        steps: [
            {
                title: 'Complex requirements',
                desc: 'Ideas scattered across emails, meetings, spreadsheets and departments',
            },
            {
                title: 'Break down & analyze',
                lens: 'PM',
                desc: 'Clarify the real problem, scope, priorities and milestones',
            },
            {
                title: 'Plan & deliver',
                lens: 'RD',
                desc: 'Pick the right solution; build, integrate, deploy and hand over documentation',
            },
            {
                title: 'Long-term maintenance',
                desc: 'Monitoring, maintenance and iteration after launch',
            },
        ],
    },
    dualLens: {
        lenses: [
            {
                tag: 'PM mindset',
                title: 'Make the requirements clear',
                points: [
                    {
                        label: 'Break down requirements',
                        desc: 'Find the problem that really needs solving, starting from scattered ideas and current workflows.',
                    },
                    {
                        label: 'Define scope',
                        desc: 'Decide what to do first, what not to do, and how it will be accepted.',
                    },
                    {
                        label: 'Plan milestones',
                        desc: 'Set priorities, schedule and risks so progress stays visible.',
                    },
                ],
            }, {
                tag: 'RD mindset',
                title: 'Make the solution dependable',
                points: [
                    {
                        label: 'Choose the right technology',
                        desc: 'No AI for AI’s sake — simple, maintainable solutions come first.',
                    },
                    {
                        label: 'Design the architecture',
                        desc: 'Integrate existing systems and data, with permissions, audit trails and error handling in mind.',
                    },
                    {
                        label: 'Deliver it myself',
                        desc: 'Development, testing and deployment, with documentation and knowledge transfer.',
                    },
                ],
            },
        ],
        note: 'The PM and the engineer are the same person: requirements carry technical feasibility from the moment they are analyzed, and plans carry scope and priorities from the moment they are drawn up, so nothing gets lost in translation.',
    },
    problems: {
        caseLinkPrefix: 'See the case: ',
        orderflowTitle: 'Orderflow: AI-assisted RFQ and quotation workflow',
        items: [
            {
                title: 'Requirements & solution planning',
                desc: 'Turn ideas scattered across departments into scope, priorities and milestones — what to do, what not to do, and how it will be accepted.',
            },
            {
                title: 'Workflow Automation',
                desc: 'Turn repetitive, cross-system manual work into automated workflows you can trace.',
                withOrderflowCase: true,
            },
            {
                title: 'AI adoption & integration',
                desc: 'Let AI organize and draft, while key decisions such as pricing and approval stay with rules and people. Evaluation, monitoring and error handling are planned together.',
            },
            {
                title: 'System integration & long-term operation',
                desc: 'Integrate existing systems such as APIs, databases, CRM, ERP, LINE and email, then deliver documentation and keep maintaining and iterating.',
            },
        ],
    },
    process: {
        intro: 'Pick the path that matches where you are: with clear requirements, follow the full process; with only an idea, start from the smallest prototype.',
        loopLabel: '↻ Repeat until it is ready to scale',
        tracks: [
            {
                key: 'defined',
                tag: 'A',
                title: 'Clear requirements',
                desc: 'You know what to build: follow the full process, with deliverables at every step.',
                steps: [
                    {
                        title: 'Discovery',
                        desc: 'Requirements exploration and workflow mapping',
                        lenses: ['PM'],
                        deliverables: [
                            'Interview notes',
                            'Current workflow map',
                            'Problem and goal definition',
                        ],
                    },
                    {
                        title: 'Solution Design',
                        desc: 'Scope, solution and architecture design',
                        lenses: ['PM', 'RD'],
                        deliverables: [
                            'Scope and priorities',
                            'Solution and architecture proposal',
                            'Milestones and risk list',
                        ],
                    },
                    {
                        title: 'Prototype',
                        desc: 'Validate key assumptions quickly',
                        lenses: ['RD'],
                        deliverables: ['Working prototype', 'Validation results and trade-off notes'],
                    },
                    {
                        title: 'Production',
                        desc: 'Full development and system integration',
                        lenses: ['RD'],
                        deliverables: ['A working system', 'Testing and quality checks'],
                    },
                    {
                        title: 'Deployment',
                        desc: 'Deployment, monitoring and acceptance',
                        lenses: ['RD', 'PM'],
                        deliverables: ['Production environment and monitoring', 'Acceptance checklist'],
                    },
                    {
                        title: 'Handover',
                        desc: 'Documentation, training and maintenance',
                        lenses: ['PM', 'RD'],
                        deliverables: [
                            'Operation and maintenance docs',
                            'Training',
                            'Maintenance and iteration plan',
                        ],
                    },
                ],
            }, {
                key: 'idea',
                tag: 'B',
                title: 'Only an idea',
                desc: 'You want to try it first: start from the smallest prototype, keep adding as you use it, and grow it into a full product.',
                steps: [
                    {
                        title: 'Clarify the idea',
                        desc: 'Turn the idea into hypotheses to validate',
                        lenses: ['PM'],
                        deliverables: ['Hypotheses and validation goals', 'Minimum viable scope'],
                    },
                    {
                        title: 'Minimum viable prototype',
                        desc: 'Build only the most critical piece, and make it usable first',
                        lenses: ['RD'],
                        deliverables: ['Working prototype'],
                    },
                    {
                        title: 'Try it and give feedback',
                        desc: 'Use it for real and decide what to add next',
                        lenses: ['PM', 'RD'],
                        deliverables: ['Feedback log', 'Feature priorities'],
                        loop: true,
                    },
                    {
                        title: 'Iterate on new features',
                        desc: 'Add one small piece at a time and keep shipping to validate',
                        lenses: ['RD'],
                        deliverables: ['A usable new version every round', 'Change log'],
                        loop: true,
                    },
                    {
                        title: 'Scale into a full product',
                        desc: 'Fill in permissions, audit, monitoring and integrations',
                        lenses: ['PM', 'RD'],
                        deliverables: ['Production environment and monitoring', 'Acceptance checklist'],
                    },
                    {
                        title: 'Handover & long-term operation',
                        desc: 'Documentation, training and continuous iteration',
                        lenses: ['PM', 'RD'],
                        deliverables: [
                            'Operation and maintenance docs',
                            'Training',
                            'Ongoing maintenance and iteration',
                        ],
                    },
                ],
            },
        ],
        trustTitle: 'Why a long-term partnership works',
        trust: [
            {
                label: 'Every delivery comes with docs and handover',
                desc: 'Architecture, operation and maintenance are all written down, so it is not knowledge only I have.',
            },
            {
                label: 'Decisions and trade-offs are recorded',
                desc: 'Case pages describe the alternatives considered and the trade-offs, so you can see how I make decisions.',
            },
            {
                label: 'Limits are stated honestly',
                desc: 'Results that were not measured say “not yet measured”, and simulated data is labeled as simulated.',
            },
            {
                label: 'Still here after launch',
                desc: 'Long-term projects keep growing and being maintained, and you can always reach the same person.',
            },
        ],
        startTitle: 'How to start',
        startSteps: [
            'Email me the problem or idea, and how you handle it today',
            'We clarify goals and scope together and decide between path A or B',
            'Confirm the schedule and begin',
        ],
    },
    cases: {
        problem: 'Problem',
        role: 'My role',
        outcome: 'Results & validation status',
        detailButton: 'View case study',
        allButton: 'View all cases',
        workTypes: {
            work: 'Client Project', poc: 'POC', side_project: 'Personal Project',
        },
    },
    capabilities: {
        experimentTag: 'EXPERIMENT',
        groups: [
            {
                title: 'AI Engineering',
                items: [
                    'AI-assisted Development (spec-driven development)',
                    'LLM API Integration (Structured Outputs)',
                    'LLM Evaluation (evaluation datasets and automated scoring)',
                ],
                experiments: ['RAG / Embedding', 'Function Calling'],
            },
            {
                title: 'Backend & Integration',
                items: [
                    'RESTful API',
                    'Authentication / RBAC',
                    'Third-party Login (Google / LINE / OTP)',
                    'Firebase / Firestore',
                    'PostgreSQL (Drizzle, transactions and concurrency control)',
                ],
            },
            {
                title: 'Frontend & Product',
                items: [
                    'Vue / Nuxt / TypeScript',
                    'Admin Dashboard',
                    'SaaS Architecture (Monorepo)',
                    'LINE LIFF',
                ],
            },
            {
                title: 'Deployment & Operations',
                items: ['Cloud Deployment', 'Automated Deployment Setup'],
            },
        ],
    },
    about: {
        lead: 'I’m Gk Wang. I combine a PM’s requirement analysis and an engineer’s solution planning in one person, and stay with businesses from problem definition through launch and beyond.',
        background: 'From design, marketing and copywriting to software development, I have worked across many roles in building products. I can understand requirements, plan workflows, design systems and communicate smoothly with different roles. I value traceable, hand-over-ready ways of working, and I want to be a partner you trust for the long run, not a one-off contractor.',
        avatarAlt: 'Portrait of Gk Wang',
        skillsHeading: 'Skills I use most recently',
    },
    contact: {
        heading: 'Have a Problem to Solve?',
        lead: 'Whether it is an AI application, workflow automation or system integration, and whether the requirements are clear or only an idea, let’s talk first and turn it into a working solution.',
        primaryButton: 'Discuss a Project',
        needsHeading: 'What we can talk about',
        needs: [
            'Requirements review and solution planning',
            'Prototype / PoC validation',
            'AI-assisted workflow / Workflow development',
            'Existing system integration',
            'Long-term partnership and operation',
        ],
        inquiryHeading: 'When you write, please tell me',
        inquiryFields: [
            'Company / industry',
            'The problem you are facing',
            'Systems currently in use',
            'The process you want to improve',
            'Expected timeline',
        ],
        replyNote: 'Usually replies within 24 hours (Taiwan time, UTC+8)',
        mailSubject: 'Project inquiry',
    },
    ui: {
        imagesHeading: 'Images',
        desktopAlt: '{alt} desktop view',
        mobileAlt: '{alt} mobile view',
        noteValue: 'Value',
        gallery: {
            defaultTitle: 'Project',
            screenshot: '{title} screenshot',
            screenshotN: '{title} screenshot {index}',
            zoom: 'Enlarge: {alt}',
            previewLabel: '{title} screenshot preview',
            close: 'Close preview',
            prev: 'Previous',
            next: 'Next',
        },
    },
    works: {
        eyebrow: 'Cases',
        title: 'Selected Case Studies',
        lead: 'Real problems I have helped businesses solve: from system integration and workflow automation to custom software, including client projects and side projects.',
        filters: {
            work: 'Client Projects', poc: 'POC', side_project: 'Side Projects',
        },
        columns: {
            year: 'Year', title: 'Title', builtWith: 'Built with', link: 'Link',
        },
        websiteAria: 'website',
        detail: {
            back: 'All Cases',
            projectType: 'Project Type',
            period: 'Period',
            year: 'Year',
            industry: 'Industry',
            role: 'My Role',
            builtWith: 'Built with',
            website: 'Website',
            github: 'GitHub',
            related: 'Related Cases',
        },
    },
};
