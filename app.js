/* ==========================================================================
   SIDDHESH MANGE — Interactive Portfolio Engine v2.0
   Spotlight · 3D Tilt · Mini-Terminal · ML Playground · Live GitHub Analytics
   ========================================================================== */

(() => {
  "use strict";

  const GITHUB_USER = "Siddhesh45687";
  const SITE_URL = "https://siddhesh45687.github.io/";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  /* ------------------------------------------------------------------------
     0. MULTI-PAGE HASH ROUTER (Zero-Reload · Back/Forward · Shareable URLs)
     ------------------------------------------------------------------------ */
  const VALID_PAGES = ["home", "projects", "playground", "skills", "academic", "github", "contact"];
  const PAGE_TITLES = {
    home: "Siddhesh Mange — Data Science, ML & AI Engineer Portfolio",
    projects: "Projects & Resume Lab — Siddhesh Mange",
    playground: "Interactive ML Playground — Siddhesh Mange",
    skills: "Skills & ML Workflow — Siddhesh Mange",
    academic: "Academic & Credentials — Siddhesh Mange",
    github: "Live GitHub Explorer — Siddhesh Mange",
    contact: "Contact — Siddhesh Mange"
  };
  let currentPage = "home";
  let startNeuralLoop = null;

  function parseRouteFromHash() {
    const raw = (window.location.hash || "").replace(/^#\/?/, "").split("?")[0].trim().toLowerCase();
    if (!raw || raw === "top") return "home";
    if (raw === "flagship") return "projects:flagship";
    if (raw === "resume-lab") return "projects:resume-lab";
    if (raw === "screenshots" || raw === "highlights") return "projects:screenshots";
    if (raw === "background" || raw === "education") return "academic";
    return VALID_PAGES.includes(raw) ? raw : "home";
  }

  function activateProjSubtab(subKey) {
    document.querySelectorAll("[data-proj-tab]").forEach((b) => {
      const active = b.dataset.projTab === subKey;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-proj-pane]").forEach((p) => p.classList.toggle("active", p.dataset.projPane === subKey));
  }

  const SLIDE_NAMES = {
    home: "Home",
    projects: "Projects",
    playground: "ML Playground",
    skills: "Skills",
    academic: "Academic",
    github: "GitHub",
    contact: "Contact"
  };

  function pad2(n) { return String(n).padStart(2, "0"); }

  function stepSlide(delta) {
    const idx = VALID_PAGES.indexOf(currentPage);
    const nextIdx = (idx + delta + VALID_PAGES.length) % VALID_PAGES.length;
    navigateTo(VALID_PAGES[nextIdx], true);
  }

  let slidesTriggerEl = null;
  function openSlidesDrawer() {
    const d = document.getElementById("slidesDrawer");
    const t = document.getElementById("slidesToggle");
    if (!d) return;
    slidesTriggerEl = document.activeElement;
    d.classList.add("open");
    d.setAttribute("aria-hidden", "false");
    if (t) t.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("slidesClose");
    if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
  }

  function closeSlidesDrawer(restoreFocus = false) {
    const d = document.getElementById("slidesDrawer");
    const t = document.getElementById("slidesToggle");
    if (!d || !d.classList.contains("open")) return;
    d.classList.remove("open");
    d.setAttribute("aria-hidden", "true");
    if (t) t.setAttribute("aria-expanded", "false");
    if (!document.querySelector(".modal-backdrop.open")) document.body.style.overflow = "";
    if (restoreFocus && slidesTriggerEl && typeof slidesTriggerEl.focus === "function") {
      slidesTriggerEl.focus();
      slidesTriggerEl = null;
    }
  }

  function navigateTo(target, updateHash = true) {
    let page = target;
    let subtab = null;
    if (target.includes(":")) {
      const parts = target.split(":");
      page = parts[0];
      subtab = parts[1];
    }
    if (!VALID_PAGES.includes(page)) page = "home";
    const prevIdx = VALID_PAGES.indexOf(currentPage);
    const nextIdx = VALID_PAGES.indexOf(page);
    const dirClass = nextIdx > prevIdx ? "dir-next" : nextIdx < prevIdx ? "dir-prev" : "";
    currentPage = page;

    document.querySelectorAll(".page-view").forEach((view) => {
      const isTarget = view.dataset.page === page;
      view.classList.remove("dir-next", "dir-prev");
      view.classList.toggle("active", isTarget);
      if (isTarget && dirClass) {
        void view.offsetWidth;
        view.classList.add(dirClass);
      }
    });
    document.querySelectorAll("#slidesList .slide-item").forEach((item) => {
      const isAct = item.dataset.route === page;
      item.classList.toggle("active", isAct);
      if (isAct) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
    document.querySelectorAll("#slideProgressBar .slide-progress-seg").forEach((seg, idx) => {
      seg.classList.toggle("active", idx === nextIdx);
      seg.classList.toggle("passed", idx < nextIdx);
      if (idx === nextIdx) seg.setAttribute("aria-current", "page");
      else seg.removeAttribute("aria-current");
    });
    const counter = document.getElementById("slideCounter");
    if (counter) counter.textContent = `${pad2(nextIdx + 1)} / ${pad2(VALID_PAGES.length)}`;
    const drawerSub = document.getElementById("slidesDrawerSub");
    if (drawerSub) drawerSub.textContent = `Slide ${pad2(nextIdx + 1)} of ${pad2(VALID_PAGES.length)} • ${SLIDE_NAMES[page]}`;

    if (subtab && page === "projects") activateProjSubtab(subtab);
    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
    if (updateHash) {
      const nextHash = subtab && subtab !== "flagship" ? `#/${subtab}` : `#/${page}`;
      if (window.location.hash !== nextHash) window.location.hash = nextHash;
    }
    if (page === "home") {
      setTimeout(() => window.dispatchEvent(new Event("resize")), 20);
      if (typeof startNeuralLoop === "function") startNeuralLoop();
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    closeSlidesDrawer(false);
  }

  document.querySelectorAll("[data-proj-tab]").forEach((btn) => {
    btn.addEventListener("click", () => activateProjSubtab(btn.dataset.projTab));
  });

  document.addEventListener("click", (e) => {
    const routeEl = e.target.closest("[data-route]");
    if (routeEl && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      navigateTo(routeEl.dataset.route, true);
    }
  });

  window.addEventListener("hashchange", () => navigateTo(parseRouteFromHash(), false));

  /* ------------------------------------------------------------------------
     1. VERIFIED FLAGSHIP PROJECTS (3 Resume + 3 Fetched from GitHub)
     ------------------------------------------------------------------------ */
  const FLAGSHIP_PROJECTS = [
    {
      id: "langgraph-rag-chatbot",
      source: "github",
      sourceLabel: "Added from GitHub",
      sourceBadgeClass: "badge-amber",
      roleFocus: ["ai"],
      category: "GenAI · Agents & RAG",
      date: "Dec 2026",
      title: "LangGraph Multi-Utility, Voice & Persistent RAG Chatbot",
      shortDesc:
        "Stateful cyclic LangGraph agent powered by Gemini 2.5 Flash with disk-persisted per-thread PDF RAG (FAISS), SQLite named chat history, 4 autonomous tools, and browser voice commands.",
      cover: "assets/langgraph-cover.jpg",
      kpis: [
        { label: "LLM Core", value: "Gemini 2.5" },
        { label: "Agent Tools", value: "4 Built-in" },
        { label: "Vector Store", value: "FAISS" }
      ],
      tech: ["LangGraph", "LangChain", "Gemini API", "FAISS", "RAG", "SQLite", "Streamlit", "LangSmith", "Python"],
      liveUrl: "https://langgraph-ai-chatbot-siddhesh.streamlit.app/",
      liveLabel: "Live App",
      dashboardUrl: "",
      repoUrl: "https://github.com/Siddhesh45687/LangGraph_AI_Chatbot",
      problem:
        "Standard single-turn LLM wrappers lose document context across restarts, cannot decide when to invoke external tools, and fail to support multimodal voice workflows.",
      approach: [
        "Engineered a cyclic LangGraph StateGraph routing between chat_node and tools via tools_condition so Gemini reasons over live tool results before replying.",
        "Built disk-persisted per-thread PDF RAG using models/gemini-embedding-001 and FAISS (with automatic NumPy cosine-similarity fallback) indexed under rag_store/.",
        "Stored named conversations in SQLite (chatbot.db) with auto-generated titles, sidebar search, rename, and delete support.",
        "Integrated browser voice recording (st.audio_input), Gemini multimodal transcription (SpeechRecognition fallback), and spoken WAV replies (pyttsx3 / Windows Speech)."
      ],
      interactiveType: "langgraph",
      langgraphNodes: [
        { id: "stategraph", label: "StateGraph Core", detail: "Cyclic LangGraph orchestrator alternating between chat_node (Gemini 2.5 Flash) and tools via tools_condition until a grounded answer is ready. Runs are tagged in LangSmith with thread_id and run_name='chat_turn'." },
        { id: "rag_tool", label: "rag_tool (PDF)", detail: "Splits uploaded PDFs, generates embeddings with models/gemini-embedding-001, and persists per-thread FAISS indexes under rag_store/ with an automatic NumPy cosine-similarity fallback." },
        { id: "web_search", label: "web_search", detail: "Queries live web information via ddgs with a DuckDuckGo Instant Answer API fallback so answers stay grounded on current facts." },
        { id: "get_stock_price", label: "get_stock_price", detail: "Fetches real-time market quotes from Alpha Vantage (GLOBAL_QUOTE) inside the agent loop when users ask financial questions." },
        { id: "calculator", label: "calculator", detail: "Deterministic arithmetic tool (add, sub, mul, div) with zero-division validation so numerical steps avoid LLM hallucination." },
        { id: "voice", label: "Voice Engine", detail: "Captures voice via st.audio_input, transcribes via Gemini multimodal audio (SpeechRecognition fallback), executes app commands ('New chat', 'Summarize PDF'), and returns WAV speech." }
      ],
      artifacts: [],
      atsBullets: [
        "Architected a cyclic LangGraph StateGraph agent powered by gemini-2.5-flash integrating 4 autonomous tools (PDF RAG search, DuckDuckGo web search, Alpha Vantage stock quotes, and calculator) with LangSmith tracing.",
        "Implemented per-thread disk-persisted PDF RAG using gemini-embedding-001 and FAISS (with NumPy cosine-similarity fallback), SQLite-backed named conversation history, and browser voice commands with spoken WAV replies in a live Streamlit app."
      ]
    },
    {
      id: "aeropredict-ai",
      source: "github",
      sourceLabel: "Added from GitHub",
      sourceBadgeClass: "badge-amber",
      roleFocus: ["ds", "ai"],
      category: "Production ML · MLOps",
      date: "Nov 2026",
      title: "AeroPredict AI — Indian Flight Delay Prediction",
      shortDesc:
        "End-to-end aviation ML platform on 150,000 flights (2023–2025) with leakage audits, 6-model Optuna benchmarking, temporal holdout evaluation, SHAP explainability, PSI/KS drift checks, and a 10-page Streamlit control center.",
      cover: "assets/aeropredict-cover.svg",
      kpis: [
        { label: "Dataset", value: "150K Flights" },
        { label: "Temp ROC-AUC", value: "0.8669" },
        { label: "PR-AUC", value: "0.9596" },
        { label: "Brier Score", value: "0.0432" }
      ],
      tech: ["LightGBM", "XGBoost", "Optuna", "SHAP", "Scikit-learn", "SQLite", "Streamlit", "Plotly", "Python"],
      liveUrl: "",
      liveLabel: "",
      dashboardUrl: "",
      repoUrl: "https://github.com/Siddhesh45687/Airflight_delayed_predictior",
      problem:
        "With 86.62% Delayed vs. 13.38% On-Time flights, raw accuracy is dangerously misleading. Naive pipelines also leak post-departure variables like Departure_Delay or overfit random splits instead of future dates.",
      approach: [
        "Audited and strictly excluded post-departure Departure_Delay and high-cardinality Flight_Number (50,854 IDs) to guarantee leakage-safe training and inference.",
        "Engineered cyclical time encodings, Indian meteorological seasonal features, Weather_Severity, and training-only Route_Frequency inside a unified Scikit-learn Pipeline.",
        "Benchmarked 6 models with 5-fold Stratified CV, a 24,000-flight Stratified Holdout, and a 30,000-flight Chronological Temporal Holdout (May–Dec 2025), optimizing LightGBM threshold to 0.75.",
        "Built global TreeExplainer SHAP plots, local flight waterfalls, PSI/KS drift monitoring, SQLite prediction persistence, and a 10-page Streamlit operations dashboard."
      ],
      interactiveType: "aeropredict",
      benchmarks: {
        temporal: [
          { model: "LightGBM (Selected)", auc: 0.8669, balAcc: 0.8600, mcc: 0.7704, brier: 0.0432, best: true },
          { model: "XGBoost (Optuna)", auc: 0.8659, balAcc: 0.8601, mcc: 0.7717, brier: 0.0433, best: false },
          { model: "Logistic Regression", auc: 0.8644, balAcc: 0.8551, mcc: 0.7289, brier: 0.0500, best: false },
          { model: "Random Forest", auc: 0.8639, balAcc: 0.8549, mcc: 0.7272, brier: 0.0514, best: false },
          { model: "Gradient Boosting", auc: 0.8632, balAcc: 0.8555, mcc: 0.7311, brier: 0.0470, best: false },
          { model: "Decision Tree", auc: 0.8556, balAcc: 0.8517, mcc: 0.7349, brier: 0.0830, best: false }
        ],
        stratified: [
          { model: "LightGBM (Selected)", auc: 0.8647, balAcc: 0.8560, mcc: 0.7662, brier: 0.0431, best: true },
          { model: "XGBoost (Optuna)", auc: 0.8644, balAcc: 0.8556, mcc: 0.7673, brier: 0.0432, best: false },
          { model: "Logistic Regression", auc: 0.8608, balAcc: 0.8512, mcc: 0.7249, brier: 0.0501, best: false },
          { model: "Random Forest", auc: 0.8608, balAcc: 0.8485, mcc: 0.7149, brier: 0.0518, best: false },
          { model: "Gradient Boosting", auc: 0.8606, balAcc: 0.8505, mcc: 0.7246, brier: 0.0471, best: false },
          { model: "Decision Tree", auc: 0.8601, balAcc: 0.8490, mcc: 0.7312, brier: 0.0822, best: false }
        ]
      },
      artifacts: [
        { src: "assets/aeropredict-eval.png", caption: "ROC, Precision-Recall, Calibration Curves & LightGBM Confusion Matrix" },
        { src: "assets/aeropredict-shap.png", caption: "Global SHAP Summary Plot — Top Delay Probability Drivers" }
      ],
      atsBullets: [
        "Engineered a leakage-safe ML pipeline on 150,000 flights (2023–2025) benchmarking 6 models (Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, XGBoost, LightGBM + Optuna) across 5-fold Stratified CV, 24K stratified holdout, and 30K chronological temporal holdout.",
        "Achieved 0.8669 temporal ROC-AUC, 0.9596 PR-AUC, 0.8600 Balanced Accuracy, 0.7704 MCC, and 0.0432 Brier Score; built SHAP explainability, PSI/KS drift monitoring, SQLite logging, and a 10-page Streamlit operations control center."
      ]
    },
    {
      id: "ev-battery-failure",
      source: "resume",
      sourceLabel: "Resume Project",
      sourceBadgeClass: "badge-mint",
      roleFocus: ["ds"],
      category: "Classification · Deployed",
      date: "Oct 2026",
      title: "EV Battery Failure Prediction System",
      shortDesc:
        "End-to-end imbalanced classification system predicting EV battery failures from charging, thermal, and maintenance inputs. Benchmarked 4 ML models with SMOTE and deployed both a live Streamlit app and GitHub Pages dashboard.",
      cover: "assets/ev-battery-cover.svg",
      kpis: [
        { label: "Accuracy", value: "96.52%" },
        { label: "ROC-AUC", value: "0.9885" },
        { label: "Failure F1", value: "0.83" }
      ],
      tech: ["XGBoost", "Scikit-learn", "SMOTE", "Joblib", "Streamlit", "Pandas", "Plotly", "Python"],
      liveUrl: "https://ev-battery-failure-predictor.streamlit.app/",
      liveLabel: "Live App",
      dashboardUrl: "https://siddhesh45687.github.io/EV_Battery_Failure_Prediction/",
      repoUrl: "https://github.com/Siddhesh45687/EV_Battery_Failure_Prediction",
      problem:
        "EV battery failures are costly, safety-critical minority events. Predicting failure risk before degradation escalates requires handling severe class imbalance while delivering instant interactive scoring.",
      approach: [
        "Cleaned missing values, engineered battery/charging/environmental features, and applied SMOTE class balancing to strengthen minority-class learning.",
        "Benchmarked Logistic Regression, Decision Tree, Random Forest, and XGBoost — selecting XGBoost as the final serialized model (model/xgb_model.pkl via Joblib).",
        "Delivered dual live deployments: an interactive Streamlit predictor for real-time failure scoring and a live GitHub Pages analytics dashboard."
      ],
      interactiveType: "pipeline-ev",
      artifacts: []
    },
    {
      id: "fastapi-pydantic-ml",
      source: "github",
      sourceLabel: "Added from GitHub",
      sourceBadgeClass: "badge-amber",
      roleFocus: ["ai", "ds"],
      category: "Backend · ML Serving",
      date: "Nov 2026",
      title: "FastAPI & Pydantic v2 ML Serving Microservice",
      shortDesc:
        "Production-structured REST API repository progressing from Pydantic v2 schema validation to a full CRUD Patient Management API and a FastAPI Random Forest insurance premium prediction service with Streamlit frontend.",
      cover: "assets/fastapi-cover.jpg",
      kpis: [
        { label: "API Stack", value: "FastAPI" },
        { label: "Validation", value: "Pydantic v2" },
        { label: "Modules", value: "3 Stages" }
      ],
      tech: ["FastAPI", "Pydantic v2", "Scikit-learn", "REST API", "Streamlit", "Docker", "Python"],
      liveUrl: "",
      liveLabel: "",
      dashboardUrl: "",
      repoUrl: "https://github.com/Siddhesh45687/fastapi-pydantic-ml",
      problem:
        "Models sitting inside Jupyter notebooks cannot serve client applications safely. Production ML requires strict input validation, computed attributes, clear HTTP errors, and decoupled API + UI architecture.",
      approach: [
        "Engineered type-safe Pydantic v2 schemas using Field constraints, EmailStr/AnyUrl, @field_validator, cross-field @model_validator, nested models, and dynamic @computed_field attributes.",
        "Built a full CRUD Patient Management REST API (GET, POST, PUT, DELETE) with sorting, path/query parameters, HTTPException handling, automatic BMI verdict calculation, and JSON persistence.",
        "Served a trained Scikit-learn Pipeline (RandomForest + ColumnTransformer) via FastAPI endpoints (app.py) paired with a decoupled Streamlit frontend client (frontend.py)."
      ],
      interactiveType: "fastapi",
      endpoints: [
        { method: "POST", path: "/predict", desc: "Validates applicant demographics, lifestyle, and city-tier features through Pydantic v2 schemas and invokes the serialized Scikit-learn RandomForest + ColumnTransformer pipeline to return the predicted insurance premium category." },
        { method: "POST", path: "/create", desc: "Creates a validated patient record, computes BMI and clinical verdict automatically via @computed_field, checks duplicate IDs with HTTPException(400), and persists to patients.json." },
        { method: "GET", path: "/patient/{id}", desc: "Retrieves an individual patient record with typed path validation and clean 404 JSON error responses when missing." },
        { method: "PUT / DELETE", path: "/edit & /delete", desc: "Supports partial updates with re-validation of derived BMI fields and safe deletion against the JSON store." }
      ],
      artifacts: [],
      atsBullets: [
        "Built a modular FastAPI REST backend with Pydantic v2 schema engineering (@field_validator, @model_validator, @computed_field, nested models) and structured HTTPException error handling.",
        "Delivered both a full patient management CRUD API (JSON persistence + computed BMI verdict) and a production-style Random Forest insurance premium prediction API integrated with a Streamlit client UI."
      ]
    },
    {
      id: "stroke-health-prediction",
      source: "resume",
      sourceLabel: "Resume Project",
      sourceBadgeClass: "badge-mint",
      roleFocus: ["ds"],
      category: "Healthcare ML · Live App",
      date: "Aug 2026",
      title: "Stroke Health Prediction Using Machine Learning",
      shortDesc:
        "Clinical classification pipeline across 5,110 patient records identifying stroke risk factors via Pandas EDA, median BMI imputation, SMOTE balancing, and comparative model evaluation — live on Streamlit Cloud.",
      cover: "assets/stroke-cover.svg",
      kpis: [
        { label: "Recall / F1", value: "90.7%" },
        { label: "Patients", value: "5,110" },
        { label: "Imbalance", value: "SMOTE" }
      ],
      tech: ["Python", "Pandas", "Scikit-learn", "SMOTE", "XGBoost", "Streamlit", "Docker"],
      liveUrl: "https://stroke-risk-prediction-fpaah3sljgcot99nxuy9wm.streamlit.app/",
      liveLabel: "Live App",
      dashboardUrl: "",
      repoUrl: "https://github.com/Siddhesh45687/stroke-risk-prediction",
      problem:
        "In healthcare datasets, missing BMI values and rare positive stroke occurrences cause standard accuracy-maximizing classifiers to miss high-risk patients.",
      approach: [
        "Conducted Pandas EDA on 5,110 patient records (avg BMI 28.89, avg glucose 106.15, avg age 43.23) examining hypertension, heart disease, smoking status, work type, and marital status.",
        "Resolved missing BMI indicators using median imputation to preserve distribution fidelity without discarding clinical rows.",
        "Applied SMOTE class balancing and comparative model evaluation to hit 90.7% recall / F1-score on the stroke class, packaged with Dockerfile + live Streamlit deployment."
      ],
      interactiveType: "simple",
      artifacts: [{ src: "assets/stroke-app.png", caption: "Stroke Health Prediction EDA Dashboard — 5,110 Patient Records" }]
    },
    {
      id: "next-word-lstm",
      source: "resume",
      sourceLabel: "Resume Project",
      sourceBadgeClass: "badge-mint",
      roleFocus: ["ai"],
      category: "NLP · Deep Learning",
      date: "Feb 2026",
      title: "Next Word Prediction Using LSTM",
      shortDesc:
        "Deep learning NLP sequence model trained in TensorFlow/Keras using tokenization, Embedding, LSTM, and Softmax layers to generate context-aware text continuations from user-supplied seed phrases.",
      cover: "assets/lstm-cover.svg",
      kpis: [
        { label: "Framework", value: "TF / Keras" },
        { label: "Architecture", value: "LSTM" },
        { label: "Output", value: "Softmax" }
      ],
      tech: ["TensorFlow/Keras", "LSTM", "NLP", "Tokenization", "NumPy", "Deep Learning", "Python"],
      liveUrl: "",
      liveLabel: "",
      dashboardUrl: "",
      repoUrl: "https://github.com/Siddhesh45687/Text-Generator",
      problem:
        "Generating coherent text continuations requires transforming variable-length raw prose into fixed-width numerical sequences capable of retaining sequential word context.",
      approach: [
        "Cleaned raw text corpus and converted words into integer token sequences using Keras tokenization and sequence padding.",
        "Trained a sequential neural network combining an Embedding layer, LSTM memory cells, and a Softmax probability output layer over the vocabulary.",
        "Implemented seed-phrase sampling inference to iteratively predict and append next tokens for context-aware text generation."
      ],
      interactiveType: "lstm",
      lstmStages: [
        { label: "1. Raw Text & Clean", detail: "Normalizes text corpus, strips punctuation/noise, and prepares training sentences for vocabulary indexing." },
        { label: "2. Tokenization", detail: "Maps every unique word to an integer index and constructs n-gram prefix→target training pairs." },
        { label: "3. Sequence Padding", detail: "Pads variable-length input sequences to uniform tensor shape for batched mini-gradient training." },
        { label: "4. Embedding Layer", detail: "Projects sparse token IDs into dense semantic vectors learned jointly during backpropagation." },
        { label: "5. LSTM Memory Cell", detail: "Processes sequence steps recurrently using forget, input, and output gates to retain long-range context." },
        { label: "6. Softmax Sampling", detail: "Outputs a probability distribution over the vocabulary and samples the next word iteratively from a seed phrase." }
      ],
      artifacts: []
    }
  ];

  const MARQUEE_TECH = [
    "Python", "SQL", "R", "Scikit-learn", "XGBoost", "LightGBM", "Optuna", "SHAP",
    "TensorFlow / Keras", "LSTM", "LangGraph", "LangChain", "Google Gemini API", "FAISS RAG",
    "LangSmith", "FastAPI", "Pydantic v2", "Streamlit", "Power BI", "Plotly", "SQLite",
    "Docker", "Joblib", "Pandas", "NumPy", "Git & GitHub"
  ];

  const SKILLS = [
    { name: "Python", cat: "eng", projects: ["langgraph-rag-chatbot", "aeropredict-ai", "ev-battery-failure", "fastapi-pydantic-ml", "stroke-health-prediction", "next-word-lstm"] },
    { name: "SQL", cat: "data", projects: ["langgraph-rag-chatbot", "aeropredict-ai"] },
    { name: "R", cat: "data", projects: [] },
    { name: "Scikit-learn", cat: "ml", projects: ["aeropredict-ai", "ev-battery-failure", "fastapi-pydantic-ml", "stroke-health-prediction"] },
    { name: "XGBoost", cat: "ml", projects: ["aeropredict-ai", "ev-battery-failure", "stroke-health-prediction"] },
    { name: "LightGBM", cat: "ml", projects: ["aeropredict-ai"] },
    { name: "Optuna", cat: "ml", projects: ["aeropredict-ai"] },
    { name: "SHAP Explainability", cat: "ml", projects: ["aeropredict-ai"] },
    { name: "SMOTE Balancing", cat: "ml", projects: ["ev-battery-failure", "stroke-health-prediction"] },
    { name: "TensorFlow / Keras", cat: "ml", projects: ["next-word-lstm"] },
    { name: "LSTM & Deep Learning", cat: "ml", projects: ["next-word-lstm"] },
    { name: "LangGraph", cat: "genai", projects: ["langgraph-rag-chatbot"] },
    { name: "LangChain", cat: "genai", projects: ["langgraph-rag-chatbot"] },
    { name: "Google Gemini API", cat: "genai", projects: ["langgraph-rag-chatbot"] },
    { name: "RAG & FAISS", cat: "genai", projects: ["langgraph-rag-chatbot"] },
    { name: "NLP & Tokenization", cat: "genai", projects: ["next-word-lstm", "langgraph-rag-chatbot"] },
    { name: "LangSmith Tracing", cat: "genai", projects: ["langgraph-rag-chatbot"] },
    { name: "LLMs & Generative AI", cat: "genai", projects: ["langgraph-rag-chatbot"] },
    { name: "Pandas & NumPy", cat: "data", projects: ["aeropredict-ai", "ev-battery-failure", "stroke-health-prediction", "next-word-lstm"] },
    { name: "Statistics & EDA", cat: "data", projects: ["aeropredict-ai", "ev-battery-failure", "stroke-health-prediction"] },
    { name: "Power BI & DAX", cat: "data", projects: ["ev-battery-failure"] },
    { name: "Excel", cat: "data", projects: [] },
    { name: "FastAPI", cat: "eng", projects: ["fastapi-pydantic-ml"] },
    { name: "Pydantic v2", cat: "eng", projects: ["fastapi-pydantic-ml"] },
    { name: "Streamlit", cat: "eng", projects: ["langgraph-rag-chatbot", "aeropredict-ai", "ev-battery-failure", "fastapi-pydantic-ml", "stroke-health-prediction"] },
    { name: "Docker", cat: "eng", projects: ["stroke-health-prediction"] },
    { name: "Joblib", cat: "eng", projects: ["ev-battery-failure", "aeropredict-ai"] },
    { name: "SQLite", cat: "eng", projects: ["langgraph-rag-chatbot", "aeropredict-ai"] },
    { name: "Git & GitHub", cat: "eng", projects: ["langgraph-rag-chatbot", "aeropredict-ai", "ev-battery-failure", "fastapi-pydantic-ml", "stroke-health-prediction", "next-word-lstm"] },
    { name: "Plotly & Seaborn", cat: "data", projects: ["aeropredict-ai", "ev-battery-failure"] }
  ];

  const REPO_ENRICH = {
    "Siddhesh45687.github.io": {
      cat: "apps",
      desc: "This live Obsidian Studio portfolio — interactive ML playground, mini-terminal, live GitHub sync, and printable ATS resumes.",
      live: "https://siddhesh45687.github.io/"
    },
    LangGraph_AI_Chatbot: {
      cat: "genai",
      desc: "Stateful LangGraph multi-utility AI assistant with Gemini 2.5 Flash, per-thread FAISS PDF RAG, SQLite history, 4 tools, and voice I/O.",
      live: "https://langgraph-ai-chatbot-siddhesh.streamlit.app/"
    },
    Airflight_delayed_predictior: {
      cat: "ml",
      desc: "AeroPredict AI — 150K Indian flights delay prediction with Optuna LightGBM/XGBoost, SHAP, drift monitoring & 10-page Streamlit UI."
    },
    "GenAI-Learning-Journey": { cat: "genai", desc: "Structured notebooks exploring Generative AI, prompting, embeddings, and modern LLM application patterns." },
    "fastapi-pydantic-ml": { cat: "apps", desc: "Pydantic v2 validation, full CRUD Patient Management REST API, and Random Forest insurance prediction API with Streamlit client." },
    "TRAVIS-AI-Assistant": { cat: "genai", desc: "Futuristic Windows personal AI desktop voice assistant built with Python, Gemini integration, telemetry UI, and desktop automation." },
    EV_Battery_Failure_Prediction: {
      cat: "ml",
      desc: "XGBoost + SMOTE EV battery failure classifier (96.52% acc, 0.9885 ROC-AUC) with live Streamlit app & GitHub Pages dashboard.",
      live: "https://ev-battery-failure-predictor.streamlit.app/",
      dashboard: "https://siddhesh45687.github.io/EV_Battery_Failure_Prediction/"
    },
    Siddhesh45687: { cat: "apps", desc: "GitHub profile README featuring project highlights, tech badges, LeetCode stats, and live analytics." },
    chatbot: { cat: "genai", desc: "Conversational Streamlit chatbot built with OpenAI GPT-3.5 API integration." },
    "Streamlit-Learning-Projects": { cat: "apps", desc: "Interactive multi-day Streamlit exercises covering layouts, widgets, CSV upload analytics dashboards, and data visualization." },
    "Student-Feedback-System": { cat: "apps", desc: "Python-based student feedback collection and management application." },
    "stroke-risk-prediction": {
      cat: "ml",
      desc: "Clinical stroke prediction pipeline (90.7% recall/F1 on stroke class) using median BMI imputation, SMOTE & Streamlit Cloud.",
      live: "https://stroke-risk-prediction-fpaah3sljgcot99nxuy9wm.streamlit.app/"
    },
    "fastapi-demo-project": { cat: "apps", desc: "FastAPI starter REST API setup demonstrating routing, schemas, and ML backend patterns." },
    "Mental-Health-Prediction": { cat: "ml", desc: "Teen depression level classifier on 1,200+ behavioral records comparing 4 ML models; XGBoost reached 99.58% accuracy." },
    "Mobile-Data-Sales-Dashboard": { cat: "analytics", desc: "Interactive Power BI & DAX dashboard analyzing 769M total Motorola mobile sales, 19K units, 4K transactions, and city trends." },
    "The-Grand-Complete-Data-Science-Materials": { cat: "analytics", desc: "Curated study repository of data science notes, math foundations, and machine learning resources." },
    CreditScorePredict: { cat: "ml", desc: "Loan default & credit score classifier on 1,500 records using log transforms, StandardScaler, and model benchmarking." },
    "Classification-of-Cats-and-Dogs": { cat: "ml", desc: "TensorFlow/Keras CNN binary image classifier using Batch Normalization, Dropout, and OpenCV preprocessing." },
    "SQL-Hospital-Assignment": { cat: "analytics", desc: "Structured SQL analytics assignment covering relational querying, joins, aggregations, and hospital KPI reporting." },
    "Text-Generator": { cat: "genai", desc: "Next-word prediction deep learning model using tokenization, Embedding, LSTM, and Softmax in TensorFlow/Keras." },
    "Netflix-Data-Analysis": { cat: "analytics", desc: "Exploratory data analysis uncovering Netflix catalog growth, genre splits, release patterns, and regional trends." },
    EDA_Automobile_Analysis: { cat: "analytics", desc: "Comprehensive EDA of automobile attributes, fuel efficiency drivers, pricing relationships, and correlations." },
    Student_Performance_Prediction: { cat: "ml", desc: "Multi-model student academic outcome predictor benchmarking LR, Decision Tree, Random Forest (~85–90% acc) & Neural Networks." },
    "Customer-Churn-Analysis": { cat: "analytics", desc: "Telco customer churn EDA & statistical investigation notebook with report PDF analyzing retention drivers." }
  };

  const FALLBACK_REPOS = [
    { name: "Siddhesh45687.github.io", language: "HTML", stargazers_count: 0, updated_at: "2026-12-26T07:22:00Z", html_url: "https://github.com/Siddhesh45687/Siddhesh45687.github.io" },
    { name: "LangGraph_AI_Chatbot", language: "Python", stargazers_count: 0, updated_at: "2026-12-17T11:34:29Z", html_url: "https://github.com/Siddhesh45687/LangGraph_AI_Chatbot" },
    { name: "Airflight_delayed_predictior", language: "Python", stargazers_count: 0, updated_at: "2026-11-27T13:16:10Z", html_url: "https://github.com/Siddhesh45687/Airflight_delayed_predictior" },
    { name: "GenAI-Learning-Journey", language: "Jupyter Notebook", stargazers_count: 1, updated_at: "2026-11-27T13:12:33Z", html_url: "https://github.com/Siddhesh45687/GenAI-Learning-Journey" },
    { name: "fastapi-pydantic-ml", language: "Python", stargazers_count: 0, updated_at: "2026-11-20T07:18:16Z", html_url: "https://github.com/Siddhesh45687/fastapi-pydantic-ml" },
    { name: "TRAVIS-AI-Assistant", language: "Python", stargazers_count: 0, updated_at: "2026-10-22T16:04:47Z", html_url: "https://github.com/Siddhesh45687/TRAVIS-AI-Assistant" },
    { name: "EV_Battery_Failure_Prediction", language: "Jupyter Notebook", stargazers_count: 1, updated_at: "2026-10-12T00:22:14Z", html_url: "https://github.com/Siddhesh45687/EV_Battery_Failure_Prediction" },
    { name: "Siddhesh45687", language: "Markdown", stargazers_count: 0, updated_at: "2026-10-05T10:00:00Z", html_url: "https://github.com/Siddhesh45687/Siddhesh45687" },
    { name: "chatbot", language: "Python", stargazers_count: 0, updated_at: "2026-10-04T14:46:51Z", html_url: "https://github.com/Siddhesh45687/chatbot" },
    { name: "Streamlit-Learning-Projects", language: "Python", stargazers_count: 1, updated_at: "2026-08-17T10:53:57Z", html_url: "https://github.com/Siddhesh45687/Streamlit-Learning-Projects" },
    { name: "Student-Feedback-System", language: "Python", stargazers_count: 0, updated_at: "2026-08-10T10:00:00Z", html_url: "https://github.com/Siddhesh45687/Student-Feedback-System" },
    { name: "stroke-risk-prediction", language: "Jupyter Notebook", stargazers_count: 1, updated_at: "2026-08-07T13:59:36Z", html_url: "https://github.com/Siddhesh45687/stroke-risk-prediction" },
    { name: "fastapi-demo-project", language: "Python", stargazers_count: 0, updated_at: "2026-07-20T10:00:00Z", html_url: "https://github.com/Siddhesh45687/fastapi-demo-project" },
    { name: "Mental-Health-Prediction", language: "Jupyter Notebook", stargazers_count: 1, updated_at: "2026-06-28T06:02:36Z", html_url: "https://github.com/Siddhesh45687/Mental-Health-Prediction" },
    { name: "Mobile-Data-Sales-Dashboard", language: "Power BI", stargazers_count: 0, updated_at: "2026-06-26T13:49:59Z", html_url: "https://github.com/Siddhesh45687/Mobile-Data-Sales-Dashboard" },
    { name: "CreditScorePredict", language: "Jupyter Notebook", stargazers_count: 0, updated_at: "2026-06-19T07:33:54Z", html_url: "https://github.com/Siddhesh45687/CreditScorePredict" },
    { name: "Classification-of-Cats-and-Dogs", language: "Jupyter Notebook", stargazers_count: 0, updated_at: "2026-06-16T06:35:12Z", html_url: "https://github.com/Siddhesh45687/Classification-of-Cats-and-Dogs" },
    { name: "SQL-Hospital-Assignment", language: "SQL", stargazers_count: 0, updated_at: "2026-03-10T10:00:00Z", html_url: "https://github.com/Siddhesh45687/SQL-Hospital-Assignment" },
    { name: "Text-Generator", language: "Jupyter Notebook", stargazers_count: 0, updated_at: "2026-02-09T08:16:34Z", html_url: "https://github.com/Siddhesh45687/Text-Generator" },
    { name: "Netflix-Data-Analysis", language: "Jupyter Notebook", stargazers_count: 0, updated_at: "2025-11-15T10:00:00Z", html_url: "https://github.com/Siddhesh45687/Netflix-Data-Analysis" },
    { name: "EDA_Automobile_Analysis", language: "Jupyter Notebook", stargazers_count: 0, updated_at: "2025-10-10T10:00:00Z", html_url: "https://github.com/Siddhesh45687/EDA_Automobile_Analysis" },
    { name: "Student_Performance_Prediction", language: "Jupyter Notebook", stargazers_count: 0, updated_at: "2025-09-01T10:00:00Z", html_url: "https://github.com/Siddhesh45687/Student_Performance_Prediction" },
    { name: "Customer-Churn-Analysis", language: "Jupyter Notebook", stargazers_count: 0, updated_at: "2025-07-21T16:00:41Z", html_url: "https://github.com/Siddhesh45687/Customer-Churn-Analysis" }
  ];

  const LANG_COLORS = {
    Python: "#10f0a0",
    "Jupyter Notebook": "#f59e0b",
    JavaScript: "#facc15",
    HTML: "#38bdf8",
    CSS: "#22d3ee",
    "Power BI": "#fb923c",
    SQL: "#a78bfa",
    Markdown: "#94a3b8",
    "Other / Docs": "#64748b"
  };

  /* ------------------------------------------------------------------------
     2. UTILITIES
     ------------------------------------------------------------------------ */
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<span style="color:var(--accent);">✓</span> <span>${esc(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.24s ease";
      setTimeout(() => el.remove(), 250);
    }, 2600);
  }

  async function copyText(text, label = "Text") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(`${label} copied to clipboard`);
      } catch {
        showToast(`Copy manually: ${text}`);
      }
      ta.remove();
    }
  }

  function formatDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    return isNaN(d.getTime()) ? iso : d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }

  /* ------------------------------------------------------------------------
     3. SPOTLIGHT CURSOR SHEEN + SUBTLE 3D MICRO-TILT
     ------------------------------------------------------------------------ */
  if (!prefersReduced && !isTouch) {
    document.addEventListener("mousemove", (e) => {
      const spot = e.target.closest(".spotlight");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    }, { passive: true });

    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".tilt-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1000px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4.5).toFixed(2)}deg) translateY(-2px)`;
    }, { passive: true });

    document.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".tilt-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. THEME TOGGLE
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("sm_theme", theme);
    const isLight = theme === "light";
    iconSun.style.display = isLight ? "none" : "block";
    iconMoon.style.display = isLight ? "block" : "none";
    const meta = document.getElementById("themeColorMeta");
    if (meta) meta.setAttribute("content", isLight ? "#f6f8fb" : "#05070b");
  }
  applyTheme(localStorage.getItem("sm_theme") || "dark");
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(`Switched to ${next} mode`);
  });

  /* ------------------------------------------------------------------------
     5. TYPEWRITER ROLE ROTATOR + MARQUEE
     ------------------------------------------------------------------------ */
  const roles = [
    "Data Science & AI Engineer",
    "LangGraph & RAG Systems Builder",
    "MLOps & Predictive Modeling",
    "FastAPI & Streamlit Developer"
  ];
  const roleEl = document.getElementById("roleText");
  if (!prefersReduced && roleEl) {
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = true;
    const step = () => {
      const current = roles[rIdx];
      if (!deleting) {
        cIdx++;
        roleEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) { deleting = true; return setTimeout(step, 2000); }
        return setTimeout(step, 52);
      }
      cIdx--;
      roleEl.textContent = current.slice(0, cIdx);
      if (cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; return setTimeout(step, 260); }
      return setTimeout(step, 28);
    };
    setTimeout(step, 2400);
  }

  const marqueeTrack = document.getElementById("marqueeTrack");
  const marqueeMarkup = MARQUEE_TECH.map((t) => `<span class="marquee-item"><i></i>${esc(t)}</span>`).join("");
  marqueeTrack.innerHTML = marqueeMarkup + marqueeMarkup;

  /* ------------------------------------------------------------------------
     6. HERO 3-TAB CARD & INTERACTIVE MINI-TERMINAL
     ------------------------------------------------------------------------ */
  function activateHeroTab(name) {
    document.querySelectorAll("[data-card-tab]").forEach((t) => {
      const active = t.dataset.cardTab === name;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-card-pane]").forEach((p) => p.classList.toggle("active", p.dataset.cardPane === name));
    if (name === "terminal") setTimeout(() => document.getElementById("termInput").focus(), 60);
  }
  function updateIstClock() {
    const el = document.getElementById("istClock");
    if (!el) return;
    try {
      const timeStr = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      }).format(new Date()).toUpperCase();
      el.textContent = `${timeStr} IST`;
    } catch {
      el.textContent = "IST";
    }
  }
  updateIstClock();
  setInterval(updateIstClock, 30000);
  document.querySelectorAll("[data-card-tab]").forEach((btn) => {
    btn.addEventListener("click", () => activateHeroTab(btn.dataset.cardTab));
  });
  document.getElementById("heroCopyUrlBtn").addEventListener("click", () => copyText(SITE_URL, "Portfolio URL"));

  const termOutput = document.getElementById("termOutput");
  const termInput = document.getElementById("termInput");

  function appendTerm(text, cls = "") {
    const div = document.createElement("div");
    div.className = `term-line ${cls}`;
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function runTermCmd(raw) {
    const cmd = raw.trim().toLowerCase().replace(/^cd\s+/, "");
    if (!cmd) return;
    appendTerm(`$ ${raw.trim()}`, "cmd");
    if (cmd === "clear") { termOutput.innerHTML = ""; return; }
    if (cmd === "help") {
      appendTerm("Pages: home, projects, playground, skills, academic, github, contact", "info");
      appendTerm("Other: whoami, metrics, live, resume, theme, clear", "info");
    } else if (cmd === "whoami") {
      appendTerm("Siddhesh Mange | Final-year B.Sc. DS & AI (CGPA 9.36/10) | Mumbai, India");
    } else if (VALID_PAGES.includes(cmd)) {
      appendTerm(`Navigating to #/${cmd}...`, "info");
      navigateTo(cmd);
    } else if (cmd === "metrics") {
      appendTerm("CGPA: 9.36/10 | EV Acc: 96.52% (0.9885 AUC) | AeroPredict Temporal AUC: 0.8669 | Stroke Recall: 90.7%");
    } else if (cmd === "live") {
      appendTerm("Opening Live Apps command launcher...", "info");
      openCmd("LIVE APP");
    } else if (cmd === "resume") {
      appendTerm("Opening Enhanced 1-Page ATS Resume...", "info");
      window.open("resume-enhanced.html", "_blank", "noopener");
    } else if (cmd === "theme") {
      themeToggle.click();
      appendTerm(`Theme switched to ${root.getAttribute("data-theme")}.`, "info");
    } else {
      appendTerm(`Unknown command '${cmd}'. Type 'help' for options.`);
    }
  }

  document.getElementById("termForm").addEventListener("submit", (e) => {
    e.preventDefault();
    runTermCmd(termInput.value);
    termInput.value = "";
  });
  document.querySelectorAll("[data-term-cmd]").forEach((chip) => {
    chip.addEventListener("click", () => runTermCmd(chip.dataset.termCmd));
  });

  /* ------------------------------------------------------------------------
     7. FLAGSHIP PROJECTS RENDER + FILTER
     ------------------------------------------------------------------------ */
  let activeProjectFilter = "all";
  let activeSkillName = null;

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    const filtered = FLAGSHIP_PROJECTS.filter((p) => {
      if (activeProjectFilter === "resume") return p.source === "resume";
      if (activeProjectFilter === "github") return p.source === "github";
      if (activeProjectFilter === "live") return Boolean(p.liveUrl);
      return true;
    });
    const activeSkillObj = SKILLS.find((s) => s.name === activeSkillName);

    grid.innerHTML = filtered
      .map((p) => {
        let stateClass = "";
        if (activeSkillObj) stateClass = activeSkillObj.projects.includes(p.id) ? "skill-match" : "skill-dim";
        const liveBadge = p.liveUrl
          ? `<span class="badge badge-mint"><span class="live-dot" style="width:6px;height:6px;"></span> Live</span>`
          : `<span class="badge badge-cyan">Code + Study</span>`;

        return `
          <article class="project-card spotlight tilt-card ${stateClass}" data-id="${esc(p.id)}">
            <div class="project-cover" data-open-modal="${esc(p.id)}" role="button" tabindex="0" aria-label="Open case study for ${esc(p.title)}">
              <img src="${esc(p.cover)}" alt="${esc(p.title)} visual" loading="lazy">
              <div class="cover-badges">
                <span class="badge ${esc(p.sourceBadgeClass)}">${esc(p.sourceLabel)}</span>
                ${liveBadge}
              </div>
            </div>
            <div class="project-body">
              <div class="project-meta-row">
                <span class="project-cat">${esc(p.category)}</span>
                <span class="project-date">${esc(p.date)}</span>
              </div>
              <h3 class="project-title"><a href="#/projects" data-open-modal="${esc(p.id)}">${esc(p.title)}</a></h3>
              <p class="project-desc">${esc(p.shortDesc)}</p>
              <div class="kpi-row">
                ${p.kpis.map((k) => `<span class="kpi-chip">${esc(k.label)}: <strong>${esc(k.value)}</strong></span>`).join("")}
              </div>
              <div class="tech-row">
                ${p.tech.slice(0, 6).map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}
              </div>
              <div class="project-actions">
                <button class="btn btn-sm btn-primary" type="button" data-open-modal="${esc(p.id)}">Case Study</button>
                ${p.liveUrl ? `<a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.liveLabel || "Live Demo")} ↗</a>` : ""}
                ${p.dashboardUrl ? `<a class="btn btn-sm btn-ghost" href="${esc(p.dashboardUrl)}" target="_blank" rel="noopener noreferrer">Dashboard ↗</a>` : ""}
                <a class="btn btn-sm btn-ghost" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeProjectFilter = btn.dataset.filter;
      renderProjects();
    });
  });
  renderProjects();

  /* ------------------------------------------------------------------------
     8. INTERACTIVE ML ENGINEERING PLAYGROUND (3 Labs)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-pg-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.pgTab;
      document.querySelectorAll("[data-pg-tab]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll("[data-pg-pane]").forEach((p) => p.classList.toggle("active", p.dataset.pgPane === target));
    });
  });

  // Lab 1: AeroPredict Verified Holdout Slices (exact report numbers)
  const AERO_SLICES = {
    stratified: [
      { label: "ROC-AUC", val: "0.8647" },
      { label: "PR-AUC (Del)", val: "0.9605" },
      { label: "PR-AUC (Min)", val: "0.7807" },
      { label: "Balanced Acc", val: "0.8560" },
      { label: "MCC", val: "0.7662" },
      { label: "Brier Score", val: "0.0431" }
    ],
    temporal: [
      { label: "ROC-AUC", val: "0.8669" },
      { label: "PR-AUC (Del)", val: "0.9596" },
      { label: "Balanced Acc", val: "0.8600" },
      { label: "MCC", val: "0.7704" },
      { label: "Brier Score", val: "0.0432" },
      { label: "Holdout Rows", val: "30,000" }
    ],
    metro: [
      { label: "Airport Tier", val: "≥5K Flights" },
      { label: "ROC-AUC", val: "0.7426" },
      { label: "Balanced Acc", val: "0.7386" },
      { label: "Holdout Rows", val: "24,395" },
      { label: "Share of Set", val: "81.3%" },
      { label: "Selected Model", val: "LightGBM" }
    ],
    regional: [
      { label: "Airport Tier", val: "<5K Flights" },
      { label: "ROC-AUC", val: "0.9559" },
      { label: "Balanced Acc", val: "0.9329" },
      { label: "Holdout Rows", val: "5,605" },
      { label: "Share of Set", val: "18.7%" },
      { label: "Selected Model", val: "LightGBM" }
    ]
  };
  function renderAeroSlice(key) {
    document.getElementById("aeroSliceCards").innerHTML = AERO_SLICES[key]
      .map((c) => `<div class="tier-card"><span>${esc(c.label)}</span><strong>${esc(c.val)}</strong></div>`)
      .join("");
  }
  document.querySelectorAll("[data-aero-slice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-aero-slice]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderAeroSlice(btn.dataset.aeroSlice);
    });
  });
  renderAeroSlice("stratified");

  // Lab 2: EV Risk Scenario Explorer (Heuristic educational simulator)
  const evIds = ["evSoh", "evCycles", "evTemp", "evFast", "evAge"];
  function updateEvSim() {
    const soh = Number(document.getElementById("evSoh").value);
    const cycles = Number(document.getElementById("evCycles").value);
    const temp = Number(document.getElementById("evTemp").value);
    const fast = Number(document.getElementById("evFast").value);
    const age = Number(document.getElementById("evAge").value);

    document.getElementById("evSohVal").textContent = `${soh}%`;
    document.getElementById("evCyclesVal").textContent = String(cycles);
    document.getElementById("evTempVal").textContent = `${temp}°C`;
    document.getElementById("evFastVal").textContent = `${fast}%`;
    document.getElementById("evAgeVal").textContent = `${age.toFixed(1)} yrs`;

    const cSoh = Math.max(0, (100 - soh) * 0.92);
    const cCycles = Math.max(0, ((cycles - 100) / 2100) * 26);
    const cTemp = Math.max(0, ((temp - 25) / 37) * 28);
    const cFast = (fast / 100) * 14;
    const cAge = (age / 10) * 12;

    const score = Math.round(Math.min(98, Math.max(3, 5 + cSoh + cCycles + cTemp + cFast + cAge)));
    const arc = document.getElementById("evGaugeArc");
    const maxLen = 276.5;
    arc.style.strokeDashoffset = String((maxLen * (1 - score / 100)).toFixed(1));

    const color = score >= 68 ? "#fb7185" : score >= 38 ? "#f59e0b" : "var(--accent)";
    const tier = score >= 68 ? "HIGH FAILURE RISK" : score >= 38 ? "MODERATE RISK" : "HEALTHY / LOW RISK";
    arc.style.stroke = color;
    document.getElementById("evGaugeVal").textContent = `${score}%`;
    document.getElementById("evGaugeVal").style.color = color;
    const tierEl = document.getElementById("evGaugeTier");
    tierEl.textContent = tier;
    tierEl.style.color = color;

    const factors = [
      { name: "SOH Degradation", pct: Math.min(100, Math.round(cSoh * 2.2)), col: cSoh > 18 ? "#fb7185" : "#10f0a0" },
      { name: "Thermal Stress", pct: Math.min(100, Math.round(cTemp * 3.4)), col: cTemp > 14 ? "#f59e0b" : "#38bdf8" },
      { name: "Cycle Wear", pct: Math.min(100, Math.round(cCycles * 3.6)), col: "#38bdf8" },
      { name: "Fast-Charge Ratio", pct: Math.min(100, Math.round(cFast * 6)), col: "#f59e0b" },
      { name: "Pack Age", pct: Math.min(100, Math.round(cAge * 7.2)), col: "#a78bfa" }
    ];
    document.getElementById("evFactors").innerHTML = factors
      .map(
        (f) => `
      <div class="factor-row">
        <span style="color:var(--text-secondary);">${esc(f.name)}</span>
        <div class="factor-bar"><div class="factor-fill" style="width:${f.pct}%;background:${f.col};"></div></div>
        <span style="font-family:var(--font-mono);text-align:right;color:var(--text);">${f.pct}%</span>
      </div>`
      )
      .join("");
  }
  evIds.forEach((id) => document.getElementById(id).addEventListener("input", updateEvSim));
  updateEvSim();

  // Lab 3: LSTM Sequence Pipeline Stepper (Illustrative probabilities)
  const LSTM_SEEDS = [
    {
      tokens: [
        { w: "machine", id: 104 }, { w: "learning", id: 287 }, { w: "models", id: 512 }
      ],
      candidates: [
        { w: "predict", p: 44 }, { w: "learn", p: 24 }, { w: "generalize", p: 15 }, { w: "classify", p: 11 }, { w: "adapt", p: 6 }
      ]
    },
    {
      tokens: [
        { w: "deep", id: 73 }, { w: "neural", id: 419 }, { w: "networks", id: 628 }
      ],
      candidates: [
        { w: "capture", p: 38 }, { w: "learn", p: 29 }, { w: "extract", p: 16 }, { w: "process", p: 10 }, { w: "scale", p: 7 }
      ]
    },
    {
      tokens: [
        { w: "data", id: 18 }, { w: "science", id: 205 }, { w: "turns", id: 791 }
      ],
      candidates: [
        { w: "raw", p: 46 }, { w: "complex", p: 23 }, { w: "numbers", p: 14 }, { w: "signals", p: 10 }, { w: "logs", p: 7 }
      ]
    }
  ];
  let activeSeedIdx = 0;
  let activePickIdx = 0;

  function renderLstmLab() {
    const seed = LSTM_SEEDS[activeSeedIdx];
    document.getElementById("lstmTokens").innerHTML = seed.tokens
      .map((t, i) => `<span class="token-chip">${esc(t.w)}<small>id=${t.id} · t${i + 1}</small></span>`)
      .join("") + `<span class="token-chip" style="border-style:dashed;color:var(--cyan);">[?]<small>next token</small></span>`;

    document.getElementById("lstmProbs").innerHTML = seed.candidates
      .map(
        (c, i) => `
      <div class="prob-row" style="color:${i === activePickIdx ? "var(--accent)" : "var(--text-secondary)"};font-weight:${i === activePickIdx ? 700 : 400};">
        <span>${esc(c.w)}</span>
        <div class="prob-track"><div class="prob-fill" style="width:${c.p}%;opacity:${i === activePickIdx ? 1 : 0.45};"></div></div>
        <span style="text-align:right;">${c.p}%</span>
      </div>`
      )
      .join("");

    const phrase = seed.tokens.map((t) => t.w).join(" ");
    const chosen = seed.candidates[activePickIdx].w;
    document.getElementById("lstmSelectedOut").innerHTML =
      `Output → "${esc(phrase)} <span style="color:var(--accent);font-weight:700;">${esc(chosen)}</span>"`;
  }

  document.querySelectorAll("[data-lstm-seed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-lstm-seed]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeSeedIdx = Number(btn.dataset.lstmSeed);
      activePickIdx = 0;
      renderLstmLab();
    });
  });
  document.getElementById("lstmSampleBtn").addEventListener("click", () => {
    const len = LSTM_SEEDS[activeSeedIdx].candidates.length;
    activePickIdx = (activePickIdx + 1) % Math.min(3, len);
    renderLstmLab();
  });
  renderLstmLab();

  /* ------------------------------------------------------------------------
     9. RESUME LAB (Role Filter + Copy All Bullets)
     ------------------------------------------------------------------------ */
  let activeRoleView = "all";
  function renderResumeLab() {
    const grid = document.getElementById("resumeLabGrid");
    const additions = FLAGSHIP_PROJECTS.filter((p) => p.source === "github");
    grid.innerHTML = additions
      .map((p, idx) => {
        const dim = activeRoleView !== "all" && !p.roleFocus.includes(activeRoleView);
        const bulletsText = `${p.title}\n` + p.atsBullets.map((b) => `• ${b}`).join("\n");
        return `
          <article class="lab-card spotlight" style="${dim ? "opacity:0.42;" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span class="badge badge-amber">GitHub Addition #0${idx + 1}</span>
              ${dim ? `<span class="badge">Secondary</span>` : `<span class="badge badge-mint">High Fit</span>`}
            </div>
            <h4>${esc(p.title)}</h4>
            <div style="font-family:var(--font-mono);font-size:11px;color:var(--cyan);">${esc(p.tech.slice(0, 5).join(" · "))}</div>
            <div class="ats-bullet-box"><ul>${p.atsBullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
            <div class="lab-card-foot">
              <button class="btn btn-sm btn-primary" type="button" data-copy="${esc(bulletsText)}" data-label="ATS bullets">Copy Bullets</button>
              ${p.liveUrl ? `<a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live App ↗</a>` : ""}
              <a class="btn btn-sm btn-ghost" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
            </div>
          </article>`;
      })
      .join("");
  }
  document.querySelectorAll("[data-role-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-role-view]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeRoleView = btn.dataset.roleView;
      renderResumeLab();
    });
  });
  document.getElementById("copyAllBulletsBtn").addEventListener("click", () => {
    const allText = FLAGSHIP_PROJECTS.filter((p) => p.source === "github")
      .map((p) => `${p.title}\n` + p.atsBullets.map((b) => `• ${b}`).join("\n"))
      .join("\n\n");
    copyText(allText, "All 3 GitHub ATS project blocks");
  });
  renderResumeLab();

  /* ------------------------------------------------------------------------
     10. SKILLS MATRIX CROSS-HIGHLIGHT
     ------------------------------------------------------------------------ */
  let activeSkillCat = "all";
  function renderSkills() {
    const cloud = document.getElementById("skillsCloud");
    cloud.innerHTML = SKILLS.filter((s) => activeSkillCat === "all" || s.cat === activeSkillCat)
      .map(
        (s) => `
      <button class="skill-pill ${activeSkillName === s.name ? "active" : ""}" type="button" data-skill="${esc(s.name)}">
        <span class="skill-dot"></span>${esc(s.name)}
        ${s.projects.length ? `<span style="font-family:var(--font-mono);font-size:10px;opacity:0.65;">(${s.projects.length})</span>` : ""}
      </button>`
      )
      .join("");
  }
  document.querySelectorAll("[data-skill-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-skill-cat]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeSkillCat = btn.dataset.skillCat;
      renderSkills();
    });
  });
  function syncSkillBanner() {
    const banner = document.getElementById("activeSkillBanner");
    const txt = document.getElementById("activeSkillText");
    if (!banner || !txt) return;
    if (activeSkillName) {
      const obj = SKILLS.find((s) => s.name === activeSkillName);
      const count = obj ? obj.projects.length : 0;
      txt.textContent = `Filter: ${activeSkillName} (${count} match${count === 1 ? "" : "es"})`;
      banner.style.display = "inline-flex";
    } else {
      banner.style.display = "none";
    }
  }

  function clearSkillFilter() {
    activeSkillName = null;
    document.getElementById("clearSkillBtn").style.display = "none";
    document.getElementById("skillHint").querySelector("span").textContent =
      "Tip: Clicking a skill with a count jumps directly to matching projects on the Projects page.";
    syncSkillBanner();
    renderSkills();
    renderProjects();
  }

  document.getElementById("skillsCloud").addEventListener("click", (e) => {
    const pill = e.target.closest("[data-skill]");
    if (!pill) return;
    const name = pill.dataset.skill;
    activeSkillName = activeSkillName === name ? null : name;
    renderSkills();
    activeProjectFilter = "all";
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    renderProjects();
    syncSkillBanner();
    const hint = document.getElementById("skillHint");
    const clearBtn = document.getElementById("clearSkillBtn");
    if (activeSkillName) {
      const obj = SKILLS.find((s) => s.name === activeSkillName);
      const count = obj ? obj.projects.length : 0;
      hint.querySelector("span").innerHTML = count
        ? `Showing <strong>${count}</strong> project${count > 1 ? "s" : ""} using <strong>${esc(activeSkillName)}</strong>.`
        : `<strong>${esc(activeSkillName)}</strong> is in your core toolkit (explore GitHub repos).`;
      clearBtn.style.display = "inline-flex";
      if (count) {
        showToast(`Filtered Projects by ${activeSkillName}`);
        navigateTo("projects:flagship");
      }
    } else {
      clearSkillFilter();
    }
  });
  document.getElementById("clearSkillBtn").addEventListener("click", clearSkillFilter);
  const clearTop = document.getElementById("clearSkillTopBtn");
  if (clearTop) clearTop.addEventListener("click", clearSkillFilter);
  renderSkills();

  /* ------------------------------------------------------------------------
     11. CASE STUDY MODAL v2 (With Prev/Next & Keyboard Arrow Navigation)
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  let lastFocused = null;
  let currentModalIdx = -1;

  function renderBenchBars(rows) {
    return rows
      .map((r) => {
        const pct = Math.max(12, Math.min(100, ((r.auc - 0.84) / 0.035) * 100));
        return `
          <div class="bench-row">
            <span style="font-weight:${r.best ? 700 : 500};color:${r.best ? "var(--accent)" : "var(--text-secondary)"};">${esc(r.model)}</span>
            <div class="bench-track"><div class="bench-fill ${r.best ? "" : "alt"}" style="width:${pct.toFixed(1)}%;"></div></div>
            <span class="bench-val">${r.auc.toFixed(4)}</span>
          </div>
          <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--text-muted);margin:-6px 0 10px 0;">
            Bal Acc: ${r.balAcc.toFixed(4)} &bull; MCC: ${r.mcc.toFixed(4)} &bull; Brier: ${r.brier.toFixed(4)}
          </div>`;
      })
      .join("");
  }

  function buildInteractiveSection(p) {
    if (p.interactiveType === "aeropredict") {
      return `
        <div class="modal-section">
          <h4>Interactive 6-Model Benchmark (Verified ROC-AUC &bull; Actual Report Data)</h4>
          <div class="bench-box">
            <div class="bench-tabs">
              <button class="filter-btn active" type="button" data-bench-split="temporal">Chronological Temporal Holdout (30K)</button>
              <button class="filter-btn" type="button" data-bench-split="stratified">Stratified Holdout (24K)</button>
            </div>
            <div id="benchRows">${renderBenchBars(p.benchmarks.temporal)}</div>
          </div>
        </div>`;
    }
    if (p.interactiveType === "langgraph" || p.interactiveType === "lstm" || p.interactiveType === "fastapi") {
      const items = p.langgraphNodes || p.lstmStages || p.endpoints || [];
      const heading =
        p.interactiveType === "langgraph"
          ? "Interactive LangGraph StateGraph Tool Explorer"
          : p.interactiveType === "lstm"
          ? "Interactive Embedding–LSTM–Softmax Pipeline"
          : "Interactive REST API Endpoint Explorer";
      return `
        <div class="modal-section">
          <h4>${heading}</h4>
          <div class="arch-nodes" id="archNodes">
            ${items
              .map(
                (n, i) =>
                  `<button class="arch-node-btn ${i === 0 ? "active" : ""}" type="button" data-arch-idx="${i}">${esc(
                    n.label || `${n.method} ${n.path}`
                  )}</button>`
              )
              .join("")}
          </div>
          <div class="arch-detail" id="archDetail">${esc(items[0].detail || items[0].desc)}</div>
        </div>`;
    }
    if (p.interactiveType === "pipeline-ev") {
      return `
        <div class="modal-section">
          <h4>Evaluated Classification Models</h4>
          <div class="bench-box" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
            <div style="padding:10px 12px;border-radius:9px;background:var(--surface-solid);border:1px solid var(--border);font-size:12.5px;">Logistic Regression<div style="font-size:11px;color:var(--text-muted);">Linear Baseline</div></div>
            <div style="padding:10px 12px;border-radius:9px;background:var(--surface-solid);border:1px solid var(--border);font-size:12.5px;">Decision Tree<div style="font-size:11px;color:var(--text-muted);">Interpretable Baseline</div></div>
            <div style="padding:10px 12px;border-radius:9px;background:var(--surface-solid);border:1px solid var(--border);font-size:12.5px;">Random Forest<div style="font-size:11px;color:var(--text-muted);">Bagging Ensemble</div></div>
            <div style="padding:10px 12px;border-radius:9px;background:var(--accent-dim);border:1px solid var(--accent-border);font-size:12.5px;font-weight:700;color:var(--accent);">XGBoost (Selected)<div style="font-size:11px;color:var(--text);">96.52% Acc &bull; 0.9885 AUC</div></div>
          </div>
        </div>`;
    }
    return "";
  }

  function openProjectModal(projectId) {
    const idx = FLAGSHIP_PROJECTS.findIndex((item) => item.id === projectId);
    if (idx < 0) return;
    currentModalIdx = idx;
    const p = FLAGSHIP_PROJECTS[idx];
    const prevP = FLAGSHIP_PROJECTS[(idx - 1 + FLAGSHIP_PROJECTS.length) % FLAGSHIP_PROJECTS.length];
    const nextP = FLAGSHIP_PROJECTS[(idx + 1) % FLAGSHIP_PROJECTS.length];
    if (!projectModal.classList.contains("open")) lastFocused = document.activeElement;

    modalBody.innerHTML = `
      <div class="modal-hero">
        <img src="${esc(p.cover)}" alt="${esc(p.title)}">
        <div class="modal-hero-overlay">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="badge ${esc(p.sourceBadgeClass)}">${esc(p.sourceLabel)}</span>
            <span class="badge badge-cyan">${esc(p.category)}</span>
            <span class="badge">${idx + 1} / ${FLAGSHIP_PROJECTS.length}</span>
          </div>
          <h2 id="modalTitle">${esc(p.title)}</h2>
          <div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:8px;">
            ${p.liveUrl ? `<a class="btn btn-sm btn-primary" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live App ↗</a>` : ""}
            ${p.dashboardUrl ? `<a class="btn btn-sm" href="${esc(p.dashboardUrl)}" target="_blank" rel="noopener noreferrer">Live Dashboard ↗</a>` : ""}
            <a class="btn btn-sm" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">View GitHub Source ↗</a>
          </div>
        </div>
      </div>
      <div class="modal-content">
        <div class="modal-kpi-grid">
          ${p.kpis.map((k) => `<div class="modal-kpi"><span>${esc(k.label)}</span><strong>${esc(k.value)}</strong></div>`).join("")}
        </div>
        <div class="modal-section"><h4>Problem Statement</h4><p>${esc(p.problem)}</p></div>
        <div class="modal-section"><h4>Engineering Approach &amp; Implementation</h4><ul>${p.approach.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div>
        ${buildInteractiveSection(p)}
        ${
          p.artifacts?.length
            ? `<div class="modal-section"><h4>Real Project Artifacts &amp; Screenshots (Click to Zoom)</h4><div class="modal-artifacts">${p.artifacts
                .map((a) => `<figure class="artifact-thumb" data-lightbox="${esc(a.src)}" data-caption="${esc(a.caption)}"><img src="${esc(a.src)}" alt="${esc(a.caption)}" loading="lazy"><figcaption>${esc(a.caption)}</figcaption></figure>`)
                .join("")}</div></div>`
            : ""
        }
        <div class="modal-section" style="margin-bottom:0;"><h4>Technologies Used</h4><div class="tech-row" style="margin-bottom:0;">${p.tech.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}</div></div>
        <div class="modal-nav-foot">
          <button class="btn btn-sm btn-ghost" type="button" data-open-modal="${esc(prevP.id)}">← ${esc(prevP.title.split("—")[0].split("Using")[0].trim())}</button>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">Use ← / → keys</span>
          <button class="btn btn-sm btn-primary" type="button" data-open-modal="${esc(nextP.id)}">${esc(nextP.title.split("—")[0].split("Using")[0].trim())} →</button>
        </div>
      </div>`;

    if (p.interactiveType === "aeropredict") {
      modalBody.querySelectorAll("[data-bench-split]").forEach((btn) => {
        btn.addEventListener("click", () => {
          modalBody.querySelectorAll("[data-bench-split]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          document.getElementById("benchRows").innerHTML = renderBenchBars(p.benchmarks[btn.dataset.benchSplit]);
        });
      });
    }
    const archNodes = modalBody.querySelector("#archNodes");
    if (archNodes) {
      const items = p.langgraphNodes || p.lstmStages || p.endpoints || [];
      archNodes.addEventListener("click", (e) => {
        const b = e.target.closest("[data-arch-idx]");
        if (!b) return;
        const i = Number(b.dataset.archIdx);
        archNodes.querySelectorAll(".arch-node-btn").forEach((el) => el.classList.remove("active"));
        b.classList.add("active");
        modalBody.querySelector("#archDetail").textContent = items[i]?.detail || items[i]?.desc || "";
      });
    }

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.getElementById("projectModalPanel").scrollTop = 0;
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }

  function closeModal(modalEl) {
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open")) document.body.style.overflow = "";
    if (modalEl === projectModal) currentModalIdx = -1;
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  document.getElementById("modalClose").addEventListener("click", () => closeModal(projectModal));
  projectModal.addEventListener("click", (e) => { if (e.target === projectModal) closeModal(projectModal); });

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-modal]");
    if (openBtn) { e.preventDefault(); openProjectModal(openBtn.dataset.openModal); return; }
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) { e.preventDefault(); copyText(copyBtn.dataset.copy, copyBtn.dataset.label || "Text"); return; }
    const lb = e.target.closest("[data-lightbox]");
    if (lb) openLightbox(lb.dataset.lightbox, lb.dataset.caption || "");
  });

  /* ------------------------------------------------------------------------
     12. LIGHTBOX
     ------------------------------------------------------------------------ */
  const lightboxModal = document.getElementById("lightboxModal");
  function openLightbox(src, caption) {
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxCap").textContent = caption;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  document.getElementById("lightboxClose").addEventListener("click", () => closeModal(lightboxModal));
  lightboxModal.addEventListener("click", (e) => { if (e.target === lightboxModal) closeModal(lightboxModal); });

  /* ------------------------------------------------------------------------
     13. LIVE GITHUB EXPLORER + LANGUAGE BREAKDOWN STACKED BAR
     ------------------------------------------------------------------------ */
  let reposData = [...FALLBACK_REPOS];
  let repoCat = "all";
  let repoSearchTerm = "";
  let repoSortMode = "updated";

  function getRepoCategory(repo) {
    const en = REPO_ENRICH[repo.name];
    if (en) return en.cat;
    const text = `${repo.name} ${repo.description || ""}`.toLowerCase();
    if (/langgraph|rag|genai|llm|chat|gpt|text-gen|assistant/.test(text)) return "genai";
    if (/sql|eda|analysis|dashboard|powerbi|churn|netflix|sales/.test(text)) return "analytics";
    if (/fastapi|streamlit|feedback|web|app|api/.test(text)) return "apps";
    return "ml";
  }

  function renderLangChart() {
    const counts = {};
    reposData.forEach((r) => {
      const en = REPO_ENRICH[r.name];
      const lang = r.language || (en && r.name.includes("Dashboard") ? "Power BI" : r.name.includes("SQL") ? "SQL" : "Other / Docs");
      counts[lang] = (counts[lang] || 0) + 1;
    });
    const total = reposData.length || 1;
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    document.getElementById("langTotalLabel").textContent = `${total} OWNED REPOS`;
    document.getElementById("langBar").innerHTML = sorted
      .map(([lang, n]) => {
        const pct = ((n / total) * 100).toFixed(1);
        const col = LANG_COLORS[lang] || "#64748b";
        return `<div class="lang-bar-seg" style="width:${pct}%;background:${col};" title="${esc(lang)}: ${n} repos (${pct}%)"></div>`;
      })
      .join("");
    document.getElementById("langLegend").innerHTML = sorted
      .map(([lang, n]) => {
        const pct = Math.round((n / total) * 100);
        const col = LANG_COLORS[lang] || "#64748b";
        return `<span><i class="lang-dot" style="background:${col};margin-right:0;"></i>${esc(lang)} <strong>${pct}%</strong> (${n})</span>`;
      })
      .join("");
  }

  function renderRepos() {
    renderLangChart();
    const grid = document.getElementById("reposGrid");
    let list = reposData.map((r) => {
      const en = REPO_ENRICH[r.name] || {};
      return { ...r, cat: getRepoCategory(r), descText: en.desc || r.description || "Open-source Data Science / AI repository.", live: en.live || "", dashboard: en.dashboard || "" };
    });
    if (repoCat !== "all") list = list.filter((r) => r.cat === repoCat);
    if (repoSearchTerm.trim()) {
      const q = repoSearchTerm.toLowerCase();
      list = list.filter((r) => r.name.toLowerCase().includes(q) || r.descText.toLowerCase().includes(q) || (r.language || "").toLowerCase().includes(q));
    }
    if (repoSortMode === "stars") list.sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0));
    else if (repoSortMode === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:34px;color:var(--text-muted);background:var(--surface);border:1px solid var(--border);border-radius:14px;">No repositories match "<strong>${esc(repoSearchTerm)}</strong>".</div>`;
      return;
    }

    grid.innerHTML = list
      .map((r) => {
        const lang = r.language || "Other / Docs";
        const color = LANG_COLORS[lang] || "#10f0a0";
        return `
          <article class="repo-card spotlight">
            <div class="repo-head">
              <a class="repo-name" href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>
              ${r.stargazers_count > 0 ? `<span class="badge badge-amber" style="flex-shrink:0;">★ ${r.stargazers_count}</span>` : ""}
            </div>
            <p class="repo-desc">${esc(r.descText)}</p>
            <div class="repo-links">
              <a class="btn btn-xs" href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">Code ↗</a>
              ${r.live ? `<a class="btn btn-xs btn-primary" href="${esc(r.live)}" target="_blank" rel="noopener noreferrer">Live App ↗</a>` : ""}
              ${r.dashboard ? `<a class="btn btn-xs btn-ghost" href="${esc(r.dashboard)}" target="_blank" rel="noopener noreferrer">Pages ↗</a>` : ""}
            </div>
            <div class="repo-meta">
              <span><span class="lang-dot" style="background:${color};"></span>${esc(lang)}</span>
              <span>${formatDate(r.updated_at)}</span>
            </div>
          </article>`;
      })
      .join("");
  }

  async function syncGitHub(manual = false) {
    const status = document.getElementById("ghSyncStatus");
    const refreshBtn = document.getElementById("ghRefreshBtn");
    if (manual) { refreshBtn.disabled = true; refreshBtn.textContent = "Syncing..."; }
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`)
      ]);
      if (!reposRes.ok) throw new Error(`HTTP ${reposRes.status}`);
      const repos = await reposRes.json();
      const owned = repos.filter((r) => !r.fork);
      if (owned.length) {
        reposData = owned;
        renderRepos();
        status.textContent = `• Live Synced (${owned.length} owned repos)`;
      }
      if (userRes.ok) {
        const user = await userRes.json();
        if (typeof user.public_repos === "number") {
          const heroCount = document.getElementById("heroRepoCount");
          const metricCount = document.getElementById("metricRepoCount");
          if (heroCount) heroCount.innerHTML = `${user.public_repos} <span>public</span>`;
          if (metricCount) {
            metricCount.dataset.count = String(user.public_repos);
            metricCount.textContent = String(user.public_repos);
          }
        }
      }
      if (manual) showToast(`Synced ${owned.length} live repositories from GitHub`);
    } catch {
      status.textContent = `• Verified Snapshot (${reposData.length} owned repos)`;
      if (manual) showToast("Using verified cached snapshot");
    } finally {
      if (manual) { refreshBtn.disabled = false; refreshBtn.textContent = "↻ Sync Live"; }
    }
  }

  document.getElementById("repoSearch").addEventListener("input", (e) => { repoSearchTerm = e.target.value; renderRepos(); });
  document.getElementById("repoSort").addEventListener("change", (e) => { repoSortMode = e.target.value; renderRepos(); });
  document.querySelectorAll("[data-repo-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-repo-cat]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      repoCat = btn.dataset.repoCat;
      renderRepos();
    });
  });
  document.getElementById("ghRefreshBtn").addEventListener("click", () => syncGitHub(true));
  renderRepos();
  syncGitHub(false);

  /* ------------------------------------------------------------------------
     14. COMMAND PALETTE (Ctrl+K)
     ------------------------------------------------------------------------ */
  const cmdModal = document.getElementById("cmdModal");
  const cmdInput = document.getElementById("cmdInput");
  const cmdResults = document.getElementById("cmdResults");

  const CMD_ITEMS = [
    { label: "Page: Home", cat: "PAGE", action: () => navigateTo("home") },
    { label: "Page: Projects (Flagship Case Studies)", cat: "PAGE", action: () => navigateTo("projects:flagship") },
    { label: "Page: Projects → Resume Lab (+3 GitHub)", cat: "PAGE", action: () => navigateTo("projects:resume-lab") },
    { label: "Page: Projects → Real Screenshots", cat: "PAGE", action: () => navigateTo("projects:screenshots") },
    { label: "Page: Interactive ML Playground", cat: "PAGE", action: () => navigateTo("playground") },
    { label: "Page: Skills & ML Workflow", cat: "PAGE", action: () => navigateTo("skills") },
    { label: "Page: Academic & Certifications", cat: "PAGE", action: () => navigateTo("academic") },
    { label: "Page: Live GitHub Explorer", cat: "PAGE", action: () => navigateTo("github") },
    { label: "Page: Contact & vCard", cat: "PAGE", action: () => navigateTo("contact") },
    { label: "Live App: LangGraph Voice & RAG Chatbot", cat: "LIVE APP", action: () => window.open("https://langgraph-ai-chatbot-siddhesh.streamlit.app/", "_blank", "noopener") },
    { label: "Live App: EV Battery Failure Predictor", cat: "LIVE APP", action: () => window.open("https://ev-battery-failure-predictor.streamlit.app/", "_blank", "noopener") },
    { label: "Live Dashboard: EV Battery Analytics (Pages)", cat: "LIVE APP", action: () => window.open("https://siddhesh45687.github.io/EV_Battery_Failure_Prediction/", "_blank", "noopener") },
    { label: "Live App: Stroke Health Risk Predictor", cat: "LIVE APP", action: () => window.open("https://stroke-risk-prediction-fpaah3sljgcot99nxuy9wm.streamlit.app/", "_blank", "noopener") },
    { label: "Open Interactive Hero Terminal", cat: "ACTION", action: () => { navigateTo("home"); activateHeroTab("terminal"); } },
    { label: "Open Enhanced Resume (+3 GitHub Projects)", cat: "RESUME", action: () => window.open("resume-enhanced.html", "_blank", "noopener") },
    { label: "Open Original Resume (Clickable Links)", cat: "RESUME", action: () => window.open("resume.html", "_blank", "noopener") },
    ...FLAGSHIP_PROJECTS.map((p) => ({ label: `Case Study: ${p.title}`, cat: "PROJECT", action: () => openProjectModal(p.id) })),
    { label: "Download Contact vCard (.vcf)", cat: "ACTION", action: () => document.getElementById("downloadVcardBtn").click() },
    { label: "Copy Portfolio URL", cat: "ACTION", action: () => copyText(SITE_URL, "Portfolio URL") },
    { label: "Copy Email (siddheshmange4@gmail.com)", cat: "ACTION", action: () => copyText("siddheshmange4@gmail.com", "Email") },
    { label: "Copy Phone (+91 9137863373)", cat: "ACTION", action: () => copyText("+91 9137863373", "Phone number") },
    { label: "Toggle Light / Dark Theme", cat: "PREF", action: () => themeToggle.click() }
  ];

  let cmdSelectedIdx = 0;
  let cmdFiltered = CMD_ITEMS;
  let cmdTriggerEl = null;

  function updateCmdSelection(nextIdx, scroll = false) {
    const items = cmdResults.querySelectorAll(".cmd-item");
    if (!items.length) return;
    cmdSelectedIdx = (nextIdx + items.length) % items.length;
    items.forEach((el, i) => el.classList.toggle("selected", i === cmdSelectedIdx));
    if (scroll && items[cmdSelectedIdx]) items[cmdSelectedIdx].scrollIntoView({ block: "nearest" });
  }

  function runSelectedCmd() {
    const item = cmdFiltered[cmdSelectedIdx];
    if (!item) return;
    closeModal(cmdModal);
    item.action();
  }

  function renderCmd(query = "") {
    const q = query.trim().toLowerCase();
    cmdFiltered = q ? CMD_ITEMS.filter((i) => i.label.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q)) : CMD_ITEMS;
    cmdSelectedIdx = 0;
    cmdResults.innerHTML = cmdFiltered.length
      ? cmdFiltered.map((item, idx) => `<button class="cmd-item ${idx === 0 ? "selected" : ""}" type="button" data-cmd-pos="${idx}"><span>${esc(item.label)}</span><span class="cmd-item-cat">${esc(item.cat)}</span></button>`).join("")
      : `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">No matching commands.</div>`;
  }
  function openCmd(preset = "") {
    cmdTriggerEl = document.activeElement;
    cmdInput.value = preset;
    renderCmd(preset);
    cmdModal.classList.add("open");
    cmdModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => cmdInput.focus(), 40);
  }
  document.getElementById("cmdBtn").addEventListener("click", () => openCmd(""));
  const heroLiveBtn = document.getElementById("heroLiveBtn");
  if (heroLiveBtn) heroLiveBtn.addEventListener("click", () => openCmd("LIVE APP"));
  document.getElementById("cmdClose").addEventListener("click", () => {
    closeModal(cmdModal);
    if (cmdTriggerEl && typeof cmdTriggerEl.focus === "function") cmdTriggerEl.focus();
  });
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) {
      closeModal(cmdModal);
      if (cmdTriggerEl && typeof cmdTriggerEl.focus === "function") cmdTriggerEl.focus();
    }
  });
  cmdInput.addEventListener("input", () => renderCmd(cmdInput.value));
  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); updateCmdSelection(cmdSelectedIdx + 1, true); }
    else if (e.key === "ArrowUp") { e.preventDefault(); updateCmdSelection(cmdSelectedIdx - 1, true); }
    else if (e.key === "Enter") { e.preventDefault(); runSelectedCmd(); }
  });
  cmdResults.addEventListener("mousemove", (e) => {
    const btn = e.target.closest("[data-cmd-pos]");
    if (!btn) return;
    const pos = Number(btn.dataset.cmdPos);
    if (pos !== cmdSelectedIdx) updateCmdSelection(pos, false);
  });
  cmdResults.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-pos]");
    if (!btn) return;
    cmdSelectedIdx = Number(btn.dataset.cmdPos);
    runSelectedCmd();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal.classList.contains("open")) {
        closeModal(cmdModal);
        if (cmdTriggerEl && typeof cmdTriggerEl.focus === "function") cmdTriggerEl.focus();
      } else openCmd("");
      return;
    }
    if (e.key === "Escape") {
      [lightboxModal, cmdModal, projectModal].forEach((m) => { if (m.classList.contains("open")) closeModal(m); });
      closeSlidesDrawer(true);
      return;
    }
    const inEditable = e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName);
    const modalOpen = Boolean(document.querySelector(".modal-backdrop.open"));
    if (projectModal.classList.contains("open") && currentModalIdx >= 0) {
      if (e.key === "ArrowRight") openProjectModal(FLAGSHIP_PROJECTS[(currentModalIdx + 1) % FLAGSHIP_PROJECTS.length].id);
      if (e.key === "ArrowLeft") openProjectModal(FLAGSHIP_PROJECTS[(currentModalIdx - 1 + FLAGSHIP_PROJECTS.length) % FLAGSHIP_PROJECTS.length].id);
    } else if (!inEditable && !modalOpen && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (e.key === "ArrowRight") stepSlide(1);
      else if (e.key === "ArrowLeft") stepSlide(-1);
      else if (/^[1-7]$/.test(e.key)) {
        const target = VALID_PAGES[Number(e.key) - 1];
        if (target) navigateTo(target, true);
      }
    }
  });

  /* ------------------------------------------------------------------------
     15. CONTACT FORM (INSTANT EMAIL NOTIFY + WHATSAPP) + VCARD DOWNLOAD
     ------------------------------------------------------------------------ */
  const CONTACT_EMAIL = "siddheshmange4@gmail.com";
  const CONTACT_PHONE = "919137863373";
  const WEB3FORMS_ACCESS_KEY = ""; // Optional: paste free key from https://web3forms.com/ for 99.99% instant delivery
  const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
  const contactForm = document.getElementById("contactForm");
  const cfSubmitBtn = document.getElementById("cfSubmitBtn");
  const cfSubmitText = document.getElementById("cfSubmitText");
  const openMailClientBtn = document.getElementById("openMailClientBtn");
  const formStatus = document.getElementById("formStatus");
  const formNote = document.getElementById("formNote");
  const msgLead = document.getElementById("msgLead");
  let msgChannel = "email";

  function buildPayload() {
    return {
      name: document.getElementById("cfName").value.trim(),
      email: document.getElementById("cfEmail").value.trim(),
      topic: document.getElementById("cfTopic").value,
      message: document.getElementById("cfMessage").value.trim(),
      honey: (document.getElementById("cfHoney") || { value: "" }).value.trim()
    };
  }

  function validatePayload(p) {
    if (!p.name || !p.email || !p.message) {
      showToast("Please fill in your name, email ID, and message");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) {
      showToast("Please enter a valid email address");
      return false;
    }
    return true;
  }

  function buildMailtoUrl(p) {
    const subject = `[Portfolio] ${p.topic} — from ${p.name} (${p.email})`;
    const body = `Hi Siddhesh,\n\n${p.message}\n\n---\nSender Name: ${p.name}\nSender Email: ${p.email}\nTopic: ${p.topic}\nSent from: ${SITE_URL}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function buildWhatsAppUrl(p) {
    const text = `Hi Siddhesh,\n\n*Topic:* ${p.topic}\n*From:* ${p.name}\n*Email:* ${p.email}\n\n${p.message}\n\n_(Sent via ${SITE_URL})_`;
    return `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(text)}`;
  }

  function setFormStatus(type, html) {
    formStatus.className = `form-status ${type}`;
    formStatus.innerHTML = html;
    formStatus.hidden = false;
  }

  function setMsgChannel(ch) {
    msgChannel = ch === "whatsapp" ? "whatsapp" : "email";
    document.querySelectorAll("#msgChannelTabs .channel-tab").forEach((b) => {
      const act = b.dataset.channel === msgChannel;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });
    if (msgChannel === "whatsapp") {
      cfSubmitBtn.classList.remove("btn-primary");
      cfSubmitBtn.classList.add("btn-whatsapp");
      cfSubmitText.textContent = "Send on WhatsApp ↗";
      openMailClientBtn.style.display = "none";
      msgLead.innerHTML = "Opens a pre-filled <strong>WhatsApp</strong> chat with Siddhesh including your <strong>name &amp; email ID</strong> right inside the message.";
      formNote.innerHTML = "WhatsApp sends directly to <strong>+91 9137863373</strong> with your email ID so Siddhesh knows who messaged him.";
    } else {
      cfSubmitBtn.classList.remove("btn-whatsapp");
      cfSubmitBtn.classList.add("btn-primary");
      cfSubmitText.textContent = "Send & Notify Siddhesh";
      openMailClientBtn.style.display = "";
      msgLead.innerHTML = "Sends directly to Siddhesh's inbox with your <strong>name &amp; email ID</strong> so he gets notified and can reply straight to you — or switch to <strong>WhatsApp</strong>.";
      formNote.innerHTML = `Instant notification emails go directly to <strong>${CONTACT_EMAIL}</strong> with your email ID attached as Reply-To.`;
    }
    formStatus.hidden = true;
  }

  document.querySelectorAll("#msgChannelTabs .channel-tab").forEach((btn) => {
    btn.addEventListener("click", () => setMsgChannel(btn.dataset.channel));
  });

  openMailClientBtn.addEventListener("click", () => {
    const p = buildPayload();
    if (!validatePayload(p)) return;
    window.location.href = buildMailtoUrl(p);
    showToast("Launching your email app with your details");
  });

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const p = buildPayload();
    if (p.honey) return;
    if (!validatePayload(p)) return;

    if (msgChannel === "whatsapp") {
      const waUrl = buildWhatsAppUrl(p);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setFormStatus(
        "success",
        `<strong>WhatsApp draft opened!</strong> Click Send inside WhatsApp to notify Siddhesh immediately.` +
          `<div class="receipt-meta">From: ${esc(p.name)} &lt;${esc(p.email)}&gt;<br>Topic: ${esc(p.topic)}</div>`
      );
      showToast("Opening WhatsApp with your message & email ID");
      return;
    }

    const origText = cfSubmitText.textContent;
    cfSubmitBtn.disabled = true;
    cfSubmitText.textContent = "Sending...";
    setFormStatus("", "Delivering your message &amp; email ID to Siddhesh...");

    let sentAt = "";
    try {
      sentAt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short"
      }).format(new Date()) + " IST";
    } catch {
      sentAt = new Date().toISOString();
    }

    const controller = new AbortController();
    const timerId = setTimeout(() => controller.abort(), 12000);
    try {
      const useWeb3 = Boolean(WEB3FORMS_ACCESS_KEY.trim());
      const endpoint = useWeb3 ? "https://api.web3forms.com/submit" : FORMSUBMIT_URL;
      const payload = useWeb3
        ? {
            access_key: WEB3FORMS_ACCESS_KEY.trim(),
            name: p.name,
            email: p.email,
            replyto: p.email,
            subject: `[Portfolio] ${p.topic} — from ${p.name} (${p.email})`,
            from_name: `${p.name} (Portfolio)`,
            message: `Sender Name: ${p.name}\nSender Email ID: ${p.email}\nTopic: ${p.topic}\nSent At: ${sentAt}\nSource: ${SITE_URL}\n\n${p.message}`
          }
        : {
            name: p.name,
            email: p.email,
            "Sender Email ID": p.email,
            topic: p.topic,
            message: p.message,
            "Sent At (IST)": sentAt,
            Source: SITE_URL,
            _replyto: p.email,
            _subject: `[Portfolio] ${p.topic} — from ${p.name} (${p.email})`,
            _template: "table",
            _captcha: "false",
            _honey: ""
          };
      const res = await fetch(endpoint, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      const msg = String(data.message || "").toLowerCase();

      if (res.ok && (data.success === "true" || data.success === true)) {
        setFormStatus(
          "success",
          `<strong>Message sent &amp; notification delivered!</strong> Siddhesh received your message at <strong>${CONTACT_EMAIL}</strong> and can reply directly to <strong>${esc(p.email)}</strong>.` +
            `<div class="receipt-meta">From: ${esc(p.name)} &lt;${esc(p.email)}&gt;<br>Topic: ${esc(p.topic)}<br>Time: ${esc(sentAt)}</div>`
        );
        contactForm.reset();
        showToast("Message delivered to Siddhesh's inbox!");
      } else if (msg.includes("activat") || msg.includes("confirm")) {
        setFormStatus(
          "warning",
          `<strong>One-time activation pending:</strong> FormSubmit sent an activation link to <strong>${CONTACT_EMAIL}</strong>. Once Siddhesh clicks it, all future messages arrive automatically. Meanwhile, send instantly below:` +
            `<div class="form-status-actions">` +
            `<a class="btn btn-xs btn-primary" href="${esc(buildMailtoUrl(p))}">Open Email App</a>` +
            `<a class="btn btn-xs btn-whatsapp" href="${esc(buildWhatsAppUrl(p))}" target="_blank" rel="noopener noreferrer">Send on WhatsApp ↗</a>` +
            `</div>`
        );
        showToast("Check email for one-time FormSubmit activation");
      } else {
        throw new Error(data.message || `HTTP ${res.status}`);
      }
    } catch (err) {
      const timedOut = err && err.name === "AbortError";
      setFormStatus(
        "error",
        `<strong>${timedOut ? "Email relay timed out." : "Direct delivery couldn't finish right now."}</strong> Send your exact message (with your email ID included) in one click:` +
          `<div class="form-status-actions">` +
          `<a class="btn btn-xs btn-primary" href="${esc(buildMailtoUrl(p))}">Open Email App</a>` +
          `<a class="btn btn-xs btn-whatsapp" href="${esc(buildWhatsAppUrl(p))}" target="_blank" rel="noopener noreferrer">Send on WhatsApp ↗</a>` +
          `</div>`
      );
      showToast("Use Email App or WhatsApp fallback below");
    } finally {
      clearTimeout(timerId);
      cfSubmitBtn.disabled = false;
      cfSubmitText.textContent = origText;
    }
  });

  document.getElementById("copyMsgBtn").addEventListener("click", () => {
    const p = buildPayload();
    if (!p.message) return showToast("Write a short message first before copying");
    copyText(
      `To: ${CONTACT_EMAIL} (or WhatsApp +91 9137863373)\nSubject: ${p.topic} — from ${p.name || "Visitor"}\nFrom Email: ${p.email || "Not provided"}\n\n${p.message}`,
      "Formatted message"
    );
  });

  document.getElementById("downloadVcardBtn").addEventListener("click", () => {
    const vcf = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Mange;Siddhesh;;;",
      "FN:Siddhesh Mange",
      "TITLE:Data Science & AI Engineer (B.Sc. DS & AI)",
      "EMAIL;TYPE=INTERNET:siddheshmange4@gmail.com",
      "TEL;TYPE=CELL:+919137863373",
      "URL:https://siddhesh45687.github.io/",
      "NOTE:GitHub: https://github.com/Siddhesh45687 | LinkedIn: https://www.linkedin.com/in/siddheshmange/ | CGPA 9.36/10",
      "END:VCARD"
    ].join("\r\n");
    const blob = new Blob([vcf], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Siddhesh_Mange.vcf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded Siddhesh_Mange.vcf");
  });

  /* ------------------------------------------------------------------------
     16. TOP-RIGHT SLIDES DRAWER, STEPPERS, PROGRESS BAR & INITIAL ROUTE
     ------------------------------------------------------------------------ */
  const slidesDrawer = document.getElementById("slidesDrawer");
  document.getElementById("slidesToggle").addEventListener("click", () => {
    if (slidesDrawer.classList.contains("open")) closeSlidesDrawer(true);
    else openSlidesDrawer();
  });
  document.getElementById("slidesClose").addEventListener("click", () => closeSlidesDrawer(true));
  slidesDrawer.addEventListener("click", (e) => { if (e.target === slidesDrawer) closeSlidesDrawer(true); });

  document.getElementById("prevSlideBtn").addEventListener("click", () => stepSlide(-1));
  document.getElementById("nextSlideBtn").addEventListener("click", () => stepSlide(1));
  document.getElementById("drawerPrevBtn").addEventListener("click", () => stepSlide(-1));
  document.getElementById("drawerNextBtn").addEventListener("click", () => stepSlide(1));

  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    backToTop.classList.toggle("show", y > 360);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = docH > 0 ? `${Math.min(100, (y / docH) * 100)}%` : "0%";
  }, { passive: true });

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.getElementById("year").textContent = String(new Date().getFullYear());

  // Always land every visitor on Slide 01 (Home) at the very top on initial load
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (window.location.hash && window.location.hash !== "#/home") {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}#/home`);
  }
  navigateTo("home", false);

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      if (isNaN(target)) return;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 900);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = decimals ? target.toFixed(decimals) : String(Math.round(target));
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.35 });
  document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

  /* ------------------------------------------------------------------------
     17. INTERACTIVE NEURAL CONSTELLATION CANVAS (HiDPI + Auto-Pause)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("neuralCanvas");
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, pts = [], rafId = null;
    const mouse = { x: -999, y: -999 };
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(58, Math.max(24, Math.floor((w * h) / 22000)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.32, vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.6 + 1.1
      }));
    }
    canvas.parentElement.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => { mouse.x = -999; mouse.y = -999; });
    function frame() {
      if (currentPage !== "home" || document.hidden) { rafId = null; return; }
      ctx.clearRect(0, 0, w, h);
      const isLight = root.getAttribute("data-theme") === "light";
      const dotColor = isLight ? "rgba(5, 150, 105, 0.5)" : "rgba(16, 240, 160, 0.58)";
      const lineRGB = isLight ? "5, 150, 105" : "56, 189, 248";
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) {
            ctx.strokeStyle = `rgba(${lineRGB}, ${((1 - d / 140) * 0.16).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 170) {
          ctx.strokeStyle = `rgba(16, 240, 160, ${((1 - md / 170) * 0.3).toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = dotColor;
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
      rafId = requestAnimationFrame(frame);
    }
    startNeuralLoop = () => {
      if (rafId === null && currentPage === "home" && !document.hidden) {
        resize();
        rafId = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) startNeuralLoop(); });
    resize();
    window.addEventListener("resize", () => { if (currentPage === "home") resize(); });
    if (currentPage === "home") rafId = requestAnimationFrame(frame);
  }
})();
