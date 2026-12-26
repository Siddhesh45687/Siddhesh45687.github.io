/* ==========================================================================
   SIDDHESH MANGE — Interactive Portfolio Engine
   Live GitHub Sync · Case Study Modals · Command Palette · Skill Cross-Filter
   ========================================================================== */

(() => {
  "use strict";

  const GITHUB_USER = "Siddhesh45687";

  /* ------------------------------------------------------------------------
     1. VERIFIED FLAGSHIP PROJECTS (3 Resume + 3 Fetched from GitHub)
     ------------------------------------------------------------------------ */
  const FLAGSHIP_PROJECTS = [
    {
      id: "langgraph-rag-chatbot",
      source: "github",
      sourceLabel: "Added from GitHub",
      sourceBadgeClass: "badge-amber",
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
        {
          id: "stategraph",
          label: "StateGraph Core",
          detail:
            "Cyclic LangGraph orchestrator alternating between chat_node (Gemini 2.5 Flash) and tools via tools_condition until a grounded answer is ready. Runs are tagged in LangSmith with thread_id and run_name='chat_turn'."
        },
        {
          id: "rag_tool",
          label: "rag_tool (PDF)",
          detail:
            "Splits uploaded PDFs, generates embeddings with models/gemini-embedding-001, and persists per-thread FAISS indexes under rag_store/ with an automatic NumPy cosine-similarity fallback."
        },
        {
          id: "web_search",
          label: "web_search",
          detail:
            "Queries live web information via ddgs with a DuckDuckGo Instant Answer API fallback so answers stay grounded on current facts."
        },
        {
          id: "get_stock_price",
          label: "get_stock_price",
          detail:
            "Fetches real-time market quotes from Alpha Vantage (GLOBAL_QUOTE) inside the agent loop when users ask financial questions."
        },
        {
          id: "calculator",
          label: "calculator",
          detail:
            "Deterministic arithmetic tool (add, sub, mul, div) with zero-division validation so numerical steps avoid LLM hallucination."
        },
        {
          id: "voice",
          label: "Voice Engine",
          detail:
            "Captures voice via st.audio_input, transcribes via Gemini multimodal audio (SpeechRecognition fallback), executes app commands ('New chat', 'Summarize PDF'), and returns WAV speech."
        }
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
        {
          method: "POST",
          path: "/predict",
          desc: "Validates applicant demographics, lifestyle, and city-tier features through Pydantic v2 schemas and invokes the serialized Scikit-learn RandomForest + ColumnTransformer pipeline to return the predicted insurance premium category."
        },
        {
          method: "POST",
          path: "/create",
          desc: "Creates a validated patient record, computes BMI and clinical verdict automatically via @computed_field, checks duplicate IDs with HTTPException(400), and persists to patients.json."
        },
        {
          method: "GET",
          path: "/patient/{id}",
          desc: "Retrieves an individual patient record with typed path validation and clean 404 JSON error responses when missing."
        },
        {
          method: "PUT / DELETE",
          path: "/edit & /delete",
          desc: "Supports partial updates with re-validation of derived BMI fields and safe deletion against the JSON store."
        }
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
      artifacts: [
        { src: "assets/stroke-app.png", caption: "Stroke Health Prediction EDA Dashboard — 5,110 Patient Records" }
      ]
    },
    {
      id: "next-word-lstm",
      source: "resume",
      sourceLabel: "Resume Project",
      sourceBadgeClass: "badge-mint",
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

  /* ------------------------------------------------------------------------
     2. SKILLS MATRIX (Mapped to Flagship Project IDs for Cross-Highlighting)
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     3. VERIFIED NON-FORK GITHUB REPOS (Fallback + Enriched Descriptions)
     ------------------------------------------------------------------------ */
  const REPO_ENRICH = {
    LangGraph_AI_Chatbot: {
      cat: "genai",
      desc: "Stateful LangGraph multi-utility AI assistant with Gemini 2.5 Flash, per-thread FAISS PDF RAG, SQLite history, 4 tools, and voice I/O.",
      live: "https://langgraph-ai-chatbot-siddhesh.streamlit.app/"
    },
    Airflight_delayed_predictior: {
      cat: "ml",
      desc: "AeroPredict AI — 150K Indian flights delay prediction with Optuna LightGBM/XGBoost, SHAP, drift monitoring & 10-page Streamlit UI."
    },
    "GenAI-Learning-Journey": {
      cat: "genai",
      desc: "Structured notebooks exploring Generative AI, prompting, embeddings, and modern LLM application patterns."
    },
    "fastapi-pydantic-ml": {
      cat: "apps",
      desc: "Pydantic v2 validation, full CRUD Patient Management REST API, and Random Forest insurance prediction API with Streamlit client."
    },
    "TRAVIS-AI-Assistant": {
      cat: "genai",
      desc: "Futuristic Windows personal AI desktop voice assistant built with Python, Gemini integration, telemetry UI, and desktop automation."
    },
    EV_Battery_Failure_Prediction: {
      cat: "ml",
      desc: "XGBoost + SMOTE EV battery failure classifier (96.52% acc, 0.9885 ROC-AUC) with live Streamlit app & GitHub Pages dashboard.",
      live: "https://ev-battery-failure-predictor.streamlit.app/",
      dashboard: "https://siddhesh45687.github.io/EV_Battery_Failure_Prediction/"
    },
    Siddhesh45687: {
      cat: "apps",
      desc: "GitHub profile README featuring project highlights, tech badges, LeetCode stats, and live analytics."
    },
    chatbot: {
      cat: "genai",
      desc: "Conversational Streamlit chatbot built with OpenAI GPT-3.5 API integration."
    },
    "Streamlit-Learning-Projects": {
      cat: "apps",
      desc: "Interactive multi-day Streamlit exercises covering layouts, widgets, CSV upload analytics dashboards, and data visualization."
    },
    "Student-Feedback-System": {
      cat: "apps",
      desc: "Python-based student feedback collection and management application."
    },
    "stroke-risk-prediction": {
      cat: "ml",
      desc: "Clinical stroke prediction pipeline (90.7% recall/F1 on stroke class) using median BMI imputation, SMOTE & Streamlit Cloud.",
      live: "https://stroke-risk-prediction-fpaah3sljgcot99nxuy9wm.streamlit.app/"
    },
    "fastapi-demo-project": {
      cat: "apps",
      desc: "FastAPI starter REST API setup demonstrating routing, schemas, and ML backend patterns."
    },
    "Mental-Health-Prediction": {
      cat: "ml",
      desc: "Teen depression level classifier on 1,200+ behavioral records comparing 4 ML models; XGBoost reached 99.58% accuracy."
    },
    "Mobile-Data-Sales-Dashboard": {
      cat: "analytics",
      desc: "Interactive Power BI & DAX dashboard analyzing 769M total Motorola mobile sales, 19K units, 4K transactions, and city trends."
    },
    "The-Grand-Complete-Data-Science-Materials": {
      cat: "analytics",
      desc: "Curated study repository of data science notes, math foundations, and machine learning resources."
    },
    CreditScorePredict: {
      cat: "ml",
      desc: "Loan default & credit score classifier on 1,500 records using log transforms, StandardScaler, and model benchmarking."
    },
    "Classification-of-Cats-and-Dogs": {
      cat: "ml",
      desc: "TensorFlow/Keras CNN binary image classifier using Batch Normalization, Dropout, and OpenCV preprocessing."
    },
    "SQL-Hospital-Assignment": {
      cat: "analytics",
      desc: "Structured SQL analytics assignment covering relational querying, joins, aggregations, and hospital KPI reporting."
    },
    "Text-Generator": {
      cat: "genai",
      desc: "Next-word prediction deep learning model using tokenization, Embedding, LSTM, and Softmax in TensorFlow/Keras."
    },
    "Netflix-Data-Analysis": {
      cat: "analytics",
      desc: "Exploratory data analysis uncovering Netflix catalog growth, genre splits, release patterns, and regional trends."
    },
    EDA_Automobile_Analysis: {
      cat: "analytics",
      desc: "Comprehensive EDA of automobile attributes, fuel efficiency drivers, pricing relationships, and correlations."
    },
    Student_Performance_Prediction: {
      cat: "ml",
      desc: "Multi-model student academic outcome predictor benchmarking LR, Decision Tree, Random Forest (~85–90% acc) & Neural Networks."
    },
    "Customer-Churn-Analysis": {
      cat: "analytics",
      desc: "Telco customer churn EDA & statistical investigation notebook with report PDF analyzing retention drivers."
    }
  };

  const FALLBACK_REPOS = [
    { name: "LangGraph_AI_Chatbot", language: "Python", stargazers_count: 0, forks_count: 0, updated_at: "2026-12-17T11:34:29Z", html_url: "https://github.com/Siddhesh45687/LangGraph_AI_Chatbot" },
    { name: "Airflight_delayed_predictior", language: "Python", stargazers_count: 0, forks_count: 0, updated_at: "2026-11-27T13:16:10Z", html_url: "https://github.com/Siddhesh45687/Airflight_delayed_predictior" },
    { name: "GenAI-Learning-Journey", language: "Jupyter Notebook", stargazers_count: 1, forks_count: 0, updated_at: "2026-11-27T13:12:33Z", html_url: "https://github.com/Siddhesh45687/GenAI-Learning-Journey" },
    { name: "fastapi-pydantic-ml", language: "Python", stargazers_count: 0, forks_count: 0, updated_at: "2026-11-20T07:18:16Z", html_url: "https://github.com/Siddhesh45687/fastapi-pydantic-ml" },
    { name: "TRAVIS-AI-Assistant", language: "Python", stargazers_count: 0, forks_count: 0, updated_at: "2026-10-22T16:04:47Z", html_url: "https://github.com/Siddhesh45687/TRAVIS-AI-Assistant" },
    { name: "EV_Battery_Failure_Prediction", language: "Jupyter Notebook", stargazers_count: 1, forks_count: 0, updated_at: "2026-10-12T00:22:14Z", html_url: "https://github.com/Siddhesh45687/EV_Battery_Failure_Prediction" },
    { name: "Siddhesh45687", language: "Markdown", stargazers_count: 0, forks_count: 0, updated_at: "2026-10-05T10:00:00Z", html_url: "https://github.com/Siddhesh45687/Siddhesh45687" },
    { name: "chatbot", language: "Python", stargazers_count: 0, forks_count: 0, updated_at: "2026-10-04T14:46:51Z", html_url: "https://github.com/Siddhesh45687/chatbot" },
    { name: "Streamlit-Learning-Projects", language: "Python", stargazers_count: 1, forks_count: 0, updated_at: "2026-08-17T10:53:57Z", html_url: "https://github.com/Siddhesh45687/Streamlit-Learning-Projects" },
    { name: "Student-Feedback-System", language: "Python", stargazers_count: 0, forks_count: 0, updated_at: "2026-08-10T10:00:00Z", html_url: "https://github.com/Siddhesh45687/Student-Feedback-System" },
    { name: "stroke-risk-prediction", language: "Jupyter Notebook", stargazers_count: 1, forks_count: 0, updated_at: "2026-08-07T13:59:36Z", html_url: "https://github.com/Siddhesh45687/stroke-risk-prediction" },
    { name: "fastapi-demo-project", language: "Python", stargazers_count: 0, forks_count: 0, updated_at: "2026-07-20T10:00:00Z", html_url: "https://github.com/Siddhesh45687/fastapi-demo-project" },
    { name: "Mental-Health-Prediction", language: "Jupyter Notebook", stargazers_count: 1, forks_count: 0, updated_at: "2026-06-28T06:02:36Z", html_url: "https://github.com/Siddhesh45687/Mental-Health-Prediction" },
    { name: "Mobile-Data-Sales-Dashboard", language: "Power BI", stargazers_count: 0, forks_count: 0, updated_at: "2026-06-26T13:49:59Z", html_url: "https://github.com/Siddhesh45687/Mobile-Data-Sales-Dashboard" },
    { name: "CreditScorePredict", language: "Jupyter Notebook", stargazers_count: 0, forks_count: 0, updated_at: "2026-06-19T07:33:54Z", html_url: "https://github.com/Siddhesh45687/CreditScorePredict" },
    { name: "Classification-of-Cats-and-Dogs", language: "Jupyter Notebook", stargazers_count: 0, forks_count: 0, updated_at: "2026-06-16T06:35:12Z", html_url: "https://github.com/Siddhesh45687/Classification-of-Cats-and-Dogs" },
    { name: "SQL-Hospital-Assignment", language: "SQL", stargazers_count: 0, forks_count: 0, updated_at: "2026-03-10T10:00:00Z", html_url: "https://github.com/Siddhesh45687/SQL-Hospital-Assignment" },
    { name: "Text-Generator", language: "Jupyter Notebook", stargazers_count: 0, forks_count: 0, updated_at: "2026-02-09T08:16:34Z", html_url: "https://github.com/Siddhesh45687/Text-Generator" },
    { name: "Netflix-Data-Analysis", language: "Jupyter Notebook", stargazers_count: 0, forks_count: 0, updated_at: "2025-11-15T10:00:00Z", html_url: "https://github.com/Siddhesh45687/Netflix-Data-Analysis" },
    { name: "EDA_Automobile_Analysis", language: "Jupyter Notebook", stargazers_count: 0, forks_count: 0, updated_at: "2025-10-10T10:00:00Z", html_url: "https://github.com/Siddhesh45687/EDA_Automobile_Analysis" },
    { name: "Student_Performance_Prediction", language: "Jupyter Notebook", stargazers_count: 0, forks_count: 0, updated_at: "2025-09-01T10:00:00Z", html_url: "https://github.com/Siddhesh45687/Student_Performance_Prediction" },
    { name: "Customer-Churn-Analysis", language: "Jupyter Notebook", stargazers_count: 0, forks_count: 0, updated_at: "2025-07-21T16:00:41Z", html_url: "https://github.com/Siddhesh45687/Customer-Churn-Analysis" }
  ];

  const LANG_COLORS = {
    Python: "#3776ab",
    "Jupyter Notebook": "#f37626",
    HTML: "#e34f26",
    "Power BI": "#f2c811",
    SQL: "#38bdf8",
    Markdown: "#94a3b8",
    "Analytics / Docs": "#10f0a0"
  };

  /* ------------------------------------------------------------------------
     4. UTILITIES: Escape HTML, Toast, Clipboard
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
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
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
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }

  /* ------------------------------------------------------------------------
     5. THEME TOGGLE (Persisted)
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
  }

  applyTheme(localStorage.getItem("sm_theme") || "dark");
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(`Switched to ${next} mode`);
  });

  /* ------------------------------------------------------------------------
     6. RENDER FLAGSHIP PROJECTS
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
        if (activeSkillObj) {
          stateClass = activeSkillObj.projects.includes(p.id) ? "skill-match" : "skill-dim";
        }
        const liveBadge = p.liveUrl
          ? `<span class="badge badge-mint"><span class="live-dot" style="width:6px;height:6px;"></span> Live</span>`
          : `<span class="badge badge-cyan">Code + Study</span>`;

        return `
          <article class="project-card ${stateClass}" data-id="${esc(p.id)}">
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
              <h3 class="project-title">
                <a href="#projects" data-open-modal="${esc(p.id)}">${esc(p.title)}</a>
              </h3>
              <p class="project-desc">${esc(p.shortDesc)}</p>
              <div class="kpi-row">
                ${p.kpis
                  .map((k) => `<span class="kpi-chip">${esc(k.label)}: <strong>${esc(k.value)}</strong></span>`)
                  .join("")}
              </div>
              <div class="tech-row">
                ${p.tech.slice(0, 6).map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}
              </div>
              <div class="project-actions">
                <button class="btn btn-sm btn-primary" type="button" data-open-modal="${esc(p.id)}">Case Study</button>
                ${
                  p.liveUrl
                    ? `<a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.liveLabel || "Live Demo")} ↗</a>`
                    : ""
                }
                ${
                  p.dashboardUrl
                    ? `<a class="btn btn-sm btn-ghost" href="${esc(p.dashboardUrl)}" target="_blank" rel="noopener noreferrer">Dashboard ↗</a>`
                    : ""
                }
                <a class="btn btn-sm btn-ghost" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </div>
          </article>
        `;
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
     7. RENDER RESUME LAB (3 Added GitHub Projects + Copy ATS Bullets)
     ------------------------------------------------------------------------ */
  function renderResumeLab() {
    const grid = document.getElementById("resumeLabGrid");
    const additions = FLAGSHIP_PROJECTS.filter((p) => p.source === "github");
    grid.innerHTML = additions
      .map((p, idx) => {
        const bulletsText = `${p.title}\n` + p.atsBullets.map((b) => `• ${b}`).join("\n");
        return `
          <article class="lab-card reveal">
            <div class="lab-card-head">
              <div>
                <span class="badge badge-amber">GitHub Addition #0${idx + 1}</span>
                <h4>${esc(p.title)}</h4>
              </div>
            </div>
            <div style="font-family:var(--font-mono);font-size:11px;color:var(--cyan);">
              ${esc(p.tech.slice(0, 5).join(" · "))}
            </div>
            <div class="ats-bullet-box">
              <ul>
                ${p.atsBullets.map((b) => `<li>${esc(b)}</li>`).join("")}
              </ul>
            </div>
            <div class="lab-card-foot">
              <button class="btn btn-sm btn-primary" type="button" data-copy="${esc(bulletsText)}" data-label="ATS bullets">Copy ATS Bullets</button>
              ${
                p.liveUrl
                  ? `<a class="btn btn-sm" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Live App ↗</a>`
                  : ""
              }
              <a class="btn btn-sm btn-ghost" href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>
            </div>
          </article>
        `;
      })
      .join("");
  }
  renderResumeLab();

  /* ------------------------------------------------------------------------
     8. INTERACTIVE SKILLS MATRIX (Cross-Highlights Projects!)
     ------------------------------------------------------------------------ */
  let activeSkillCat = "all";

  function renderSkills() {
    const cloud = document.getElementById("skillsCloud");
    const list = SKILLS.filter((s) => activeSkillCat === "all" || s.cat === activeSkillCat);
    cloud.innerHTML = list
      .map(
        (s) => `
        <button class="skill-pill ${activeSkillName === s.name ? "active" : ""}" type="button" data-skill="${esc(s.name)}">
          <span class="skill-dot"></span>
          ${esc(s.name)}
          ${s.projects.length ? `<span style="font-family:var(--font-mono);font-size:10.5px;opacity:0.65;">(${s.projects.length})</span>` : ""}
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

  document.getElementById("skillsCloud").addEventListener("click", (e) => {
    const pill = e.target.closest("[data-skill]");
    if (!pill) return;
    const name = pill.dataset.skill;
    activeSkillName = activeSkillName === name ? null : name;
    renderSkills();
    // Reset project filter so highlighted matches are visible
    activeProjectFilter = "all";
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    renderProjects();

    const hint = document.getElementById("skillHint");
    const clearBtn = document.getElementById("clearSkillBtn");
    if (activeSkillName) {
      const obj = SKILLS.find((s) => s.name === activeSkillName);
      const count = obj ? obj.projects.length : 0;
      hint.querySelector("span").innerHTML = count
        ? `Highlighting <strong>${count}</strong> flagship project${count > 1 ? "s" : ""} using <strong>${esc(activeSkillName)}</strong>.`
        : `<strong>${esc(activeSkillName)}</strong> is in your core toolkit (click any repo in GitHub Explorer below).`;
      clearBtn.style.display = "inline-flex";
      if (count) {
        document.getElementById("projects").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      hint.querySelector("span").textContent = "Tip: Click a skill to cross-highlight matching flagship projects above.";
      clearBtn.style.display = "none";
    }
  });

  document.getElementById("clearSkillBtn").addEventListener("click", () => {
    activeSkillName = null;
    document.getElementById("clearSkillBtn").style.display = "none";
    document.getElementById("skillHint").querySelector("span").textContent =
      "Tip: Click a skill to cross-highlight matching flagship projects above.";
    renderSkills();
    renderProjects();
  });

  renderSkills();

  /* ------------------------------------------------------------------------
     9. CASE STUDY MODAL (With Real Benchmarks & Interactive Diagrams!)
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById("projectModal");
  const modalBody = document.getElementById("modalBody");
  let lastFocused = null;

  function renderBenchBars(rows) {
    const minAuc = 0.84;
    const maxAuc = 0.875;
    return rows
      .map((r) => {
        const pct = Math.max(12, Math.min(100, ((r.auc - minAuc) / (maxAuc - minAuc)) * 100));
        return `
          <div class="bench-row">
            <span style="font-weight:${r.best ? 700 : 500};color:${r.best ? "var(--accent)" : "var(--text-secondary)"};">${esc(r.model)}</span>
            <div class="bench-track"><div class="bench-fill ${r.best ? "" : "alt"}" style="width:${pct.toFixed(1)}%;"></div></div>
            <span class="bench-val">${r.auc.toFixed(4)}</span>
          </div>
          <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--text-muted);margin:-6px 0 10px 0;">
            Bal Acc: ${r.balAcc.toFixed(4)} &bull; MCC: ${r.mcc.toFixed(4)} &bull; Brier: ${r.brier.toFixed(4)}
          </div>
        `;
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
        </div>
      `;
    }
    if (p.interactiveType === "langgraph") {
      return `
        <div class="modal-section">
          <h4>Interactive LangGraph StateGraph Tool Explorer (Click Any Node)</h4>
          <div class="arch-nodes" id="archNodes">
            ${p.langgraphNodes
              .map((n, i) => `<button class="arch-node-btn ${i === 0 ? "active" : ""}" type="button" data-arch-idx="${i}">${esc(n.label)}</button>`)
              .join("")}
          </div>
          <div class="arch-detail" id="archDetail">${esc(p.langgraphNodes[0].detail)}</div>
        </div>
      `;
    }
    if (p.interactiveType === "lstm") {
      return `
        <div class="modal-section">
          <h4>Interactive Embedding–LSTM–Softmax Pipeline (Click Any Stage)</h4>
          <div class="arch-nodes" id="archNodes">
            ${p.lstmStages
              .map((n, i) => `<button class="arch-node-btn ${i === 0 ? "active" : ""}" type="button" data-arch-idx="${i}">${esc(n.label)}</button>`)
              .join("")}
          </div>
          <div class="arch-detail" id="archDetail">${esc(p.lstmStages[0].detail)}</div>
          <div style="margin-top:12px;padding:12px 14px;border-radius:10px;background:var(--bg-elev);border:1px dashed var(--border-strong);font-size:12.5px;color:var(--text-muted);">
            <strong style="color:var(--text);">Note:</strong> This repository contains the trained TensorFlow/Keras notebook without a hosted web backend yet. View the full training code &amp; seed-text generation notebook on GitHub below.
          </div>
        </div>
      `;
    }
    if (p.interactiveType === "fastapi") {
      return `
        <div class="modal-section">
          <h4>Interactive REST API Endpoint Explorer</h4>
          <div class="arch-nodes" id="archNodes">
            ${p.endpoints
              .map((ep, i) => `<button class="arch-node-btn ${i === 0 ? "active" : ""}" type="button" data-arch-idx="${i}">${esc(ep.method)} ${esc(ep.path)}</button>`)
              .join("")}
          </div>
          <div class="arch-detail" id="archDetail">${esc(p.endpoints[0].desc)}</div>
        </div>
      `;
    }
    if (p.interactiveType === "pipeline-ev") {
      return `
        <div class="modal-section">
          <h4>Evaluated Classification Models &amp; Deployment</h4>
          <div class="bench-box" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
            <div style="padding:10px 12px;border-radius:9px;background:var(--surface);border:1px solid var(--border);font-size:12.5px;">Logistic Regression<div style="font-size:11px;color:var(--text-muted);">Linear Baseline</div></div>
            <div style="padding:10px 12px;border-radius:9px;background:var(--surface);border:1px solid var(--border);font-size:12.5px;">Decision Tree<div style="font-size:11px;color:var(--text-muted);">Interpretable Baseline</div></div>
            <div style="padding:10px 12px;border-radius:9px;background:var(--surface);border:1px solid var(--border);font-size:12.5px;">Random Forest<div style="font-size:11px;color:var(--text-muted);">Bagging Ensemble</div></div>
            <div style="padding:10px 12px;border-radius:9px;background:var(--accent-dim);border:1px solid var(--accent-border);font-size:12.5px;font-weight:700;color:var(--accent);">XGBoost (Selected)<div style="font-size:11px;color:var(--text);">96.52% Acc &bull; 0.9885 AUC</div></div>
          </div>
        </div>
      `;
    }
    return "";
  }

  function openProjectModal(projectId) {
    const p = FLAGSHIP_PROJECTS.find((item) => item.id === projectId);
    if (!p) return;
    lastFocused = document.activeElement;

    modalBody.innerHTML = `
      <div class="modal-hero">
        <img src="${esc(p.cover)}" alt="${esc(p.title)}">
        <div class="modal-hero-overlay">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="badge ${esc(p.sourceBadgeClass)}">${esc(p.sourceLabel)}</span>
            <span class="badge badge-cyan">${esc(p.category)}</span>
            <span class="badge">${esc(p.date)}</span>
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
        <div class="modal-section">
          <h4>Problem Statement</h4>
          <p>${esc(p.problem)}</p>
        </div>
        <div class="modal-section">
          <h4>Engineering Approach &amp; Implementation</h4>
          <ul>${p.approach.map((line) => `<li>${esc(line)}</li>`).join("")}</ul>
        </div>
        ${buildInteractiveSection(p)}
        ${
          p.artifacts && p.artifacts.length
            ? `<div class="modal-section">
                <h4>Real Project Artifacts &amp; Screenshots (Click to Zoom)</h4>
                <div class="modal-artifacts">
                  ${p.artifacts
                    .map(
                      (a) => `
                    <figure class="artifact-thumb" data-lightbox="${esc(a.src)}" data-caption="${esc(a.caption)}">
                      <img src="${esc(a.src)}" alt="${esc(a.caption)}" loading="lazy">
                      <figcaption>${esc(a.caption)}</figcaption>
                    </figure>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }
        <div class="modal-section" style="margin-bottom:0;">
          <h4>Technologies Used</h4>
          <div class="tech-row" style="margin-bottom:0;">
            ${p.tech.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}
          </div>
        </div>
      </div>
    `;

    // Wire interactive split toggle for AeroPredict
    if (p.interactiveType === "aeropredict") {
      modalBody.querySelectorAll("[data-bench-split]").forEach((btn) => {
        btn.addEventListener("click", () => {
          modalBody.querySelectorAll("[data-bench-split]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          document.getElementById("benchRows").innerHTML = renderBenchBars(p.benchmarks[btn.dataset.benchSplit]);
        });
      });
    }

    // Wire interactive architecture nodes (LangGraph / LSTM / FastAPI)
    const archNodes = modalBody.querySelector("#archNodes");
    if (archNodes) {
      const items = p.langgraphNodes || p.lstmStages || p.endpoints || [];
      archNodes.addEventListener("click", (e) => {
        const b = e.target.closest("[data-arch-idx]");
        if (!b) return;
        const idx = Number(b.dataset.archIdx);
        archNodes.querySelectorAll(".arch-node-btn").forEach((el) => el.classList.remove("active"));
        b.classList.add("active");
        const detail = items[idx]?.detail || items[idx]?.desc || "";
        modalBody.querySelector("#archDetail").textContent = detail;
      });
    }

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("modalClose").focus();
  }

  function closeModal(modalEl) {
    modalEl.classList.remove("open");
    modalEl.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.style.overflow = "";
    }
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  document.getElementById("modalClose").addEventListener("click", () => closeModal(projectModal));
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });

  // Delegated click handler for opening case study modals, lightbox, copy buttons
  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open-modal]");
    if (openBtn) {
      e.preventDefault();
      openProjectModal(openBtn.dataset.openModal);
      return;
    }
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      e.preventDefault();
      copyText(copyBtn.dataset.copy, copyBtn.dataset.label || "Text");
      return;
    }
    const lbTrigger = e.target.closest("[data-lightbox]");
    if (lbTrigger) {
      openLightbox(lbTrigger.dataset.lightbox, lbTrigger.dataset.caption || "");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches(".project-cover[data-open-modal]")) {
      openProjectModal(e.target.dataset.openModal);
    }
  });

  /* ------------------------------------------------------------------------
     10. LIGHTBOX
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
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeModal(lightboxModal);
  });

  /* ------------------------------------------------------------------------
     11. LIVE GITHUB REPOSITORY EXPLORER (With Verified Fallback)
     ------------------------------------------------------------------------ */
  let reposData = [...FALLBACK_REPOS];
  let repoCat = "all";
  let repoSearchTerm = "";
  let repoSortMode = "updated";

  function getRepoCategory(repo) {
    const enrich = REPO_ENRICH[repo.name];
    if (enrich) return enrich.cat;
    const text = `${repo.name} ${repo.description || ""}`.toLowerCase();
    if (/langgraph|rag|genai|llm|chat|gpt|text-gen|assistant/.test(text)) return "genai";
    if (/sql|eda|analysis|dashboard|powerbi|churn|netflix|sales/.test(text)) return "analytics";
    if (/fastapi|streamlit|feedback|web|app|api/.test(text)) return "apps";
    return "ml";
  }

  function renderRepos() {
    const grid = document.getElementById("reposGrid");
    let list = reposData.map((r) => {
      const en = REPO_ENRICH[r.name] || {};
      return {
        ...r,
        cat: getRepoCategory(r),
        descText: en.desc || r.description || "Open-source Data Science / AI project repository.",
        live: en.live || "",
        dashboard: en.dashboard || ""
      };
    });

    if (repoCat !== "all") list = list.filter((r) => r.cat === repoCat);
    if (repoSearchTerm.trim()) {
      const q = repoSearchTerm.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.descText.toLowerCase().includes(q) ||
          (r.language || "").toLowerCase().includes(q)
      );
    }

    if (repoSortMode === "stars") {
      list.sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0));
    } else if (repoSortMode === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list.sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));
    }

    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--text-muted);background:var(--surface);border:1px solid var(--border);border-radius:14px;">No repositories match "<strong>${esc(repoSearchTerm)}</strong>". Try clearing the filter.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((r) => {
        const lang = r.language || "Analytics / Docs";
        const color = LANG_COLORS[lang] || "#10f0a0";
        return `
          <article class="repo-card">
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
          </article>
        `;
      })
      .join("");
  }

  async function syncGitHub(manual = false) {
    const status = document.getElementById("ghSyncStatus");
    const refreshBtn = document.getElementById("ghRefreshBtn");
    if (manual) {
      refreshBtn.disabled = true;
      refreshBtn.textContent = "Syncing...";
    }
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
          document.getElementById("heroRepoCount").innerHTML = `${user.public_repos} <span>public</span>`;
          document.getElementById("metricRepoCount").textContent = String(user.public_repos);
        }
      }
      if (manual) showToast(`Synced ${owned.length} live repositories from GitHub`);
    } catch {
      status.textContent = `• Verified Snapshot (${reposData.length} owned repos)`;
      if (manual) showToast("Using verified cached snapshot (GitHub API unavailable)");
    } finally {
      if (manual) {
        refreshBtn.disabled = false;
        refreshBtn.textContent = "↻ Sync Live";
      }
    }
  }

  document.getElementById("repoSearch").addEventListener("input", (e) => {
    repoSearchTerm = e.target.value;
    renderRepos();
  });
  document.getElementById("repoSort").addEventListener("change", (e) => {
    repoSortMode = e.target.value;
    renderRepos();
  });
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
     12. COMMAND PALETTE (Ctrl+K / Cmd+K)
     ------------------------------------------------------------------------ */
  const cmdModal = document.getElementById("cmdModal");
  const cmdInput = document.getElementById("cmdInput");
  const cmdResults = document.getElementById("cmdResults");

  const CMD_ITEMS = [
    { label: "Live App: LangGraph Voice & RAG Chatbot", cat: "LIVE APP", action: () => window.open("https://langgraph-ai-chatbot-siddhesh.streamlit.app/", "_blank", "noopener") },
    { label: "Live App: EV Battery Failure Predictor", cat: "LIVE APP", action: () => window.open("https://ev-battery-failure-predictor.streamlit.app/", "_blank", "noopener") },
    { label: "Live Dashboard: EV Battery Analytics (Pages)", cat: "LIVE APP", action: () => window.open("https://siddhesh45687.github.io/EV_Battery_Failure_Prediction/", "_blank", "noopener") },
    { label: "Live App: Stroke Health Risk Predictor", cat: "LIVE APP", action: () => window.open("https://stroke-risk-prediction-fpaah3sljgcot99nxuy9wm.streamlit.app/", "_blank", "noopener") },
    { label: "Open Enhanced Resume (+3 GitHub Projects)", cat: "RESUME", action: () => window.open("resume-enhanced.html", "_blank", "noopener") },
    { label: "Open Original Resume (Clickable Links)", cat: "RESUME", action: () => window.open("resume.html", "_blank", "noopener") },
    ...FLAGSHIP_PROJECTS.map((p) => ({
      label: `Case Study: ${p.title}`,
      cat: "PROJECT",
      action: () => openProjectModal(p.id)
    })),
    { label: "Jump to Projects", cat: "NAV", action: () => document.getElementById("projects").scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Resume Lab (+3 GitHub)", cat: "NAV", action: () => document.getElementById("resume-lab").scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Skills Matrix", cat: "NAV", action: () => document.getElementById("skills").scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to GitHub Explorer", cat: "NAV", action: () => document.getElementById("github").scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Contact", cat: "NAV", action: () => document.getElementById("contact").scrollIntoView({ behavior: "smooth" }) },
    { label: "Copy Email (siddheshmange4@gmail.com)", cat: "ACTION", action: () => copyText("siddheshmange4@gmail.com", "Email") },
    { label: "Copy Phone (+91 9137863373)", cat: "ACTION", action: () => copyText("+91 9137863373", "Phone number") },
    { label: "Toggle Light / Dark Theme", cat: "PREF", action: () => themeToggle.click() },
    { label: "Open GitHub Profile", cat: "SOCIAL", action: () => window.open("https://github.com/Siddhesh45687", "_blank", "noopener") },
    { label: "Open LinkedIn Profile", cat: "SOCIAL", action: () => window.open("https://www.linkedin.com/in/siddheshmange/", "_blank", "noopener") },
    { label: "Open LeetCode Profile", cat: "SOCIAL", action: () => window.open("https://leetcode.com/u/Siddhesh6383/", "_blank", "noopener") }
  ];

  function renderCmd(query = "") {
    const q = query.trim().toLowerCase();
    const list = q ? CMD_ITEMS.filter((i) => i.label.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q)) : CMD_ITEMS;
    if (!list.length) {
      cmdResults.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">No matching commands.</div>`;
      return;
    }
    cmdResults.innerHTML = list
      .map(
        (item, idx) => `
      <button class="cmd-item ${idx === 0 ? "selected" : ""}" type="button" data-cmd-idx="${CMD_ITEMS.indexOf(item)}">
        <span>${esc(item.label)}</span>
        <span class="cmd-item-cat">${esc(item.cat)}</span>
      </button>`
      )
      .join("");
  }

  function openCmd(preset = "") {
    cmdInput.value = preset;
    renderCmd(preset);
    cmdModal.classList.add("open");
    cmdModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => cmdInput.focus(), 40);
  }

  document.getElementById("cmdBtn").addEventListener("click", () => openCmd(""));
  document.getElementById("heroLiveBtn").addEventListener("click", () => openCmd("LIVE APP"));
  document.getElementById("cmdClose").addEventListener("click", () => closeModal(cmdModal));
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeModal(cmdModal);
  });
  cmdInput.addEventListener("input", () => renderCmd(cmdInput.value));
  cmdResults.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const item = CMD_ITEMS[Number(btn.dataset.cmdIdx)];
    closeModal(cmdModal);
    if (item) item.action();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal.classList.contains("open")) closeModal(cmdModal);
      else openCmd("");
    }
    if (e.key === "Escape") {
      [lightboxModal, cmdModal, projectModal].forEach((m) => {
        if (m.classList.contains("open")) closeModal(m);
      });
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     13. CONTACT FORM (Validated Mailto + One-Click Copy Fallback)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  function buildMessagePayload() {
    const name = document.getElementById("cfName").value.trim();
    const email = document.getElementById("cfEmail").value.trim();
    const topic = document.getElementById("cfTopic").value;
    const message = document.getElementById("cfMessage").value.trim();
    return { name, email, topic, message };
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { name, email, topic, message } = buildMessagePayload();
    if (!name || !email || !message) {
      showToast("Please fill in your name, email, and message");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("Please enter a valid email address");
      return;
    }
    const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name}`);
    const body = encodeURIComponent(`Hi Siddhesh,\n\n${message}\n\nBest,\n${name}\n${email}`);
    window.location.href = `mailto:siddheshmange4@gmail.com?subject=${subject}&body=${body}`;
    document.getElementById("formNote").textContent =
      "Email draft opened! If your mail app didn't launch, click 'Copy Message' and email siddheshmange4@gmail.com.";
    showToast("Launching email client with your message");
  });

  document.getElementById("copyMsgBtn").addEventListener("click", () => {
    const { name, email, topic, message } = buildMessagePayload();
    if (!message) {
      showToast("Write a short message first before copying");
      return;
    }
    const formatted = `To: siddheshmange4@gmail.com\nSubject: ${topic} — from ${name || "Visitor"}\nFrom: ${email || "Not provided"}\n\n${message}`;
    copyText(formatted, "Formatted message");
  });

  /* ------------------------------------------------------------------------
     14. MOBILE DRAWER, SCROLL-SPY, PROGRESS BAR, REVEAL & COUNTERS
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById("mobileDrawer");
  function closeDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }
  document.getElementById("menuToggle").addEventListener("click", () => {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  });
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer || e.target.matches(".mobile-nav-list a")) closeDrawer();
  });

  const header = document.getElementById("siteHeader");
  const progressBar = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const sections = ["projects", "resume-lab", "skills", "github", "background", "contact"].map((id) =>
    document.getElementById(id)
  );
  const navAnchors = Array.from(document.querySelectorAll("#navLinks a"));

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      header.classList.toggle("scrolled", y > 24);
      backToTop.classList.toggle("show", y > 480);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = docH > 0 ? `${Math.min(100, (y / docH) * 100)}%` : "0%";

      let current = "";
      for (const sec of sections) {
        if (sec && y >= sec.offsetTop - 160) current = sec.id;
      }
      navAnchors.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
      });
    },
    { passive: true }
  );

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.getElementById("year").textContent = String(new Date().getFullYear());

  // Scroll Reveal Observer (also reveals anything already above viewport)
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: "0px 0px 40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  function revealAboveViewport() {
    const cutoff = window.innerHeight + 60;
    revealEls.forEach((el) => {
      if (!el.classList.contains("visible") && el.getBoundingClientRect().top < cutoff) {
        el.classList.add("visible");
        revealObserver.unobserve(el);
      }
    });
  }
  window.addEventListener("scroll", revealAboveViewport, { passive: true });
  setTimeout(revealAboveViewport, 120);

  // Count-Up Numbers
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        if (isNaN(target)) return;
        const start = performance.now();
        const dur = 950;
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = decimals ? target.toFixed(decimals) : String(Math.round(target));
        };
        requestAnimationFrame(tick);
        countObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

  /* ------------------------------------------------------------------------
     15. SUBTLE INTERACTIVE NEURAL CONSTELLATION CANVAS (Hero)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("neuralCanvas");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let pts = [];
    const mouse = { x: -999, y: -999 };

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      const count = Math.min(52, Math.max(22, Math.floor((w * h) / 24000)));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.6 + 1.1
      }));
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -999;
      mouse.y = -999;
    });

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const isLight = root.getAttribute("data-theme") === "light";
      const dotColor = isLight ? "rgba(5, 150, 105, 0.5)" : "rgba(16, 240, 160, 0.55)";
      const lineRGB = isLight ? "5, 150, 105" : "56, 189, 248";

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            ctx.strokeStyle = `rgba(${lineRGB}, ${((1 - d / 135) * 0.16).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 160) {
          ctx.strokeStyle = `rgba(16, 240, 160, ${((1 - md / 160) * 0.28).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    requestAnimationFrame(frame);
  }
})();
