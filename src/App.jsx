import { useEffect, useRef, useState } from 'react';
import './App.css';

const frameCount = 120;
const assetPath = (path) => `${import.meta.env.BASE_URL}${path}`;
const heroVideo = assetPath('assets/ai-planning-hero.mp4');
const introVideo = assetPath('assets/self-intro-33333-web.mp4');
const motionSceneVideo = assetPath('assets/ui-motion-2-5d.mp4');
const motionScenePoster = assetPath('assets/ui-motion-2-5d-poster.webp');
const layerAssetBase = assetPath('assets/ui-layers');
const caseImageBase = assetPath('assets/case-images');
const firstFrame = assetPath('assets/star-sequence/frame-001.webp');

const sceneLayers = [
  {
    id: 'left-orbit',
    label: 'Planning panel',
    src: `${layerAssetBase}/left-panel-02-futuristic-hud-on-glowing-panel.webp`,
    className: 'layer-left-orbit',
    depth: 0.42,
    drift: 'float-y',
  },
  {
    id: 'left-chart',
    label: 'Signal chart',
    src: `${layerAssetBase}/left-panel-04-futuristic-neon-ui-dashboard-widget.webp`,
    className: 'layer-left-chart',
    depth: 0.64,
    drift: 'float-x',
  },
  {
    id: 'left-list',
    label: 'Brief list',
    src: `${layerAssetBase}/left-panel-05-sleek-futuristic-ui-panel-on-green.webp`,
    className: 'layer-left-list',
    depth: 0.56,
    drift: 'float-y',
  },
  {
    id: 'center-map',
    label: 'World map canvas',
    src: `${layerAssetBase}/center-map-panel-02-cyan-dot-world-map-on-green.webp`,
    className: 'layer-center-map',
    depth: 0.22,
    drift: 'float-x',
  },
  {
    id: 'center-network',
    label: 'Route network',
    src: `${layerAssetBase}/center-map-panel-03-neon-network-connections-on-green-background.webp`,
    className: 'layer-center-network',
    depth: 0.72,
    drift: 'float-y',
  },
  {
    id: 'center-curve',
    label: 'Timeline curve',
    src: `${layerAssetBase}/center-curve-trimmed.webp`,
    className: 'layer-center-curve',
    depth: 0.48,
    drift: 'float-x',
  },
  {
    id: 'right-donut',
    label: 'Performance ring',
    src: `${layerAssetBase}/right-stats-panel-02-neon-donut-chart-with-glowing-legend.webp`,
    className: 'layer-right-donut',
    depth: 0.5,
    drift: 'float-y',
  },
  {
    id: 'right-bars',
    label: 'Delivery bars',
    src: `${layerAssetBase}/right-stats-panel-04-futuristic-glowing-bar-chart-design.webp`,
    className: 'layer-right-bars',
    depth: 0.68,
    drift: 'float-x',
  },
  {
    id: 'right-sliders',
    label: 'Control sliders',
    src: `${layerAssetBase}/right-stats-panel-05-neon-glow-ui-sliders-on-green.webp`,
    className: 'layer-right-sliders',
    depth: 0.58,
    drift: 'float-y',
  },
];

