export type ProjectStatus = 'APPROVED' | 'VERIFIED' | 'ARTIFACT VERIFIED' | 'CANDIDATE';

export interface Project {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  status: ProjectStatus;
  category: string;
  summary: string;
  problem: string;
  role: string;
  flow: string[];
  outputs: string[];
  evidence: { value: string; label: string }[];
  boundaries: string[];
  tags: string[];
  cover: string;
  featured: boolean;
  date: string;
}

export const projects: Project[] = [
  {
    slug: 'short-video-script-engine', number: '01', title: 'Kevin 短影音腳本引擎', shortTitle: '短影音腳本引擎',
    status: 'ARTIFACT VERIFIED', category: 'SHORT-VIDEO OPERATIONS OS', date: '2026.05', featured: true, cover: 'script-engine.webp',
    summary: '把操盤者的判斷、人設、現場語感與拍攝格式，轉成 Agent 可以重複執行的腳本系統。',
    problem: '一般 LLM 容易直接產出官腔、硬廣告或企劃書式文案，到了拍攝現場卻不像台灣真人會講的話，也缺少可拍動作與節奏。',
    role: '我負責把公司操盤知識整理成流程、規則、客戶 profiles、品質檢查與可移植 Skill；Kevin 提供操盤邏輯與指定格式。',
    flow: ['基本資料', '人設建模', '現場模擬', '真人句', '秒數腳本', '拍攝版', '輸出 QA'],
    outputs: ['主 SKILL.md 與可移植備份包', '客戶／IP profiles 與系列腳本 references', '台灣口語、人話腳本與拍攝版格式規則', '競品研究、營運 SOP 與輸出前檢查表'],
    evidence: [{ value: '1', label: '主 Skill' }, { value: '多組', label: 'IP Profiles' }, { value: 'ZIP', label: '完整備份' }],
    boundaries: ['Kevin 的操盤知識不冒充為個人原創。', '系統 Artifact 已保存；未用沒有來源的轉換率包裝成效。', '公司影片只是語境與輸入樣本，不是我的影片作品。'],
    tags: ['Hermes Skill', 'Knowledge Encoding', 'Script SOP', 'QA']
  },
  {
    slug: 'short-video-audit-system', number: '02', title: 'IE 短影音成交健檢系統', shortTitle: '短影音成交健檢',
    status: 'ARTIFACT VERIFIED', category: 'SHORT-VIDEO OPERATIONS OS', date: '2026.05', featured: true, cover: 'audit-system.webp',
    summary: '把影片流量拆成觀看、理解、信任、互動與名單五層，交付可執行的成交診斷。',
    problem: '品牌有影片、有流量，卻不知道哪些內容有效、卡在哪一層，以及流量是否有被 LINE、表單或私訊承接。',
    role: '我建立固定取證、分析、報告生成與 QA 工作流，要求所有判斷回到真實帳號、可播放影片與公開數據。',
    flow: ['表單輸入', '帳號查證', '10 支影片', '五層診斷', '5 頁報告', 'QR 承接', 'PDF QA'],
    outputs: ['ie-short-video-audit Skill', 'ie-open-design-report Skill', 'ie-outreach-dual-control Skill', '報告結構、禁止用語、QA checklist 與 Agent setup'],
    evidence: [{ value: '10', label: '實看片數' }, { value: '5頁', label: 'A4 報告' }, { value: '3', label: 'Skill 模組' }],
    boundaries: ['只使用公開可驗證的帳號與影片資料。', '不補寫營收、轉換率或看不到的平台後台數字。', 'KK／TikTok 案例有觀察與報告紀錄；網站不公開個資。'],
    tags: ['Audit', 'Evidence', 'Open Design', 'PDF QA']
  },
  {
    slug: 'outreach-email-system', number: '03', title: 'IE 獅陌開名單與 Email 推送系統', shortTitle: '陌開與 Email 系統',
    status: 'ARTIFACT VERIFIED', category: 'SHORT-VIDEO OPERATIONS OS', date: '2026.05', featured: true, cover: 'outreach-system.webp',
    summary: '把公開名單搜尋、去重、Email 驗證、分級、人工授權、寄送與 Sent 查證串成安全流程。',
    problem: '陌生開發容易重複找名單、猜信箱、寄錯對象、殘留模板變數，或在寄送中斷後重複寄信。',
    role: '我定義名單 schema、公開來源規則、A／B／C／skip 分級、placeholder QA、人工寄送 Gate 與 Gmail read-back。',
    flow: ['舊名單去重', '公開 Lead', 'URL 驗證', 'Email 查證', '分級', '人工 Gate', 'Sent 回讀'],
    outputs: ['公開 Lead 搜尋與來源驗證規則', '名單去重、分級與未寄原因欄位', '共同模板與 placeholder QA', 'Gmail 寄件備份查證與避免重寄規則'],
    evidence: [{ value: 'A/B/C', label: 'Lead 分級' }, { value: 'HUMAN', label: '寄送 Gate' }, { value: 'READ-BACK', label: 'Sent 查證' }],
    boundaries: ['沒有公開 Email 就不猜，也不自行改成私訊。', '沒有明確授權不寄送。', '檢查時沒有啟用 cron；不宣稱持續自動寄信或帶來營收。'],
    tags: ['Lead Ops', 'Gmail', 'Human Gate', 'Fail-safe']
  },
  {
    slug: 'line-quiz-learning-system', number: '04', title: 'LINE 課堂測驗與個人盲點分析系統', shortTitle: 'LINE 測驗系統',
    status: 'APPROVED', category: 'LEARNING OPERATIONS', date: '2026.08', featured: true, cover: 'line-quiz.webp',
    summary: '學生在 LINE 完成測驗後，系統即時計分、標記錯誤概念，產生每個人的盲點與回饋。',
    problem: '課後測驗若只得到分數，教師看不到每位學生卡在哪個概念，也難以把結果快速回饋給學生。',
    role: '我鎖定系統範圍、定義題庫與錯誤概念、安排 Agent 實作，並以正式 Webhook、SQLite、測試與 read-back 驗收。',
    flow: ['LINE Webhook', '15 題作答', '即時計分', '錯誤概念', '盲點分析', '個人回饋', '教師後台'],
    outputs: ['15 題題庫、11 個學習目標、45 個錯誤概念標籤', 'LINE Webhook 簽章驗證與正式 Verify', '非同步分析 Worker、SQLite Outbox、重送與冪等控制', '教師 Dashboard、CSV 匯出與題庫管理'],
    evidence: [{ value: '7', label: '完成使用者' }, { value: '8', label: '完成作答' }, { value: '14', label: 'SENT Outbox' }],
    boundaries: ['公開頁面不暴露原始 LINE ID。', '教師後台只綁 loopback，公開 Host 封鎖。', '數據是 2026-08-11 的匿名快照，不把它寫成長期活躍人數。'],
    tags: ['LINE API', 'Webhook', 'SQLite', 'Personalized Feedback']
  },
  {
    slug: 'line-ai-service-system', number: '05', title: 'LINE AI 客服需求蒐集與真人接手系統', shortTitle: 'LINE AI 客服',
    status: 'VERIFIED', category: 'SERVICE OPERATIONS', date: '2026.08', featured: true, cover: 'line-service.webp',
    summary: '先辨識需求、建立案件與保存證據，再通知真人接手；外部副作用都有明確邊界。',
    problem: '客服機器人若只會聊天，需求容易散落、無法追蹤，也可能在不確定時錯誤通知或重複建立案件。',
    role: '我定義關鍵詞 Gate、案件狀態、Drive 證據、Slack 真人接手與 fail-closed 規則，並驗證外部 API read-back。',
    flow: ['LINE 訊息', '需求 Gate', 'RAG 回覆', '建立案件', 'Drive 證據', 'Slack 接手', '狀態追蹤'],
    outputs: ['需求蒐集與案件狀態來源', 'Google Drive 建檔與 Slack 真人通知', 'History API／Drive API read-back', '進階版本的 RAG、追蹤 Worker 與 Outbox 模式'],
    evidence: [{ value: '200', label: 'API 回應' }, { value: 'CREATED', label: 'Drive 證據' }, { value: 'SENT', label: 'Slack 回讀' }],
    boundaries: ['早期外部整合閉環與後續本機進階版分開描述。', '目前測試預設使用 Outbox，不拿 Mock 冒充真通知。', 'Token、客戶資料與 Slack 私人內容不公開。'],
    tags: ['LINE', 'RAG', 'Drive API', 'Slack Handoff']
  },
  {
    slug: 'slack-community-ai', number: '06', title: 'Hermes × Slack 社群 AI 助理', shortTitle: 'Slack 社群 AI',
    status: 'VERIFIED', category: 'COMMUNITY OPERATIONS', date: '2026.07', featured: true, cover: 'slack-ai.webp',
    summary: '讓社群成員在 Slack Thread 共同使用 Hermes，而不是只有管理者自己的 UID 能操作。',
    problem: '單一 UID 白名單讓其他社群成員無法使用 AI；頻道、群組與訊息事件權限也需要完整配置。',
    role: '我要求改為社群開放設定、補齊事件權限，並用不同成員帳號驗證 Slack → Hermes → 回覆的多輪鏈路。',
    flow: ['成員提問', 'Slack Socket', 'Hermes Gateway', '模型處理', '回送 Slack', 'Thread 追問'],
    outputs: ['Slack Socket Mode 與 Hermes Gateway 串接', '社群全員可使用的允許規則', '頻道／群組／訊息事件權限設定', '看不到完整群組歷史時，明確說明限制而不捏造統計'],
    evidence: [{ value: '2+', label: '外部使用者' }, { value: 'MULTI', label: '多輪對話' }, { value: 'LOG', label: 'Gateway 證據' }],
    boundaries: ['公開時匿名化姓名、頭像、Workspace ID 與頻道名稱。', '現有外部使用以一般問答為主，不包裝成大型企業導入。', 'Token 與私人對話永不公開。'],
    tags: ['Slack', 'Socket Mode', 'Gateway', 'Community AI']
  },
  {
    slug: 'social-api-publishing', number: '07', title: '品牌社群 API 自動發布與品質 Gate', shortTitle: '社群 API 發布',
    status: 'VERIFIED', category: 'CONTENT OPERATIONS', date: '2026.08', featured: true, cover: 'social-api.webp',
    summary: '從素材比例、文案、人工作業 Gate 到 Meta API 發布與公開 permalink 回讀的完整閉環。',
    problem: '社群內容若只做到產圖與文案，仍可能在比例、排序、重複發布或 API 狀態上失敗。',
    role: '我規劃內容節奏、人工確認與停止條件，要求發布後以 post id、timestamp、permalink 和 read-back 驗證。',
    flow: ['內容研究', '素材產出', '尺寸 QA', 'Human Gate', 'Meta API', '公開回讀'],
    outputs: ['Instagram 六張輪播發布流程', 'Threads 發布與公開 permalink', '素材比例、文案與重複發布防護', 'Manifest、publish-result 與 read-back verify'],
    evidence: [{ value: '2×6', label: '輪播素材' }, { value: '200', label: 'HTTP' }, { value: 'URL', label: '公開回讀' }],
    boundaries: ['未經人工確認不對外發布。', '不把素材生成完成當成發布完成。', '公開品牌資料與私人憑證分離。'],
    tags: ['Meta API', 'Instagram', 'Threads', 'Read-back']
  },
  {
    slug: 'agent-kanban-orchestration', number: 'LAB', title: '多 Agent 任務編排與交付看板', shortTitle: 'Agent Kanban',
    status: 'CANDIDATE', category: 'SYSTEMS LAB', date: 'LAB', featured: false, cover: 'agent-kanban.webp',
    summary: '以開源 Claw-Kanban 為基礎，整合 Gemini-first 執行、獨立 review、狀態與失敗保留。',
    problem: 'Agent 執行成功碼不代表交付完成；需要把需求、執行、複審、返修與 Done 狀態做成可追蹤閉環。',
    role: '我負責 PM／QA 流程、橋接腳本、模型路由、驗收規則與失敗保留；不宣稱自行開發 Claw-Kanban。',
    flow: ['建立任務', 'Gemini 實作', '獨立 Review', '返修', '驗收', 'Done'],
    outputs: ['本機 Claw-Kanban 部署', 'SQLite 業務狀態來源', 'Gemini-first bridge 與執行／review 日誌', '不把 exit 0 當成果完成的驗收規則'],
    evidence: [{ value: 'LOCAL', label: '本機部署' }, { value: 'SQLITE', label: '狀態來源' }, { value: 'OPEN', label: '閉環待補' }],
    boundaries: ['目前是 Candidate，不列成正式成功落地。', '尚缺匿名任務完整走完實作、複審、返修與 Done。', '明確標註開源工具與本人整合貢獻。'],
    tags: ['Agent Orchestration', 'Kanban', 'Gemini', 'QA']
  }
];

export const featuredProjects = projects.filter((project) => project.featured);
export const labProjects = projects.filter((project) => !project.featured);
