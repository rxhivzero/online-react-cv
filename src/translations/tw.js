import image from 'image.png';

const tw = {
    download: '下載',
    cvData: {
        personalData: {
            name: '施凱中 Kai',
            title: 'Senior Full Stack Engineer',
            image: image,
            contacts: [
                { type: 'email', value: 'rxhivzero@gmail.com' },
                { type: 'phone', value: '0955506959' },
                { type: 'location', value: '台北市' },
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
                title: '個人簡介',
                content:
                    '資深全端工程師，具 12 年以上 Web 與 App 開發經驗。\n主力技術為 React、Node.js、C# .NET、PostgreSQL、AWS，也熟悉 Vue、React Native、Flutter。\n近期專注於 AI Agent 自動化架構、SEO/GEO 最佳化與大規模網站遷移。',
                icon: 'usertie',
            },
            {
                type: 'experiences-list',
                title: '工作經歷',
                description: '',
                icon: 'archive',
                items: [
                    {
                        title: 'Sr. Full Stack Engineer',
                        company: '維車資安 VicOne（趨勢科技子公司）',
                        companyWebSite: 'https://vicone.com/',
                        companyMeta: '',
                        datesBetween: '2025.12 - 至今',
                        descriptionTags: ['React', 'TypeScript', 'Node.js', 'C# .NET', 'PostgreSQL', 'AWS', 'Eleventy', 'MCP'],
                        description:
                            '負責趨勢科技子公司 [VicOne 官方網站](https://vicone.com/)與 [LAB R7 網站](https://lab-r7.vicone.com/)的全端開發與維運，主導舊站（ASP.NET／SQL Server）遷移至自建 CMS＋靜態網站的新架構，並參與[汽車與 Physical AI 雲端資安平台](https://vicone.com/)開發。\n自建多語系 CMS：以 React、Node.js／Express、PostgreSQL 開發，支援英、中、日三語系，管理文章、標籤、作者、合作夥伴、資源與 301 轉址，VicOne 與 LAB R7 兩站共用同一後台。\nClaude Skill 與 AI Agent 整合：為 CMS 建置 MCP Server（十餘個工具），並開發 /seo-skill、/geo-skill、/publish-article-skill 等 Claude Skill，讓 AI Agent 透過 MCP 直接操作後台。\nAI 自動發佈：貼上外部文章網址，AI Agent 自動抓取內容、整理標題摘要與主圖、對應標籤與作者並建立文章，再一鍵建置部署上線。\nAI 自動監控 SEO 與 GEO：文章存檔前自動做 SEO／GEO 檢查；AI 依網站內容產生 llms.txt 與 JSON-LD 結構化資料；site-audit 稽核工具自動掃描 sitemap 收錄、孤立頁面、失效連結與轉址鏈。\n靜態網站與自動發佈：以 Eleventy 產生約 1,200 頁的三語系網站，後台一鍵觸發 EventBridge → Lambda → EKS 建置工作，部署至 S3／Amplify。\n建置效能最佳化：完整建置從 18 秒縮短至 6 秒，Docker image 的 npm 層從 352MB 縮小到約 30MB。\nCI/CD：以 GitHub Actions 為新官網（CMS 與靜態網站）建立 CI/CD，自動化建置、Docker image 打包與部署，並整併 CI 工作減少排隊時間；ASP.NET（C#）舊官網也同樣導入 GitHub Actions 自動部署。\n網站遷移：規劃三階段遷移（內容 → 核心頁面 → 全站），以 Python 撰寫資料遷移腳本，將資料從 SQL Server 搬遷至 PostgreSQL，協調工程、行銷與在地化團隊。\n汽車資安平台 xNexus：參與 VicOne 車輛資安維運中心（VSOC）平台 [xNexus](https://vicone.com/products/xnexus/) 的前端開發，平台協助車廠監控聯網車隊的資安事件，進行異常偵測、調查與回應；以 React、TypeScript、Nx monorepo 開發，並負責多語系介面調整。\n其他：以 Go 開發內部 CLI 工具；開發 [Robotic Hacking Community 網站](https://robotichackingcommunity.com/)與 [Physical AI 漏洞資料庫](https://robotichackingcommunity.com/physical-ai-vulnerability-database.html)。\n技術：React、TypeScript、Eleventy、Node.js、C# ASP.NET、PostgreSQL、AWS（EKS、Lambda、EventBridge、S3、Amplify）、Terraform、Helm、Docker、GitHub Actions、MCP、Claude Code、Python、Go。',
                    },
                    {
                        title: '資深前端工程師',
                        company: '安璞資訊 Amber NetWork',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2021.02 - 2024.11',
                        descriptionTags: ['React', 'React Native', 'Vue', 'Flutter'],
                        description:
                            '以 React 開發 Web、React Native 開發 App。\n以 Flutter 開發跨平台應用（iOS、Android、Web）。\n以 Vue 開發行銷與品牌網站。\n主要產品為比特幣錢包與遊戲平台（Web 與 App）。',
                    },
                    {
                        title: '前端主管',
                        company: 'Teaches趣開課',
                        companyWebSite: 'https://teaches.cc/',
                        companyMeta: '',
                        datesBetween: '2020.03 - 2020.11',
                        descriptionTags: ['React', 'Vue'],
                        description:
                            '帶領 5~8 人前端團隊，開發線上教學平台的前台與管理後台，包含課程展示、開課募資與購課付款流程。\n負責 Code Review，並制定前端開發規範（程式風格、元件規範、Git 流程）。\n主導前端架構設計與技術決策，規劃 React 與 Vue 專案架構。',
                    },
                    {
                        title: '資深前端工程師',
                        company: 'Cofit群健科技',
                        companyWebSite: 'https://events.cofit.me/cofitme',
                        companyMeta: '',
                        datesBetween: '2018.03 - 2020.03',
                        descriptionTags: ['React', 'React Native'],
                        description:
                            '以 React Native 開發 App、React 開發 Web。\n開發健康紀錄、即時訊息、照片與影片社群、電商等功能。\n負責 App Store 與 Google Play 雙平台上架、CodePush 熱更新，以及微信支付、綠界金流的前端串接與錯誤處理。',
                    },
                    {
                        title: '資深前端工程師',
                        company: '邦南國際',
                        companyWebSite: '',
                        companyMeta: '',
                        datesBetween: '2017.02 - 2018.02',
                        descriptionTags: ['React', 'React Native', 'Node.js'],
                        description:
                            '以 React Native 開發 App、React 開發 Web，服務柬埔寨交易所。\n開發證券、期權與虛擬貨幣交易功能。\n實作股票技術分析圖表，以及 WebSocket 即時報價與下單。',
                    },
                    {
                        title: '軟體研發工程師',
                        company: 'Mitake三竹資訊',
                        companyWebSite: 'https://www.mitake.com.tw/',
                        companyMeta: '',
                        datesBetween: '2015.06 - 2017.02',
                        descriptionTags: ['React', 'Node.js'],
                        description:
                            '以 React 開發 Web、Node.js 開發後台系統，App 端以 WebView 嵌入。\n開發證券與期權交易、股票資料分析等功能。',
                    },
                    {
                        title: '軟體研發工程師',
                        company: 'QNAP威聯通科技',
                        companyWebSite: 'https://www.qnap.com',
                        companyMeta: '',
                        datesBetween: '2014.10 - 2015.05',
                        descriptionTags: ['Angular', 'Node.js'],
                        description:
                            '以 Angular 開發前端，Node.js、PHP 開發後端。\n開發 NAS 數位看板產品的前台與管理後台。',
                    },
                ],
            },
            {
                type: 'projects-list',
                title: '專案經歷',
                description: '已上線專案',
                icon: 'tasks',
                groups: [
                    {
                        sectionHeader: '維車資安 VicOne',
                        description: 'React、Node.js、C# .NET、PostgreSQL、AWS',
                        items: [
                            {
                                title: 'VicOne 官方網站',
                                projectUrl: 'https://vicone.com/',
                                description: '英／中／日三語系、約 1,200 頁；Eleventy、自建 CMS、MCP、SEO/GEO、AWS',
                            },
                            {
                                title: 'LAB R7 網站',
                                projectUrl: 'https://lab-r7.vicone.com/',
                                description: '與 VicOne 官網共用 CMS 與建置流程；Eleventy、Node.js',
                            },
                            {
                                title: 'xNexus 車聯網資安平台',
                                projectUrl: 'https://vicone.com/products/xnexus/',
                                description: '產品前端開發；React、TypeScript、Nx monorepo',
                            },
                            {
                                title: 'Robotic Hacking Community',
                                projectUrl: 'https://robotichackingcommunity.com/',
                                description: '社群網站',
                            },
                            {
                                title: 'Physical AI 漏洞資料庫',
                                projectUrl:
                                    'https://robotichackingcommunity.com/physical-ai-vulnerability-database.html',
                                description: '漏洞資料查詢與篩選頁',
                            },
                        ],
                    },
                    {
                        sectionHeader: '安璞資訊 Amber NetWork',
                        description: 'React、React Native、Vue、Flutter',
                        items: [
                            {
                                title: 'Ubit比特幣錢包',
                                projectUrl: 'https://ubitme.com/',
                                description: 'Flutter',
                            },
                            {
                                title: '遊戲平台WEB、APP',
                                description: 'React、React Native',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Teaches趣開課',
                        description: 'React、Vue',
                        items: [
                            {
                                title: 'Teaches趣開課線上教學平台',
                                projectUrl: 'https://teaches.cc/',
                                description: 'React',
                            },
                            {
                                title: 'Teaches趣開課管理後台',
                                projectUrl: 'https://teaches.cc/admin/login',
                                description: 'React',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Cofit群健科技',
                        description: 'React Native',
                        items: [
                            {
                                title: 'Cofit - 我的專屬營養師',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/cofit-%E6%88%91%E7%9A%84%E5%B0%88%E5%B1%AC%E7%87%9F%E9%A4%8A%E5%B8%AB/id1062498342',
                                description: 'React Native 開發，iOS／Android 雙平台上架',
                            },
                            {
                                title: 'CofitPro - 營養師專用版',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/cofitpro-%E7%87%9F%E9%A4%8A%E5%B8%AB%E5%B0%88%E7%94%A8%E7%89%88/id1081798576',
                                description: 'React Native 開發，iOS／Android 雙平台上架',
                            },
                            {
                                title: '我的健身工廠 My Fitness Factory',
                                projectUrl:
                                    'https://apps.apple.com/tw/app/%E6%88%91%E7%9A%84%E5%81%A5%E8%BA%AB%E5%B7%A5%E5%BB%A0-my-fitness-factory/id1452984430',
                                description: 'React Native 開發，iOS／Android 雙平台上架',
                            },
                            {
                                title: '社交電商App',
                                projectUrl:
                                    'https://apps.apple.com/cn/app/%E5%AE%89%E6%8D%B7%E8%8E%89%E5%A8%9C/id1479806602',
                                description: 'React Native 開發，iOS／Android 雙平台上架',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'Mitake三竹資訊',
                        description: 'React、Node.js',
                        items: [
                            {
                                title: '玉山證券智慧下單',
                                projectUrl:
                                    'https://www.esunsec.com.tw/event/smart-intro/index.html',
                                description: 'React',
                            },
                            {
                                title: '永豐證券行動下單',
                                projectUrl: 'https://www.sinotrade.com.tw/ec/20161006/index.html',
                                description: 'React',
                            },
                        ],
                    },
                    {
                        sectionHeader: 'QNAP威聯通科技',
                        description: 'Angular、Node.js',
                        items: [
                            {
                                title: 'QNAP解決方案產品',
                                projectUrl: 'https://www.qnap.com/zh-tw/solution/',
                            },
                        ],
                    },
                ],
            },
            {
                type: 'common-list',
                title: '學歷',
                icon: 'graduation',
                items: [
                    {
                        title: '國立高雄科技大學',
                        authority: '資訊管理系 碩士',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2012 - 2014',
                    },
                    {
                        title: '國立高雄科技大學',
                        authority: '資訊管理系 學士',
                        // authorityWebSite: 'https://sample.edu',
                        rightSide: '2008 - 2012',
                    },
                ],
            },
            {
                type: 'tag-list',
                title: '主要技能',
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
                title: '個人榮譽',
                icon: 'comments',
                items: [
                    {
                        authority: '2010 第 15 屆大專院校資訊服務創新競賽：公共服務應用創新組',
                        authorityMeta: '第一名',
                    },
                    {
                        authority: '2010 第 15 屆大專院校資訊服務創新競賽：資訊應用組',
                        authorityMeta: '第三名',
                    },
                    {
                        authority: 'App Star 高手爭霸戰',
                        authorityMeta: '電視決選',
                        authorityWebSite: 'https://www.youtube.com/watch?v=MsLMZ4-cP_Q',
                    },
                    {
                        authority: '《數位時代》2011 年 1 月號',
                        authorityMeta: '作品獲報導',
                    },
                    {
                        authority: '華視、鳳凰衛視、中天、東森等電視新聞採訪',
                        authorityMeta: '作品獲報導',
                    },
                    {
                        authority: '2011 微軟潛能創意盃 Imagine Cup：Windows Phone 7 設計組',
                        authorityMeta: '入圍全球複賽',
                    },
                    {
                        authority: '2011 微軟潛能創意盃 Imagine Cup：軟體設計組',
                        authorityMeta: '入圍台灣區決賽',
                    },
                    {
                        authority: '2014企業架構與資訊科技國際研討會',
                        authorityMeta: '發表論文：使用 SBC 軟體架構整合 MVC 模式之研究',
                    },
                ],
            },
            {
                type: 'common-list',
                title: '語言能力',
                icon: 'language',
                items: [
                    {
                        authority: '中文',
                        authorityMeta: '母語',
                    },
                    {
                        authority: '英文',
                        authorityMeta: '中等',
                    },
                ],
            },
        ],
    },
};

export default tw;
