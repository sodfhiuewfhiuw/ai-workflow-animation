export type ProjectStatus = 'APPROVED' | 'VERIFIED' | 'ARTIFACT VERIFIED' | 'CANDIDATE';

export interface Project {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  status: ProjectStatus;
  category: string;
  subtitle: string;
  summary: string;
  background: string[];
  questions?: string[];
  roleIntro: string;
  roleItems: string[];
  flow: string[];
  outputsTitle: string;
  outputs: string[];
  evidence: { value: string; label: string }[];
  applications: string[];
  applicationNote?: string;
  boundaryTitle: string;
  boundaries: string[];
  tags: string[];
  cover: string;
  featured: boolean;
  date: string;
}

export const projects: Project[] = [
  {
    slug: 'short-video-script-engine', number: '01', title: 'Kevin 短影音腳本引擎', shortTitle: '短影音腳本引擎',
    status: 'ARTIFACT VERIFIED', category: 'SELECTED PROJECT', subtitle: 'Knowledge Encoding / Agent Workflow / Content Operations', date: '2026.05', featured: true, cover: 'projects/short-video-engine.webp',
    summary: '將短影音操盤者原本存在於經驗中的人設判斷、語氣、內容結構與拍攝方式，整理成 Agent 可以重複執行的腳本生成流程。',
    background: [
      '一般 LLM 能快速產生文案，但直接生成的內容經常偏向企劃書、廣告文案或制式網路文章，缺少台灣真人說話時的自然語氣，也沒有考慮實際拍攝所需要的節奏、動作與秒數。',
      '真正需要被系統化的並不是「寫一段文案」，而是操盤者如何理解人物、判斷內容方向，並把概念轉換成現場可以直接拍攝的腳本。'
    ],
    roleIntro: '負責將既有操盤經驗轉換成可執行的 AI 工作流程，包括：',
    roleItems: ['操盤知識整理與規則化','IP／人物 Profile 架構','腳本生成流程設計','台灣口語與真人語感規則','拍攝版輸出格式','Agent Skill 建置','輸出品質檢查與 QA','可移植的備份與知識結構'],
    flow: ['基本資料','人設建模','情境與現場模擬','真人語句轉換','秒數與節奏配置','拍攝版腳本','輸出 QA'],
    outputsTitle: '完成成果',
    outputs: ['1 套主要 Agent Skill','多組 IP Profiles','客戶與系列腳本 References','台灣口語與真人腳本規則','拍攝版格式規範','競品研究資料','營運 SOP','輸出前 QA Checklist','完整可移植備份'],
    evidence: [{ value: '1 套', label: '主要 Agent Skill' },{ value: '多組', label: 'IP Profiles' },{ value: '完整', label: '可移植備份' }],
    applications: ['短影音公司','品牌內容團隊','多 IP／多帳號內容製作','創作者團隊','企業內部文案與內容 SOP','將資深人員經驗轉換成 AI 可使用的知識系統'],
    applicationNote: '這套方法的核心並不限定於短影音，也能延伸至客服話術、銷售腳本、顧問判斷、教育內容或其他高度依賴個人經驗的工作。',
    boundaryTitle: '驗證範圍',
    boundaries: ['系統保存的是操盤者提供的知識與本人完成的流程整合。','不將合作方原有的專業知識宣稱為個人原創。','不以沒有可靠來源的轉換率或營收數據包裝成果。'],
    tags: ['Knowledge Encoding','Agent Workflow','Content Operations','QA']
  },
  {
    slug: 'short-video-audit-system', number: '02', title: 'IE 短影音成交健檢系統', shortTitle: '短影音成交健檢',
    status: 'ARTIFACT VERIFIED', category: 'SELECTED PROJECT', subtitle: 'Content Audit / Evidence Workflow / Report Automation', date: '2026.05', featured: true, cover: 'projects/short-video-audit.webp',
    summary: '將短影音帳號從單純觀看流量，拆解成「觀看、理解、信任、互動、名單承接」五個階段，建立可重複執行的內容診斷流程。',
    background: ['許多品牌持續產出短影音，也累積一定觀看數，但只有觀看數並不足以判斷內容是否真正把使用者帶進下一步。','因此需要一套不只看流量，而是能找出「成交流程卡在哪裡」的診斷方式。'],
    questions: ['使用者有沒有停下來看？','是否理解品牌在提供什麼？','是否建立信任？','是否產生互動？','最後是否進入 LINE、表單、私訊或其他承接入口？'],
    roleIntro: '負責建立：',
    roleItems: ['帳號與影片取證流程','公開資料驗證規則','固定影片抽樣方式','五層成交診斷模型','AI 分析流程','報告自動生成','PDF 品質檢查','Agent Skills 與操作流程'],
    flow: ['需求表單','帳號與來源確認','實際觀看 10 支影片','五層成交診斷','產生分析報告','設計轉換承接建議','PDF QA'],
    outputsTitle: '完成成果',
    outputs: ['實際分析 10 支影片','5 頁 A4 診斷報告','3 組專用 Agent Skill','固定報告架構','分析規則','禁止推測項目','QA Checklist','Agent Setup'],
    evidence: [{ value: '10 支', label: '實際觀看影片' },{ value: '5 頁', label: 'A4 診斷報告' },{ value: '3 組', label: '專用 Agent Skill' }],
    applications: ['品牌短影音健檢','社群內容顧問','行銷代理商','客戶提案前診斷','內容策略檢討','顧問型服務的前端需求分析'],
    applicationNote: '也可以進一步延伸成「帳號資料蒐集 → AI 初步分析 → 顧問複核 → 自動產生報告」的標準化顧問流程。',
    boundaryTitle: '驗證範圍',
    boundaries: ['所有判斷皆要求回到可實際瀏覽的帳號、影片與公開資料。','不讓模型自行推測不存在的數據。','不自行補寫營收、後台數據或無法取得的轉換率。'],
    tags: ['Content Audit','Evidence Workflow','Report Automation','PDF QA']
  },
  {
    slug: 'outreach-email-system', number: '03', title: 'IE 陌生開發名單與 Email 推送系統', shortTitle: '陌開與 Email 系統',
    status: 'ARTIFACT VERIFIED', category: 'SELECTED PROJECT', subtitle: 'Lead Operations / Email Automation / Human Approval', date: '2026.05', featured: true, cover: 'projects/outreach-system.webp',
    summary: '將陌生開發從「找資料、整理名單、找 Email、寫信、寄信」拆解成具有驗證、去重、分級與人工授權的完整工作流程。',
    background: ['陌生開發若大量依靠人工操作，很容易重複搜尋與寄信、找到錯誤聯絡方式，或在系統中斷後再次寄送。','因此真正需要的不是一個「自動寄信 Agent」，而是一套具有安全控制與狀態記錄的 Lead Operations 流程。'],
    questions: ['重複搜尋相同客戶','重複寄信','找到錯誤 Email','猜測不存在的聯絡方式','名單品質沒有分級','Email 模板殘留變數','系統中斷後再次寄送','無法確認郵件是否真的寄出'],
    roleIntro: '負責設計：',
    roleItems: ['Lead 資料 Schema','公開來源搜尋規則','歷史名單去重','公司與網址驗證','Email 驗證','A／B／C／Skip Lead 分級','Email Template','Placeholder QA','人工寄送確認','Gmail Sent 結果回讀','避免重複寄件機制'],
    flow: ['舊名單去重','搜尋公開 Lead','公司與網址驗證','Email 查證','Lead 分級','產生寄件內容','人工確認','Gmail 發送','Sent Mail 驗證'],
    outputsTitle: '完成成果',
    outputs: ['Lead 搜尋規則','公開來源驗證方法','名單去重流程','A／B／C Lead 分級','未寄送原因記錄','共用 Email Template','Placeholder QA','人工發送控制','Gmail Sent 查證','重寄防護規則'],
    evidence: [{ value: 'A/B/C', label: 'Lead 分級' },{ value: '人工', label: '發送確認' },{ value: 'Sent', label: '寄件結果查證' }],
    applications: ['B2B 業務開發','顧問服務陌生開發','合作夥伴尋找','招商','企業採購開發','Agency 客戶開發','需要大量資料蒐集但不能直接全自動寄信的場景'],
    applicationNote: '系統也能進一步串接 CRM 或 Google Sheets，形成完整的 Lead Pipeline。',
    boundaryTitle: '驗證與安全原則',
    boundaries: ['沒有公開 Email 時不自行猜測地址。','未經人工明確授權不執行寄送。','寄送結果必須回到 Gmail Sent 等實際來源確認。','不將「模型產生 Email」視為「Email 已寄出」。'],
    tags: ['Lead Operations','Email Automation','Human Approval','Gmail']
  },
  {
    slug: 'line-quiz-learning-system', number: '04', title: 'LINE 課堂測驗與個人盲點分析系統', shortTitle: 'LINE 測驗系統',
    status: 'APPROVED', category: 'SELECTED PROJECT', subtitle: 'Learning Operations / LINE API / Personalized Feedback', date: '2026.08', featured: true, cover: 'projects/line-quiz-learning-analysis.webp',
    summary: '將 LINE 作為學生作答入口，在完成測驗後即時計分、辨識錯誤概念，並產生個人化學習盲點與回饋。',
    background: ['傳統課後測驗通常只留下「幾分」，但對教師與學生真正有價值的資訊是：到底是哪一個概念沒有理解？','如果教師需要逐一整理每名學生的答案、錯題與回饋，在人數增加後會產生大量行政工作。','因此這套系統將作答、計分、概念標記、AI 分析與教師管理整合成一條學習流程。'],
    roleIntro: '負責：',
    roleItems: ['定義系統 MVP 範圍','學習流程設計','題庫結構','學習目標定義','錯誤概念標籤','Agent 實作規劃','LINE Webhook 整合','SQLite 狀態管理','個人化分析流程','教師 Dashboard','系統測試與驗收'],
    flow: ['LINE Webhook','15 題測驗','即時計分','錯誤概念標記','個人盲點分析','個人回饋','教師後台'],
    outputsTitle: '完成成果',
    outputs: ['15 題正式題庫','11 個學習目標','45 個錯誤概念標籤','LINE Webhook 簽章驗證','非同步分析 Worker','SQLite Outbox','重送與冪等控制','教師 Dashboard','CSV 匯出','題庫管理功能'],
    evidence: [{ value: '7 名', label: '完成使用者' },{ value: '8 次', label: '完整作答' },{ value: '14 筆', label: 'SENT Outbox 紀錄' }],
    applications: ['補習班','證照培訓','企業教育訓練','員工新人訓練','課後複習','教學成效追蹤','個人化學習建議'],
    applicationNote: '核心價值是將「只有分數的測驗」進一步轉換成「可以知道學生為什麼答錯」的學習資料。實際驗證數據為 2026-08-11 系統快照。',
    boundaryTitle: '資料與安全邊界',
    boundaries: ['公開頁面不揭露原始 LINE ID。','教師後台不直接對公開網路開放。','使用者數據為特定驗證日期的快照，不將短期測試數據描述為長期活躍人數。'],
    tags: ['Learning Operations','LINE API','SQLite','Personalized Feedback']
  },
  {
    slug: 'line-ai-service-system', number: '05', title: 'LINE AI 客服需求蒐集與真人接手系統', shortTitle: 'LINE AI 客服',
    status: 'VERIFIED', category: 'SELECTED PROJECT', subtitle: 'Service Operations / RAG / Google Drive / Slack Handoff', date: '2026.08', featured: true, cover: 'projects/line-ai-customer-service.webp',
    summary: '將 LINE AI 從單純問答機器人，進一步設計成具有需求判斷、案件建立、資料保存與真人接手機制的服務流程。',
    background: ['AI 客服如果只有「聊天」功能，使用者需求仍可能散落在紀錄中，案件狀態無法追蹤，真人接手時也需要重新詢問。','因此系統的重點不是讓 AI 回答所有問題，而是建立 AI 與真人之間可交接的服務流程。'],
    questions: ['使用者需求散落在聊天紀錄','無法知道案件目前處理到哪裡','AI 不知道什麼時候應停止','真人接手時需要重新詢問一次','案件資訊沒有集中保存','系統可能重複建立案件或通知'],
    roleIntro: '負責設計：',
    roleItems: ['LINE 使用者入口','需求辨識規則','關鍵詞與條件判斷','RAG 回覆','案件資料結構','案件狀態管理','Google Drive 建檔','Slack 真人接手通知','Fail-closed 安全邏輯','API 結果驗證','Outbox 模式','後續追蹤 Worker'],
    flow: ['LINE 訊息','需求辨識','RAG 回覆','判斷是否建立案件','Google Drive 保存資訊','Slack 通知真人','後續狀態追蹤'],
    outputsTitle: '已驗證成果',
    outputs: ['API HTTP 200 回應','Google Drive 建檔成功','Slack 通知與結果驗證','外部 API Read-back','進階本機版本加入 RAG','Tracking Worker','Outbox Pattern','更完整的狀態與錯誤控制'],
    evidence: [{ value: 'HTTP 200', label: 'API 回應' },{ value: '成功', label: 'Google Drive 建檔' },{ value: 'Read-back', label: '外部結果驗證' }],
    applications: ['LINE 官方帳號客服','顧問需求蒐集','報修系統','售後服務','預約前需求整理','客戶案件建立','中小企業 AI 客服導入','AI 初步處理＋真人最終服務模式'],
    applicationNote: '真正降低的不是「客服人數」，而是真人接手前重複蒐集與整理資訊的成本。',
    boundaryTitle: '驗證與安全邊界',
    boundaries: ['正式外部整合與後續本機進階版本分開描述。','測試環境預設使用 Outbox，避免開發過程意外觸發真實通知。','Token、客戶資料與 Slack 私人內容不公開。'],
    tags: ['Service Operations','RAG','Google Drive','Slack Handoff']
  },
  {
    slug: 'slack-community-ai', number: '06', title: 'Hermes × Slack 多人共用 AI Agent', shortTitle: 'Slack 共用 AI Agent',
    status: 'VERIFIED', category: 'SELECTED PROJECT', subtitle: 'Shared Agent / Centralized Management / Slack Threads', date: '2026.07', featured: true, cover: 'projects/slack-community-ai.webp',
    summary: '把同一個 Hermes Agent 放進 Slack，讓多名成員從共同入口使用；管理者只需集中維護一套模型、權限、工具與 Gateway。',
    background: ['如果每位成員都要各自安裝 AI 工具、設定模型與保存憑證，維護成本會隨人數增加，使用紀錄也容易散落在不同裝置與帳號。','這個專案把同一個 Hermes Agent 接進團隊原本就在使用的 Slack。成員不需要各自建立一套 Agent，只要在頻道提出需求，就能共用相同的能力與工具；管理者則從同一個 Gateway 集中調整存取規則、模型與服務狀態。'],
    questions: ['每位成員各自安裝與設定工具','模型、權限與憑證分散管理','Agent 更新時需要逐一處理','不同任務的對話容易混在一起','管理者難以掌握實際使用狀態','團隊無法共用同一套 Agent 能力'],
    roleIntro: '負責將個人使用的 Agent 改造成可由團隊共用、集中維護的 Slack 入口，包括：',
    roleItems: ['開放 Workspace 成員使用同一個 Agent','建立 Slack Socket Mode 與 Hermes Gateway 連線','集中管理模型、工具與存取規則','設定 Channel／Group／Message Event','以 Thread 保留各任務的上下文','驗證多人在同一 Thread 共同追問','確認不同成員都由同一個 Bot 身份取得回覆','以 Gateway Log 與 Slack 雲端紀錄回讀使用結果'],
    flow: ['Slack 多名成員','共用頻道入口','同一個 Hermes Gateway','同一個 AI Agent','Thread 分流對話','管理者集中維護'],
    outputsTitle: '實際成果',
    outputs: ['1 個團隊共用 AI Agent 入口','4 名真人成員實際參與','Bot 加入 2 個 Slack 頻道','12 個含 Agent 參與的 Thread','67 則 Agent 回覆與 29 則真人訊息','支援多人在同一 Thread 共同使用','成員端不需要各自安裝 Hermes','模型、工具、權限與 Gateway 集中管理'],
    evidence: [{ value: '4 名', label: '同一 Agent 實際使用者' },{ value: '12 個', label: 'Agent 參與 Thread' },{ value: '67 則', label: 'Agent 雲端回覆' }],
    applications: ['小型團隊共用 AI 助理','公司內部統一 AI 入口','專案團隊共用 Agent 工具','教育社群與成員問答','客服或營運團隊協作','以 Slack Thread 管理不同 AI 任務','未來串接企業知識庫的共用入口'],
    applicationNote: '核心價值不是多做一個 Slack Bot，而是讓多人使用同一套 Agent 能力，同時把模型、工具、權限、更新與服務狀態集中到單一管理入口。',
    boundaryTitle: '雲端驗證與資料邊界',
    boundaries: ['Slack 雲端取樣期間為 2026-07-06 至 2026-07-08。','4 名真人都透過同一個 Bot／Agent 身份參與含 Agent 的 Thread。','公開案例不揭露姓名、Workspace ID、頻道名稱、私人訊息內容與 Token。','目前是小型團隊的實際使用驗證，不描述為大型企業部署。'],
    tags: ['Shared Agent','Centralized Management','Slack Threads','Hermes Gateway']
  },
  {
    slug: 'social-api-publishing', number: '07', title: '品牌社群 API 自動發布與品質控制系統', shortTitle: '社群 API 發布',
    status: 'VERIFIED', category: 'SELECTED PROJECT', subtitle: 'Content Operations / Meta API / Human Approval / Read-back', date: '2026.08', featured: true, cover: 'projects/social-api-publishing.webp',
    summary: '將社群內容從素材產生、尺寸檢查、文案整理、人工確認，到 Instagram／Threads API 發布與公開結果驗證串成完整流程。',
    background: ['AI 可以快速生成圖片與文案，但「素材產生完成」並不等於「社群貼文發布完成」。','實際發布仍可能發生比例、排序、文案、API 或重複發布問題，因此流程必須包含發布前品質檢查、人工確認，以及發布後的結果驗證。'],
    questions: ['圖片比例錯誤','輪播順序錯誤','文案版本錯誤','API 呼叫失敗','重複發布','系統顯示成功但公開頁面不存在'],
    roleIntro: '負責：',
    roleItems: ['內容流程設計','素材比例規範','文案整理','發布前 QA','人工確認節點','Meta API 整合','Instagram 輪播發布','Threads 發布','Manifest 紀錄','Post ID／Timestamp／Permalink 驗證','重複發布防護'],
    flow: ['內容研究','素材與文案產出','尺寸與內容 QA','人工確認','Meta API 發布','公開網址回讀驗證'],
    outputsTitle: '已驗證成果',
    outputs: ['2 組 Instagram 六張輪播素材','Meta API HTTP 200','Instagram 輪播 API 流程','Threads API 發布','公開 Permalink 驗證','Manifest','Publish Result','Read-back Verify'],
    evidence: [{ value: '2 × 6', label: 'Instagram 輪播素材' },{ value: 'HTTP 200', label: 'Meta API' },{ value: 'Permalink', label: '公開結果驗證' }],
    applications: ['品牌社群營運','多帳號內容管理','行銷代理商','內容團隊','AI 社群內容生產流程','排程發布系統','「研究 → 產出 → 審核 → 發布 → 紀錄」完整 Content Operations'],
    boundaryTitle: '安全原則',
    boundaries: ['未經人工確認不執行公開發布。','素材產生完成不視為發布成功。','所有發布結果都需要透過 API 或公開網址再次驗證。','私人 Token 與品牌公開資料分離管理。'],
    tags: ['Content Operations','Meta API','Human Approval','Read-back']
  },
  {
    slug: 'agent-kanban-orchestration', number: 'LAB', title: '多 Agent 任務編排與交付看板', shortTitle: 'Agent Kanban',
    status: 'CANDIDATE', category: 'SYSTEMS LAB', subtitle: 'Agent Orchestration / Kanban / Gemini / QA', date: '開發驗證中', featured: false, cover: 'projects/multi-agent-kanban.webp',
    summary: '以開源 Claw-Kanban 為基礎，整合 Gemini-first 執行、獨立 Review、任務狀態、返修流程與失敗紀錄。',
    background: ['在多 Agent 工作流程中，一個 Agent 回傳 Success 或 Process Exit 0，只能代表程式執行結束，並不能證明成果符合需求。','因此需要把需求、執行、Review、發現問題、返修、驗收與 Done 變成可以追蹤的工作狀態。'],
    roleIntro: '負責：',
    roleItems: ['PM／QA 流程設計','任務狀態規則','Gemini-first 模型路由','Bridge Script','Agent 執行與 Review 分離','驗收條件','失敗狀態保留','SQLite 狀態來源'],
    flow: ['需求','執行','Review','發現問題','返修','驗收','Done'],
    outputsTitle: '已完成',
    outputs: ['本機 Claw-Kanban 部署','SQLite 任務狀態','Gemini-first Bridge','Agent 執行紀錄','Review Log','不以 Exit 0 作為最終完成的驗收規則'],
    evidence: [{ value: 'Local', label: 'Claw-Kanban 部署' },{ value: 'SQLite', label: '任務狀態' },{ value: 'Candidate', label: '完整閉環待驗證' }],
    applications: ['AI 軟體開發流程','多 Agent 專案執行','自動化 QA','Research → Execution → Review','Agent 任務派工','長流程 AI 工作管理','人與 AI 混合型專案管理'],
    applicationNote: '目前仍屬於開發驗證中。尚需以完整匿名任務實際完成「實作 → 獨立 Review → 返修 → 再次驗收 → Done」，完整閉環後才列入正式成功案例。',
    boundaryTitle: '尚待完成',
    boundaries: ['完整匿名任務的實作與獨立 Review。','依 Review 結果返修並再次驗收。','完整走到 Done 後才列入正式成功案例。','Claw-Kanban 為開源工具，本人負責流程與整合。'],
    tags: ['Agent Orchestration','Kanban','Gemini','QA']
  }
];

export const featuredProjects = projects.filter((project) => project.featured);
export const labProjects = projects.filter((project) => !project.featured);