const featureCards = [
  {
    id: 'campaign',
    no: '01',
    title: '帳號健檢漏斗設計',
    kicker: 'Audit / 漏斗任務',
    image: `${caseImageBase}/account-audit-funnel-design.webp`,
    description: '把短影音帳號的真實影片、互動與成交路徑整理成可交付的 5 頁 A4 專業診斷報告。',
    details: [
      {
        label: '我解決了什麼問題',
        text: '原本帳號有影片、有互動，但團隊不容易判斷問題出在內容、信任建立、行動入口，還是後續承接。我把零散訊號整理成可以討論與調整的診斷架構。',
      },
      {
        label: '交付物',
        text: '5 頁 A4 帳號健檢報告，包含帳號摘要、影片觀察、畫面證據、成交結構診斷、方案建議與下一步調整方向。',
      },
      {
        label: '用途',
        text: '協助品牌或個人 IP 看懂短影音不是只有流量，而是從觀看、理解、信任、互動到名單入口，重新設計可以承接詢問與成交的商業漏斗。',
      },
      {
        label: '我的角色',
        text: '負責帳號資料整理、真實影片觀察、互動數據判讀、成交漏斗設計、Open Design 報告規劃與 PDF 交付 QA。',
      },
      {
        label: '使用成效',
        text: '把零散影片表現轉成可討論的商業診斷，讓客戶能看懂內容卡點、下一步入口與後續 LINE、表單或合作詢問該如何承接。',
      },
      {
        label: '產品特色',
        text: '固定 5 頁 A4：帳號摘要、影片觀察、畫面證據、成交結構診斷、方案與下一步；使用真實截圖與可見互動，不補寫沒有來源的數字。',
      },
    ],
  },
  {
    id: 'script',
    no: '02',
    title: '短影音腳本引擎',
    kicker: 'Script / 腳本任務',
    image: `${caseImageBase}/short-video-script-workbench.webp`,
    description: '把客戶人設、現場情境與真人口語拆成可拍、可改、可交付的短影音腳本流程。',
    details: [
      {
        label: '我解決了什麼問題',
        text: 'LLM 容易直接產出漂亮但不自然的文案，現場拍攝時反而不像真人會說的話。我把人設、情境、口語規則與拍攝格式拆開，讓 AI 先理解再產出。',
      },
      {
        label: '交付物',
        text: '短影音腳本 SOP、人設資料格式、四種腳本核心、台灣口語規則、拍攝版腳本格式與輸出前檢查邏輯。',
      },
      {
        label: '用途',
        text: '讓 AI 能夠口語化產出，不再直接寫成漂亮但生硬的文案，而是先理解人設、模擬現場、抓真人會講的話，再剪成可以拍攝的短影音腳本。',
      },
      {
        label: '我的角色',
        text: '負責設計腳本 SOP、人設資料、四種腳本核心、台灣口語規則、拍攝版格式，以及每次輸出前的品質檢查邏輯。',
      },
      {
        label: '使用成效',
        text: '預估縮短 40–60% 初稿整理時間，也降低 AI 感、企劃書感和官腔，讓團隊更快進入審稿、現場拍攝與版本修正。',
      },
      {
        label: '產品特色',
        text: '核心流程是「客戶資料 → 模擬現場 → 抓真人句 → 腳本骨架 → 拍攝版腳本 → 上片版」，每支影片只打一個核心。',
      },
    ],
  },
  {
    id: 'workflow',
    no: '03',
    title: '電郵行銷腳本',
    kicker: 'Email / 行銷任務',
    image: `${caseImageBase}/email-marketing-script-dashboard.webp`,
    description: '把名單條件、公開資料與服務切角整理成可寄送、可檢查、可追蹤的電郵行銷腳本。',
    details: [
      {
        label: '我解決了什麼問題',
        text: '陌生開發常卡在名單重複、Email 來源不明、模板殘留與寄送狀態混亂。我把寄信前的判斷、分級、替換與檢查整理成可執行規則。',
      },
      {
        label: '交付物',
        text: '名單欄位規劃、公開 Email 驗證規則、A/B/C/skip 分級、共同信件模板、placeholder QA，以及 MD、JSON、CSV、TXT 輸出格式。',
      },
      {
        label: '用途',
        text: '協助陌生開發不再只是群發信，而是先確認對象、公開 Email 與服務需求，再用指定模板產出可寄送的電郵腳本。',
      },
      {
        label: '我的角色',
        text: '負責規劃名單欄位、去重規則、公開 Email 驗證、A/B/C/skip 分級、共同信件模板、placeholder QA 與寄送授權邊界。',
      },
      {
        label: '使用成效',
        text: '降低重複名單、猜信箱、錯寄與模板殘留風險，讓每封信都有對應來源、寄送狀態、備份驗證與未寄原因。',
      },
      {
        label: '產品特色',
        text: '支援公開來源驗證、名單分級、共同模板替換、MD/JSON/CSV/TXT 輸出；授權後可逐封寄出並檢查 Gmail 寄件備份。',
      },
    ],
  },
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getFramePath(frame) {
  return assetPath(`assets/star-sequence/frame-${String(frame).padStart(3, '0')}.webp`);
}

function drawCover(context, image, canvas) {
  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;
  let width;
  let height;
  let x = 0;
  let y = 0;

  if (imageRatio > canvasRatio) {
    height = canvasHeight;
    width = canvasHeight * imageRatio;
    x = (canvasWidth - width) / 2;
  } else {
    width = canvasWidth;
    height = canvasWidth / imageRatio;
    y = (canvasHeight - height) / 2;
  }

  context.clearRect(0, 0, canvasWidth, canvasHeight);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(image, x, y, width, height);
}

function useMechanicalSequence(sectionRef, canvasRef, enabled) {
  const cacheRef = useRef(new Map());
  const targetFrameRef = useRef(1);
  const drawnFrameRef = useRef(0);
  const rafRef = useRef(0);
  const [ready, setReady] = useState(false);
  const [frameLabel, setFrameLabel] = useState('001');

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!enabled) return undefined;
    if (!canvas || !section) return undefined;

    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return undefined;

    let disposed = false;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      const current = cacheRef.current.get(drawnFrameRef.current);
      if (current?.status === 'decoded') {
        drawCover(context, current.image, canvas);
      }
    };

    const ensureFrame = (frame, priority = 'low') => {
      const safeFrame = clamp(frame, 1, frameCount);
      const existing = cacheRef.current.get(safeFrame);
      if (existing) return existing;

      const image = new Image();
      image.decoding = 'async';
      image.fetchPriority = priority;
      image.src = getFramePath(safeFrame);

      const entry = {
        image,
        status: 'loading',
        promise: Promise.resolve(),
      };

      entry.promise = (typeof image.decode === 'function'
        ? image.decode()
        : new Promise((resolve, reject) => {
            image.onload = resolve;
            image.onerror = reject;
          }))
        .then(() => {
          entry.status = 'decoded';
        })
        .catch(() => {
          entry.status = image.complete && image.naturalWidth ? 'decoded' : 'error';
        });

      cacheRef.current.set(safeFrame, entry);
      return entry;
    };

    const drawExactFrame = (frame, force = false) => {
      const entry = cacheRef.current.get(frame);
      if (!entry || entry.status !== 'decoded') return false;
      if (!force && drawnFrameRef.current === frame) return true;

      drawCover(context, entry.image, canvas);
      drawnFrameRef.current = frame;
      setReady(true);
      setFrameLabel(String(frame).padStart(3, '0'));
      return true;
    };

    const preloadAround = (frame) => {
      for (let offset = 1; offset <= 5; offset += 1) ensureFrame(frame + offset, 'low');
      for (let offset = 1; offset <= 1; offset += 1) ensureFrame(frame - offset, 'low');
    };

    const update = () => {
      rafRef.current = 0;
      resizeCanvas();

      const rect = section.getBoundingClientRect();
      const scrollLength = Math.max(1, rect.height - window.innerHeight);
      const progress = clamp(-rect.top / scrollLength, 0, 1);
      const frame = clamp(Math.round(progress * (frameCount - 1)) + 1, 1, frameCount);
      targetFrameRef.current = frame;

      const entry = ensureFrame(frame, 'high');
      if (!drawExactFrame(frame)) {
        entry.promise.then(() => {
          if (!disposed && targetFrameRef.current === frame) drawExactFrame(frame);
        });
      }

      preloadAround(frame);
    };

    const requestUpdate = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(update);
    };

    resizeCanvas();
    ensureFrame(1, 'high')?.promise.then(() => {
      if (!disposed) drawExactFrame(1, true);
    });
    preloadAround(1);
    update();

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      disposed = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [canvasRef, enabled, sectionRef]);

  return { ready, frameLabel };
}

