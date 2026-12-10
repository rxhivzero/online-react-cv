import image from 'image.png';

const en = {
    download: 'Download',
    cvData: {
        personalData: {
            name: '施凱中 Kai',
            title: 'Senior Full Stack Engineer',
            image: image,
            contacts: [
                { type: 'email', value: 'rxhivzero@gmail.com' },
                { type: 'phone', value: '0955506959' },
                { type: 'location', value: 'Taipei, Taiwan' },
                { type: 'github', value: 'https://github.com/rxhivzero' },
                { type: 'download', value: 'https://reurl.cc/dXdY3V' },
                // { type: 'website', value: 'https://github.com/rxhivzero' },
                // { type: 'linkedin', value: 'linkedin.com/in/notexists' },
                // { type: 'twitter', value: 'twitter.com/404' },
            ],
        },
        sections: [
            {
                type: 'text',
                title: 'Summary',
                content:
                    'Senior full stack engineer with 12+ years of experience building web and mobile applications.\nCore stack: React, Node.js, C# .NET, PostgreSQL and AWS, with hands-on experience in Vue, React Native and Flutter.\nCurrently focused on AI agent automation, SEO/GEO optimization and large-scale website migration.',
                icon: 'usertie',
            },
            {
                type: 'experiences-list',
                title: 'Experience',
                description: '',
                icon: 'archive',
                items: [
                    {
                        title: 'Senior Full Stack Engineer',
                        company: 'VicOne (a Trend Micro subsidiary)',
                        companyWebSite: 'https://vicone.com/',
                        companyMeta: '',
                        datesBetween: '2025.12 - Present',
                        descriptionTags: ['React', 'TypeScript', 'Node.js', 'C# .NET', 'PostgreSQL', 'AWS', 'Eleventy', 'MCP'],
                        description:
                            'Full stack development and operation of the [VicOne corporate website](https://vicone.com/) and the [LAB R7 website](https://lab-r7.vicone.com/) for VicOne, a Trend Micro subsidiary. Led the migration from the legacy ASP.NET / SQL Server site to an in-house CMS and static site architecture, and contributed to the [automotive & Physical AI cloud security platform](https://vicone.com/).\nIn-house multilingual CMS: built with React, Node.js / Express and PostgreSQL; supports English, Chinese and Japanese and manages articles, tags, authors, partners, resources and 301 redirects, with one back office serving both VicOne and LAB R7.\nClaude Skills & AI agents: built an MCP server for the CMS (10+ tools) and Claude Skills such as /seo-skill, /geo-skill and /publish-article-skill, so AI agents can operate the back office through MCP.\nAI-assisted publishing: paste an external article URL and an AI agent scrapes the content, drafts the title, summary and hero image, maps tags and authors, and creates the article, then a one-click build deploys it.\nAutomated SEO & GEO monitoring: pre-save SEO/GEO checks on every article; AI generates llms.txt and JSON-LD structured data from site content; a site-audit tool scans sitemap coverage, orphan pages, broken links and redirect chains.\nStatic site & automated publishing: Eleventy generates a ~1,200-page trilingual site; a one-click build in the back office runs EventBridge → Lambda → an EKS build job and deploys to S3 / Amplify.\nBuild performance: cut full builds from 18s to 6s, shrank the Docker image npm layer from 352 MB to about 30 MB.\nCI/CD: built GitHub Actions CI/CD for the new website (CMS and static site) to automate builds, Docker image packaging and deployment, consolidating CI jobs to cut queue time; also brought GitHub Actions automated deployment to the legacy ASP.NET (C#) site.\nWebsite migration: planned a three-phase migration (content → core pages → full site) from SQL Server to PostgreSQL, writing the data migration scripts in Python and coordinating engineering, marketing and localization teams.\nxNexus automotive security platform: contributed to the frontend of [xNexus](https://vicone.com/products/xnexus/), VicOne\'s vehicle security operations center (VSOC) platform that helps automakers monitor security events across connected fleets and detect, investigate and respond to anomalies; built with React, TypeScript and an Nx monorepo, including multilingual UI work.\nAlso: developed internal CLI tools in Go; built the [Robotic Hacking Community website](https://robotichackingcommunity.com/) and its [Physical AI vulnerability database](https://robotichackingcommunity.com/physical-ai-vulnerability-database.html).\nTech: React, TypeScript, Eleventy, Node.js, C# ASP.NET, PostgreSQL, AWS (EKS, Lambda, EventBridge, S3, Amplify), Terraform, Helm, Docker, GitHub Actions, MCP, Claude Code, Python, Go.',
                    },
                    {
                        title: 'Senior Frontend Engineer',
                        company: 'Amber Network',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2021.02 - 2024.11',
                        descriptionTags: ['React', 'React Native', 'Vue', 'Flutter'],
                        description:
                            'Built web apps with React and mobile apps with React Native.\nDeveloped cross-platform apps (iOS, Android, Web) with Flutter.\nBuilt marketing and brand sites with Vue.\nShipped a Bitcoin wallet and a gaming platform (web and app).',
                    },
                    {
                        title: 'Frontend Lead',
                        company: 'Teaches',
                        companyWebSite: 'https://teaches.cc/',
                        companyMeta: '',
                        datesBetween: '2020.03 - 2020.11',
                        descriptionTags: ['React', 'Vue'],
                        description:
                            'Led a frontend team of 5-8 engineers building an online learning platform and its admin dashboard, including course listings, crowdfunding and checkout flows.\nOwned code review and set frontend development standards (code style, component conventions, Git workflow).\nDrove frontend architecture and technical decisions across React and Vue projects.',
                    },
                    {
                        title: 'Senior Frontend Engineer',
                        company: 'Cofit',
                        companyWebSite: 'https://events.cofit.me/cofitme',
                        companyMeta: '',
                        datesBetween: '2018.03 - 2020.03',
                        descriptionTags: ['React', 'React Native'],
                        description:
                            'Built mobile apps with React Native and web apps with React.\nDeveloped health tracking, real-time messaging, photo and video community, and e-commerce features.\nHandled App Store and Google Play releases, CodePush updates, and WeChat Pay / ECPay payment integration.',
                    },
                    {
                        title: 'Senior Frontend Engineer',
                        company: '邦南國際',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2017.02 - 2018.02',
                        descriptionTags: ['React', 'React Native', 'Node.js'],
                        description:
                            'Built mobile apps with React Native and web apps with React for a Cambodian exchange.\nDeveloped securities, options and cryptocurrency trading features.\nImplemented technical analysis charts and real-time quotes and trading over WebSocket.',
                    },
                    {
                        title: 'Software Engineer',
                        company: 'Mitake Information',
                        companyWebSite: 'https://www.mitake.com.tw/',
                        companyMeta: '',
                        datesBetween: '2015.06 - 2017.02',
                        descriptionTags: ['React', 'Node.js'],
                        description:
                            'Built web apps with React and backend systems with Node.js; mobile apps used WebView.\nDeveloped securities and options trading and stock data analysis features.',
                    },
                    {
                        title: 'Software Engineer',
                        company: 'QNAP Systems',
                        companyWebSite: 'https://www.qnap.com',
                        companyMeta: '',
                        datesBetween: '2014.10 - 2015.05',
                        descriptionTags: ['Angular', 'Node.js'],
                        description:
                            'Built the frontend with Angular and the backend with Node.js and PHP.\nDeveloped the front end and admin system of a NAS digital signage product.',
                    },
                ],
            },
            {
                type: 'projects-list',
                title: 'Projects',
                description: 'Live projects',
                icon: 'tasks',
                groups: [
                    {
                        sectionHeader: 'VicOne',
                        description: 'React, Node.js, C# .NET, PostgreSQL, AWS',
                        items: [
                            {
                                title: 'VicOne corporate website',
                                projectUrl: 'https://vicone.com/',
                                description: 'English / Chinese / Japanese, ~1,200 pages; Eleventy, in-house CMS, MCP, SEO/GEO, AWS',
                            },
                            {
                                title: 'LAB R7 website',
                                projectUrl: 'https://lab-r7.vicone.com/',
                                description: 'Shares the CMS and build pipeline with vicone.com; Eleventy, Node.js',
                            },
                            {
                                title: 'xNexus vehicle security platform',
                                projectUrl: 'https://vicone.com/products/xnexus/',
                                description: 'Product frontend; React, TypeScript, Nx monorepo',
                            },
                            {
                                title: 'Robotic Hacking Community',
                                projectUrl: 'https://robotichackingcommunity.com/',
                                description: 'Community website',
                            },
                            {
                                title: 'Physical AI Vulnerability Database',
                                projectUrl:
                                    'https://robotichackingcommunity.com/physical-ai-vulnerability-database.html',
                                description: 'Search and filter explorer for vulnerability records',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Amber Network',
                        description: 'React, React Native, Vue, Flutter',
                        items: [
                            {
                                title: 'Ubit Bitcoin wallet',
                                projectUrl: 'https://ubitme.com/',
                                description: 'Flutter',
                            },
                            {
                                title: 'Gaming platform (web and app)',
                                // projectUrl: 'https://www.maike2020.com/wap/',
                                description: 'React, React Native',
                            },
                            // {
                            //     title: '博貓遊戲APP',
                            //     projectUrl: 'https://bmnapp.com/',
                            //     description: 'React Native',
                            // },
                        ],
                    },
                    {
                        sectionHeader: 'Teaches',
                        description: 'React, Vue',
                        items: [
                            {
                                title: 'Teaches online learning platform',
                                projectUrl: 'https://teaches.cc/',
                                description: 'React',
                            },
                            {
                                title: 'Teaches admin dashboard',
                                projectUrl: 'https://teaches.cc/admin/login',
                                description: 'React',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Cofit',
                        description: 'React Native',
                        items: [
                            {
                                title: 'Cofit - My Personal Dietitian',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/cofit-%E6%88%91%E7%9A%84%E5%B0%88%E5%B1%AC%E7%87%9F%E9%A4%8A%E5%B8%AB/id1062498342',
                                description: 'React Native, released on iOS and Android',
                            },
                            {
                                title: 'CofitPro - For Dietitians',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/cofitpro-%E7%87%9F%E9%A4%8A%E5%B8%AB%E5%B0%88%E7%94%A8%E7%89%88/id1081798576',
                                description: 'React Native, released on iOS and Android',
                            },
                            {
                                title: 'My Fitness Factory',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/%E6%88%91%E7%9A%84%E5%81%A5%E8%BA%AB%E5%B7%A5%E5%BB%A0-my-fitness-factory/id1452984430',
                                description: 'React Native, released on iOS and Android',
                            },
                            {
                                title: 'Social commerce app',
                                projectUrl:
                                    'https://apps.apple.com/cn/app/%E5%AE%89%E6%8D%B7%E8%8E%89%E5%A8%9C/id1479806602',
                                description: 'React Native, released on iOS and Android',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Mitake Information',
                        description: 'React, Node.js',
                        items: [
                            {
                                title: 'E.SUN Securities smart order',
                                projectUrl:
                                    'https://www.esunsec.com.tw/event/smart-intro/index.html',
                                description: 'React (WebView)',
                            },
                            {
                                title: 'SinoPac Securities mobile trading',
                                projectUrl: 'https://www.sinotrade.com.tw/ec/20161006/index.html',
                                description: 'React (WebView)',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'QNAP Systems',
                        description: 'Angular, Node.js',
                        items: [
                            {
                                title: 'QNAP solutions',
                                projectUrl: 'https://www.qnap.com/en/solution/',
                            },
                        ],
                    },
                ],
            },
            {
                type: 'common-list',
                title: 'Education',
                icon: 'graduation',
                items: [
                    {
                        title: 'National Kaohsiung University of Science and Technology',
                        authority: 'M.S. in Information Management',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2012 - 2014',
                    },
                    {
                        title: 'National Kaohsiung University of Science and Technology',
                        authority: 'B.S. in Information Management',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2008 - 2012',
                    },
                ],
            },
            {
                type: 'tag-list',
                title: 'Skills',
                icon: 'rocket',
                items: [
                    'React',
                    'Node.js',
                    'C# .NET',
                    'PostgreSQL',
                    'AWS',
                    'TypeScript',
                    'JavaScript',
                    'Eleventy (11ty)',
                    'Terraform',
                    'Docker',
                    'MCP',
                    'AI Agent',
                    'SEO/GEO',
                    'Vue',
                    'React Native',
                    'Flutter',
                    'Python',
                    'Go',
                ],
            },
            {
                type: 'common-list',
                title: 'Awards & Media',
                icon: 'comments',
                items: [
                    {
                        authority:
                            '15th Innovative Information Service Competition for Colleges (2010), Public Service Innovation category',
                        authorityMeta: '1st place',
                    },
                    {
                        authority:
                            '15th Innovative Information Service Competition for Colleges (2010), Information Application category',
                        authorityMeta: '3rd place',
                    },
                    {
                        authority: 'App Star developer competition',
                        authorityMeta: 'Televised final',
                        authorityWebSite: 'https://www.youtube.com/watch?v=MsLMZ4-cP_Q',
                    },
                    {
                        authority: 'Business Next (數位時代) magazine, January 2011',
                        authorityMeta: 'Featured project',
                    },
                    {
                        authority: 'TV news coverage: CTS, Phoenix TV, CTi, EBC and others',
                        authorityMeta: 'Featured project',
                    },
                    {
                        authority: 'Microsoft Imagine Cup 2011, Windows Phone 7 Design',
                        authorityMeta: 'Global second round',
                    },
                    {
                        authority: 'Microsoft Imagine Cup 2011, Software Design',
                        authorityMeta: 'Taiwan finalist',
                    },
                    {
                        authority:
                            '2014 International Conference on Enterprise Architecture and Information Technology',
                        authorityMeta: 'Paper: Integrating the MVC Pattern with an SBC Software Architecture',
                    },
                ],
            },
            {
                type: 'common-list',
                title: 'Languages',
                icon: 'language',
                items: [
                    {
                        authority: 'Mandarin Chinese',
                        authorityMeta: 'Native',
                    },
                    {
                        authority: 'English',
                        authorityMeta: 'Intermediate',
                    },
                ],
            },
        ],
    },
};

export default en;