function App() {
  const sequenceSectionRef = useRef(null);
  const canvasRef = useRef(null);
  const motionCaseRef = useRef(null);
  const motionVideoRef = useRef(null);
  const motionStartedRef = useRef(false);
  const [motionPrepared, setMotionPrepared] = useState(false);
  const [sequenceEnabled, setSequenceEnabled] = useState(false);
  const { ready } = useMechanicalSequence(sequenceSectionRef, canvasRef, sequenceEnabled);
  const [motionLive, setMotionLive] = useState(false);
  const [motionStarted, setMotionStarted] = useState(false);
  const [motionPlaying, setMotionPlaying] = useState(false);
  const [activePanel, setActivePanel] = useState('workflow');
  const [selectedFeature, setSelectedFeature] = useState(null);

  const showMotionUi = () => {
    if (!motionStartedRef.current) return;
    const video = motionVideoRef.current;
    setMotionLive(true);
    setMotionPlaying(false);
    if (video && !video.paused) video.pause();
  };

  useEffect(() => {
    const video = motionVideoRef.current;
    const section = motionCaseRef.current;
    if (!video) return undefined;

    video.pause();
    video.currentTime = 0;

    const observer = section && 'IntersectionObserver' in window
      ? new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting && !video.paused) video.pause();
          },
          { threshold: 0.15 },
        )
      : null;

    if (observer && section) observer.observe(section);

    return () => {
      observer?.disconnect();
      video.pause();
    };
  }, []);

  useEffect(() => {
    const motionSection = motionCaseRef.current;
    const sequenceSection = sequenceSectionRef.current;
    const observers = [];

    if ('IntersectionObserver' in window) {
      if (motionSection) {
        const motionObserver = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setMotionPrepared(true);
              motionObserver.disconnect();
            }
          },
          { rootMargin: '900px 0px', threshold: 0.01 },
        );
        motionObserver.observe(motionSection);
        observers.push(motionObserver);
      }

      if (sequenceSection) {
        const sequenceObserver = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setSequenceEnabled(true);
              sequenceObserver.disconnect();
            }
          },
          { rootMargin: '1200px 0px', threshold: 0.01 },
        );
        sequenceObserver.observe(sequenceSection);
        observers.push(sequenceObserver);
      }
    } else {
      const fallbackId = window.setTimeout(() => {
        setMotionPrepared(true);
        setSequenceEnabled(true);
      }, 0);
      return () => window.clearTimeout(fallbackId);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  useEffect(() => {
    if (!motionPrepared) return undefined;

    const sources = [...new Set([...sceneLayers.map((layer) => layer.src), ...featureCards.map((card) => card.image), motionScenePoster])];
    let cancelled = false;

    const preloadImages = () => {
      if (cancelled) return;
      sources.forEach((src) => {
        const image = new Image();
        image.decoding = 'async';
        image.loading = 'eager';
        image.src = src;
        image.decode?.().catch(() => {});
      });
    };

    const idleId = 'requestIdleCallback' in window
      ? window.requestIdleCallback(preloadImages, { timeout: 1200 })
      : window.setTimeout(preloadImages, 120);

    return () => {
      cancelled = true;
      if ('cancelIdleCallback' in window && typeof idleId === 'number') {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
    };
  }, [motionPrepared]);

  useEffect(() => {
    if (!selectedFeature) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedFeature(null);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedFeature]);

  const playMotionCase = () => {
    const video = motionVideoRef.current;
    if (!video) return;
    motionStartedRef.current = true;
    setMotionPrepared(true);
    setMotionStarted(true);
    setMotionLive(false);
    video.currentTime = 0;
    requestAnimationFrame(() => {
      video.play?.().catch(() => {
        motionStartedRef.current = false;
        setMotionStarted(false);
        setMotionPlaying(false);
      });
    });
  };

  const replayMotionCase = () => {
    setSelectedFeature(null);
    playMotionCase();
  };

  const openCasesFromNav = (event) => {
    event.preventDefault();
    motionCaseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    playMotionCase();
  };

  const handleScenePointerMove = (event) => {
    const section = motionCaseRef.current;
    if (!section || window.matchMedia('(max-width: 760px)').matches) return;

    const rect = section.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5).toFixed(4);
    const y = ((event.clientY - rect.top) / rect.height - 0.5).toFixed(4);
    section.style.setProperty('--scene-x', x);
    section.style.setProperty('--scene-y', y);
  };

  return (
    <main className="campaign-site">
      <header className="brand-nav" aria-label="Site navigation">
        <nav>
          <a href="#about">關於我</a>
          <a href="#cases">應用場景</a>
          <a href="#breakdown">流程拆解</a>
        </nav>
        <a href="#cases" className="nav-action" onClick={openCasesFromNav}>
          查看案例
        </a>
      </header>

      <section id="top" className="film-hero" aria-label="Opening film">
        <video className="hero-film" src={heroVideo} autoPlay muted loop playsInline preload="metadata" />
        <div className="film-shade" />
        <div className="film-copy">
          <h1>
            江祐誠
            <br />
            AI 工作流整合
          </h1>
          <p>把企劃、內容、名單與交付流程整理成可執行的 AI 工作流，協助團隊把想法真正落地。</p>
        </div>
        <div className="hero-bottom-strip" aria-hidden="true">
          <span>AI WORKFLOW</span>
          <span>BRAND PLANNING</span>
          <span>CASE FILM</span>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="section-heading">
          <h2>把 AI 接進企劃工作流，讓想法可以被整理、執行與交付。</h2>
        </div>
        <div className="about-grid">
          <article className="about-video-slot">
            <div className="intro-video-frame">
              <video
                src={introVideo}
                controls
                controlsList="nofullscreen nodownload noremoteplayback"
                disablePictureInPicture
                playsInline
                preload="metadata"
              />
            </div>
          </article>

          <article className="about-copy-card">
            <p>關於我</p>
            <h3>嗨，我是祐誠。</h3>
            <div className="about-body">
              <p>我擅長把混亂的想法、分散的資料和卡住的流程，整理成可以被執行的 AI 工作流。</p>
              <p>我的強項是拆解需求、設計規則，並把企劃、內容、名單、報告與交付流程串起來。</p>
              <p>適合協助 AI 工作流建置、實體活動企劃、內容流程整合，以及需要從混亂中整理出執行路徑的任務。</p>
              <p>我不適合長時間做純行政、純報表或制式資料處理；我更擅長把事情推進到可以交付。</p>
            </div>
          </article>

        </div>
      </section>

      <section
        id="cases"
        ref={motionCaseRef}
        className={`case-strip motion-case-section ${motionStarted ? 'is-started' : ''} ${motionLive ? 'is-live' : ''}`}
        aria-label="Freepik Spaces UI motion case"
        onPointerMove={handleScenePointerMove}
      >
        <img className="motion-poster-frame" src={motionScenePoster} alt="" aria-hidden="true" loading="lazy" decoding="async" fetchPriority="low" />

        <video
          ref={motionVideoRef}
          className={`motion-case-video ${motionLive || !motionStarted ? 'is-hidden' : ''}`}
          src={motionSceneVideo}
          poster={motionScenePoster}
          muted
          playsInline
          preload={motionPrepared || motionStarted ? 'auto' : 'metadata'}
          onEnded={showMotionUi}
          onPlay={() => {
            setMotionLive(false);
            setMotionPlaying(true);
          }}
          onPause={() => setMotionPlaying(false)}
          onTimeUpdate={(event) => {
            const video = event.currentTarget;
            if (video.duration && video.currentTime >= video.duration - 0.5) showMotionUi();
          }}
        />

        {!motionLive && !motionPlaying && (
          <div className="motion-launch">
            <span>CASE WORKBENCH</span>
            <h2>啟動案例工作台</h2>
            <button type="button" onClick={playMotionCase}>
              開始探索
            </button>
          </div>
        )}

        <div className="motion-hotspots" aria-hidden={!motionLive}>
          <div className="scene-layer-stage" aria-hidden="true">
            {sceneLayers.map((layer) => (
              <div
                key={layer.id}
                className={`glass-layer ${layer.className} ${layer.drift}`}
                style={{ '--layer-depth': layer.depth }}
              >
                <img src={layer.src} alt="" />
              </div>
            ))}
          </div>

          <div className="feature-card-row" aria-label="Interactive case cards">
            {featureCards.map((card) => (
              <button
                type="button"
                key={card.id}
                className={`feature-glass-card ${activePanel === card.id ? 'is-active' : ''}`}
                onMouseEnter={() => setActivePanel(card.id)}
                onFocus={() => setActivePanel(card.id)}
                onClick={() => {
                  setActivePanel(card.id);
                  setSelectedFeature(card);
                }}
              >
                <span className="feature-card-media">
                  <img src={card.image} alt="" />
                </span>
                <span className="feature-card-shell" aria-hidden="true" />
                <span className="feature-card-copy">
                  <b>{card.no}</b>
                  <span>{card.kicker}</span>
                  <strong>{card.title}</strong>
                  <small>查看任務檔案</small>
                </span>
              </button>
            ))}
          </div>

          <div className="motion-guide">
            <p>工作台已啟動。選擇下方任務檔案，查看案例內容。</p>
            <span>Current focus: {activePanel}</span>
            <button type="button" onClick={replayMotionCase}>重播開場</button>
          </div>
        </div>

        {selectedFeature && (
          <div className="case-modal-backdrop" role="presentation" onMouseDown={() => setSelectedFeature(null)}>
            <section
              className="case-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-modal-title"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <button className="case-modal-close" type="button" onClick={() => setSelectedFeature(null)} aria-label="Close">
                Close
              </button>
              <div className="case-modal-media">
                <img src={selectedFeature.image} alt="" />
                <span aria-hidden="true" />
              </div>
              <div className="case-modal-copy">
                <p>{selectedFeature.kicker}</p>
                <h3 id="case-modal-title">{selectedFeature.title}</h3>
                <strong>{selectedFeature.no}</strong>
                <span className="case-modal-summary">{selectedFeature.description}</span>
                <dl className="case-modal-details">
                  {selectedFeature.details.map((item) => (
                    <div key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </div>
        )}
      </section>

      <section id="breakdown" ref={sequenceSectionRef} className="breakdown-section">
        <div className="breakdown-sticky">
          <div className="sequence-visual">
            <img className={`sequence-poster ${ready ? 'is-hidden' : ''}`} src={firstFrame} alt="" loading="lazy" decoding="async" fetchPriority="low" />
            <canvas ref={canvasRef} className={`sequence-canvas ${ready ? 'is-ready' : ''}`} aria-hidden="true" />
            <div className="sequence-grade" />
          </div>

          <div className="breakdown-copy">
            <h2>讓想法進入流程，讓流程走到現場。</h2>
            <p>從企劃整理、AI 工作流到活動執行，我把分散的需求收斂成可以協作、追蹤與交付的系統。</p>
            <p>我的 AI 技術最有價值的地方，是能依照不同需求，重新製作出新的工作流。</p>
            <a href="https://sodfhiuewfhiuw.github.io/jiang-youcheng-event-portfolio" target="_blank" rel="noreferrer">
              查看活動案例
            </a>
          </div>

          <address className="breakdown-contact" aria-label="聯絡方式">
            <span>聯繫我</span>
            <p className="contact-cta">如果你的團隊需要把 AI 導入企劃、內容、名單或交付流程，我可以協助你把想法整理成可執行的工作流。</p>
            <a href="mailto:vin96005@gmail.com">
              <b>電子郵件</b>
              <strong>vin96005@gmail.com</strong>
            </a>
            <a href="tel:0978703993">
              <b>電話</b>
              <strong>0978703993</strong>
            </a>
            <p>
              <b>LINE ID</b>
              <strong>a22650716</strong>
            </p>
          </address>
        </div>
      </section>
    </main>
  );
}

export default App;
