import { useEffect, useId, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  X,
} from "lucide-react";

const CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "active", label: "Building Now" },
  { id: "ai-ml", label: "AI & ML" },
  { id: "research-geo", label: "Research & Geo" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "concept", label: "Horizon" },
];

const PROJECTS = [
  {
    slug: "hydrogen-digital-twin",
    title: "HydrogenDigitalTwin",
    eyebrow: "Active Flagship · Energy & Scientific AI",
    tagline:
      "Uncertainty-aware, explainable digital twin for resilient green hydrogen production using PEM electrolysis.",
    status: "Active · Paper in Progress",
    period: "Oct – Dec 2026",
    featured: true,
    visualType: "hydrogen",
    categories: ["active", "ai-ml", "research-geo"],
    githubUrl: "https://github.com/GDAMPraveen/HydrogenDigitalTwin",
    liveUrl: "https://hydrogen-digital-twin.vercel.app/",
    deploymentNote: "Render API (Docker) · Vercel UI",
    stack: [
      "Python",
      "Scikit-learn",
      "FastAPI",
      "WebSockets",
      "React",
      "Three.js",
      "SHAP",
      "Docker",
    ],
    metrics: [
      { value: "0.771 kg/hr", label: "10-step MAE" },
      { value: "0.9036", label: "R² Score" },
      { value: "90%", label: "Conformal Coverage" },
      { value: "105 passed", label: "Pytest Suite" },
    ],
    summary:
      "Built around the 5-layer TwinFrame pipeline on the NLR PEM electrolyzer dataset (61,285 observations × 32 variables). Pairs 7 Faraday physics modules with HistGradientBoosting and Ridge residual forecasts (1–10 steps), Isolation Forest anomaly detection, Split Conformal and Adaptive CQR intervals, and SHAP plus permutation explainability—streamed via FastAPI WebSockets into a React/Three.js 3D SCADA interface with custom PDF/CSV reports.",
    problem:
      "Electrolyzer operators cannot safely optimize green hydrogen output from black-box point forecasts alone. When operating regimes shift, uncalibrated models silently under-report error—turning aggressive dispatch into equipment stress or grid imbalance.",
    architecture: [
      {
        layer: "01",
        name: "Faraday PEM Physics",
        detail: "7 physics-based modules capturing stack behavior and operating bounds.",
      },
      {
        layer: "02",
        name: "Residual Forecasting",
        detail: "HistGradientBoosting & Ridge forecasts across 1–10 steps (12-fold LOEO).",
      },
      {
        layer: "03",
        name: "Anomaly Handling",
        detail: "Isolation Forest flagging off-nominal operating regimes in telemetry.",
      },
      {
        layer: "04",
        name: "Uncertainty Bounds",
        detail: "Split Conformal & Adaptive CQR wrapping forecasts in 90% intervals.",
      },
      {
        layer: "05",
        name: "Explainable 3D SCADA",
        detail: "SHAP + permutation insights, FastAPI WebSockets, React/Three.js & reports.",
      },
    ],
    decisions: [
      "Validated using 12-fold Leave-One-Experiment-Out (LOEO) splits instead of random shuffling to prevent regime leakage and test real cross-condition generalization.",
      "Modeled ML residuals on top of Faraday PEM physics and wrapped outputs in Split Conformal & Adaptive CQR bounds rather than trusting bare point forecasts.",
      "Backed the backend with 105 passing pytest tests, Dockerized deployment on port 8080, and custom-range PDF/CSV report exports (up to 90 days).",
    ],
    nextUp: [
      "Attach automated CI latency profiling and drift monitoring over live WebSocket streams.",
      "Stress-test calibration guarantees under synthetic sensor dropouts and regime shifts.",
      "Finalize and submit the companion TwinFrame LaTeX manuscript.",
    ],
  },
  {
    slug: "quant-portfolio-risk-engine",
    title: "Quant Portfolio & Derivatives Risk Engine",
    eyebrow: "Deployed Flagship · Quantitative Finance",
    tagline:
      "Full-stack quantitative risk platform combining RMT-denoised spectral PCA, walk-forward portfolio optimization, PDE derivatives pricing, and automated PDF tearsheets.",
    status: "Deployed on Render",
    period: "Nov 2026",
    featured: true,
    visualType: "quant",
    categories: ["ai-ml", "fullstack"],
    githubUrl: "https://github.com/GDAMPraveen/quant-portfolio-risk-engine",
    liveUrl: "https://quant-portfolio-risk-engine.onrender.com/",
    deploymentNote: "Dockerized on Render (FastAPI + React)",
    stack: [
      "Python",
      "FastAPI",
      "WebSockets",
      "React",
      "Plotly",
      "NumPy",
      "SciPy",
      "Docker",
    ],
    metrics: [
      { value: "16 Assets", label: "2,310 Trading Days" },
      { value: "p ≈ 1.90", label: "PDE Convergence" },
      { value: "MVO + HRP", label: "Walk-Forward" },
      { value: "Auto PDF", label: "Risk Tearsheets" },
    ],
    summary:
      "A 5-layer quantitative portfolio and derivatives analytics engine built on a multi-regime dataset spanning 16 global assets and 2,310 trading days. Integrates Random Matrix Theory (RMT)-denoised spectral PCA, out-of-sample walk-forward backtests across Mean-Variance Optimization (MVO) and Hierarchical Risk Parity (HRP), PDE-based derivatives pricing (verified empirical convergence p ≈ 1.90) with MLE-calibrated Vasicek short-rate parameters (κ = 0.154, θ = 4.16%), a live WebSocket trading terminal, and automated PDF risk tearsheets.",
    problem:
      "Sample covariance matrices estimated from noisy multi-asset returns routinely amplify estimation error during regime shifts, destabilizing classical portfolio weights. Meanwhile, derivative pricing and portfolio risk auditing are often fragmented across static notebooks instead of reproducible, verifiable systems.",
    architecture: [
      {
        layer: "01",
        name: "Multi-Regime Data",
        detail: "Ingests 16 global assets across 2,310 trading days spanning distinct market regimes.",
      },
      {
        layer: "02",
        name: "RMT Spectral PCA",
        detail: "Denoises empirical covariance matrices via Random Matrix Theory and eigen-analysis.",
      },
      {
        layer: "03",
        name: "Portfolio Engine",
        detail: "Out-of-sample walk-forward backtests comparing Mean-Variance and HRP allocations.",
      },
      {
        layer: "04",
        name: "PDE & Vasicek",
        detail: "PDE derivatives pricing (p ≈ 1.90) and MLE-calibrated Vasicek parameters (κ=0.154, θ=4.16%).",
      },
      {
        layer: "05",
        name: "Terminal & Audit",
        detail: "FastAPI WebSockets, React/Plotly live risk monitoring, and automated PDF tearsheets.",
      },
    ],
    decisions: [
      "Filtered empirical covariance matrices with RMT-denoised spectral PCA before allocation so noisy eigenvalues do not distort portfolio weights.",
      "Benchmarked Mean-Variance against Hierarchical Risk Parity strictly via out-of-sample walk-forward backtests rather than in-sample curve fitting.",
      "Verified numerical PDE solver convergence empirically (p ≈ 1.90) and paired MLE Vasicek calibration with automated PDF tearsheets for repeatable risk audits.",
    ],
    nextUp: [
      "Add stochastic volatility (Heston) pricing benchmarks alongside the current PDE solvers.",
      "Expand transaction-cost and slippage modeling inside the walk-forward backtest loop.",
    ],
  },
  {
    slug: "explainable-credit-risk",
    title: "Explainable Credit Risk & MRM",
    eyebrow: "Deployed Flagship · Regulated FinTech ML",
    tagline:
      "Basel WoE scorecard and interpretable credit scoring platform with TreeSHAP attributions, ECOA adverse action codes, and automated PDF risk memos.",
    status: "Deployed on Render",
    period: "Nov 2026",
    featured: true,
    visualType: "credit",
    categories: ["ai-ml"],
    githubUrl: "https://github.com/GDAMPraveen/explainable-credit-risk",
    liveUrl: "https://explainable-credit-risk.onrender.com/",
    deploymentNote: "Hosted on Render (FastAPI)",
    stack: [
      "Python",
      "FastAPI",
      "TreeSHAP",
      "Basel WoE",
      "Scikit-learn",
      "PDF Reports",
      "Render",
    ],
    metrics: [
      { value: "0.7526", label: "ROC-AUC" },
      { value: "TreeSHAP", label: "Local Attributions" },
      { value: "ECOA", label: "Adverse Action Codes" },
      { value: "Auto PDF", label: "Model Risk Memos" },
    ],
    summary:
      "An end-to-end credit underwriting and Model Risk Management (MRM) workbench pairing classical Basel Weight-of-Evidence (WoE) scorecard discipline with tree-based models, converting every adverse prediction into transparent ECOA-mapped reason codes and downloadable PDF governance memos.",
    problem:
      "A credit model that chases AUC without auditability cannot survive regulatory review. Risk teams need deterministic reason codes explaining adverse decisions and repeatable documentation for model governance.",
    architecture: [
      {
        layer: "01",
        name: "WoE Binning",
        detail: "Monotonic Weight-of-Evidence encoding aligned with Basel scorecard standards.",
      },
      {
        layer: "02",
        name: "Scoring Engine",
        detail: "Probability-of-default estimation served via FastAPI endpoints.",
      },
      {
        layer: "03",
        name: "TreeSHAP Layer",
        detail: "Per-applicant attributions isolating the top risk-increasing drivers.",
      },
      {
        layer: "04",
        name: "ECOA Mapper",
        detail: "Translates SHAP rankings into structured adverse action reason codes.",
      },
      {
        layer: "05",
        name: "Risk Memo Export",
        detail: "Generates automated PDF governance reports for MRM review.",
      },
    ],
    decisions: [
      "Paired Basel WoE scorecard interpretability with gradient-boosted modeling so reviewers can compare transparent baselines against tree ensembles.",
      "Mapped TreeSHAP contributions directly into plain-language ECOA adverse action codes instead of stopping at raw developer plots.",
      "Automated PDF memo creation to keep compliance review repeatable rather than manual.",
    ],
    nextUp: [
      "Add Population Stability Index (PSI) drift tracking and reject-inference checks.",
      "Expand automated tests covering ECOA ordering, missing inputs, and schema validation.",
    ],
  },
  {
    slug: "forest-fire-detection",
    title: "Forest Fire Detection",
    eyebrow: "Deployed Flagship · Satellite Computer Vision",
    tagline:
      "Hybrid CNN, Transformer, and fine-tuned MobileNetV2 wildfire detection pipeline with Grad-CAM explainability and NASA VIIRS imagery.",
    status: "Deployed on Streamlit",
    period: "Nov 2026",
    featured: true,
    visualType: "wildfire",
    categories: ["ai-ml", "research-geo"],
    githubUrl: "https://github.com/GDAMPraveen/Forest-Fire-Detection-dl",
    liveUrl: "https://forest-fire-detection-dl-w8mtbqwcqsswh4mjpzr7rb.streamlit.app/",
    deploymentNote: "Hosted on Streamlit",
    stack: [
      "TensorFlow",
      "Keras",
      "MobileNetV2",
      "Transformers",
      "Grad-CAM",
      "NASA VIIRS",
      "Kaggle API",
    ],
    metrics: [
      { value: "89.02%", label: "Accuracy" },
      { value: "92%", label: "Fire Recall" },
      { value: "Grad-CAM", label: "Spatial Saliency" },
      { value: "VIIRS", label: "Satellite Data" },
    ],
    summary:
      "Wildfire detection pipeline combining CNN and Transformer architectures with MobileNetV2 fine-tuning, automated Kaggle API dataset ingestion (elmadafri/the-wildfire-dataset), batch image prediction, Grad-CAM visual attribution, and NASA VIIRS satellite imagery integration.",
    problem:
      "In early wildfire detection, missing an active blaze (false negative) is far costlier than checking a false alarm. Headline accuracy alone hides whether a classifier tracks genuine flame and smoke plumes or irrelevant background.",
    architecture: [
      {
        layer: "01",
        name: "Data Ingestion",
        detail: "Automated Kaggle API wildfire dataset plus NASA VIIRS satellite tiles.",
      },
      {
        layer: "02",
        name: "Hybrid Models",
        detail: "CNNs, Transformer blocks, and fine-tuned MobileNetV2 backbone.",
      },
      {
        layer: "03",
        name: "Recall-First Eval",
        detail: "Tuned for high sensitivity (92% recall) to reduce missed fires.",
      },
      {
        layer: "04",
        name: "Grad-CAM Layer",
        detail: "Visual saliency heatmaps confirming flame and smoke localization.",
      },
      {
        layer: "05",
        name: "Batch Screening",
        detail: "Single and batch image inference deployed via Streamlit.",
      },
    ],
    decisions: [
      "Tracked recall (92%) alongside overall accuracy (89.02%) to reflect the asymmetric real-world cost of missed wildfire detections.",
      "Fine-tuned MobileNetV2 to keep inference lightweight enough for cloud or constrained deployments.",
      "Added Grad-CAM overlays so every prediction can be visually audited instead of taken as an opaque score.",
    ],
    nextUp: [
      "Benchmark precision-recall slices across hazy, nighttime, and sun-glint tiles.",
      "Add temporal persistence filtering across consecutive satellite passes to reduce false alerts.",
    ],
  },
  {
    slug: "lunar-mapper",
    title: "Lunar_mapper",
    eyebrow: "Deployed Flagship · 3D Lunar GIS",
    tagline:
      "Interactive 3D lunar GIS platform for ISRO Chandrayaan-2 PDS4 data (TMC-2, OHRC, IIRS) with photometric correction, SfS/DTM terrain reconstruction, landing-site hazard mapping, and PDF mission reports.",
    status: "Deployed on Render",
    period: "Sep – Dec 2026",
    featured: true,
    visualType: "lunar",
    categories: ["research-geo", "ai-ml", "fullstack"],
    githubUrl: "https://github.com/GDAMPraveen/Lunar_mapper",
    liveUrl: "https://lunar-mapper.onrender.com/",
    deploymentNote: "Dockerized on Render (Flask + Gunicorn)",
    stack: [
      "Python",
      "Flask",
      "CesiumJS",
      "Three.js",
      "OpenCV",
      "SciPy",
      "ReportLab",
      "Docker",
    ],
    metrics: [
      { value: "3 Sensors", label: "TMC-2 · OHRC · IIRS" },
      { value: "99.9%", label: "SIFT Inliers (OHRC)" },
      { value: "SfS + DTM", label: "3D Terrain Modes" },
      { value: "Auto PDF", label: "Mission Reports" },
    ],
    summary:
      "Full-stack 3D lunar GIS web application for ISRO Chandrayaan-2 PDS4 orbital products (TMC-2, OHRC, and 16-band IIRS hyperspectral cubes), bundled with 5 cropped presets (~15 MB) and custom uploads up to 100 MB. Parses PDS4 XML and raw .img/.qub binaries in pure Python, runs Lunar-Lambert photometric correction with SIFT/RANSAC consistency checks, projects layers onto a CesiumJS lunar globe, reconstructs 3D terrain slabs in Three.js (Mode A relative SfS and Mode B/A+B calibrated DTM fusion), scores landing zones against Chandrayaan-3 Vikram slope limits, and exports print-ready ReportLab A4 PDF mission reports.",
    problem:
      "Planetary orbital archives are typically locked inside heavy desktop GIS workflows and multi-gigabyte PDS4 binaries. Evaluating candidate lunar landing zones requires normalizing harsh sun-angle shifts across sensors, reconstructing local relief, combining slope, roughness, and shadow hazards, and clearly separating relative shading estimates from calibrated metric elevations.",
    architecture: [
      {
        layer: "01",
        name: "Pure-Python PDS4",
        detail: "Parses XML labels and raw .img/.qub rasters via NumPy & ElementTree—no GDAL.",
      },
      {
        layer: "02",
        name: "Photometry & QC",
        detail: "Lunar-Lambert correction, CLAHE, destriping, and synthetic SIFT/RANSAC checks.",
      },
      {
        layer: "03",
        name: "3D Terrain (A + B)",
        detail: "Single-image SfS relief (Mode A) or calibrated DTM fusion (Mode B / A+B).",
      },
      {
        layer: "04",
        name: "Landing Analyzer",
        detail: "Slope, roughness & shadow scoring (0–100) with border-padded zone ranking.",
      },
      {
        layer: "05",
        name: "GIS & PDF Export",
        detail: "CesiumJS globe, Three.js slab viewer, and automated ReportLab A4 reports.",
      },
    ],
    decisions: [
      "Replaced heavy GDAL and pds4_tools runtime dependencies with pure-Python NumPy/ElementTree parsing and 5 bundled presets so the Docker image runs comfortably on Render's 512 MB Free tier (1 Gunicorn worker, 2 threads).",
      "Padded the safe-zone mask before the Euclidean distance transform so ranked candidate landing circles (score × √clearance under Vikram ≤ 8° safe / ≤ 12° max slope limits) stay strictly inside the surveyed footprint without edge clipping.",
      "Added explicit calibration banners in both the UI and exported PDFs distinguishing Mode A estimated relative SfS relief from Mode B/A+B calibrated metric DTM elevations.",
    ],
    nextUp: [
      "Add optional GeoTIFF DTM parsing (via tifffile) and cross-sensor benchmarks against real TMC-2 derived DTMs.",
      "Compile Tailwind CSS into a static bundle to remove the browser Play CDN warning in production.",
      "Attach persistent object storage for generated reports and larger custom PDS4 uploads beyond ephemeral container disk.",
    ],
  },
  {
    slug: "u2e-platform",
    title: "U2E Platform",
    eyebrow: "Full-Stack · MERN Dual-Portal",
    tagline:
      "Full-stack job portal with separate seeker and admin React/Vite clients backed by Express and MongoDB Atlas.",
    status: "Vercel + Render",
    period: "Sep 2026",
    featured: false,
    visualType: "default",
    categories: ["fullstack"],
    githubUrl: "https://github.com/GDAMPraveen/u2e-platform",
    liveUrl: "https://u2e-platform-rq51.vercel.app",
    extraLinks: [
      { label: "Employer Portal", url: "https://u2e-platform-n15f.vercel.app" },
      { label: "Backend API", url: "https://u2e-platform-api.onrender.com" },
    ],
    deploymentNote: "Frontend on Vercel · API on Render",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB Atlas", "REST API"],
    metrics: [
      { value: "2 Portals", label: "Seeker & Admin" },
      { value: "MERN", label: "Full-Stack" },
      { value: "REST API", label: "Express Backend" },
      { value: "Atlas", label: "Cloud DB" },
    ],
    summary:
      "Built and deployed a dual-client hiring platform connecting candidates and administrators through separate React/Vite frontends talking to a Node.js, Express, and MongoDB Atlas backend.",
    problem:
      "Packing candidate discovery and admin moderation into one tangled frontend complicates permissions and bloats the public bundle.",
    architecture: [
      { layer: "01", name: "Seeker Portal", detail: "React + Vite client for browsing roles and applying." },
      { layer: "02", name: "Admin Portal", detail: "Dedicated React + Vite console for managing listings." },
      { layer: "03", name: "Express API", detail: "Node.js service handling auth, validation, and routing." },
      { layer: "04", name: "MongoDB Atlas", detail: "Managed document store for jobs and applications." },
    ],
    decisions: [
      "Split seeker and admin apps cleanly so moderation tools never ship inside the public bundle.",
      "Paired Vercel frontend hosting with a Render backend for independent deployments.",
    ],
    nextUp: [
      "Add real-time status notifications and automated API integration tests.",
      "Introduce structured search indexing and admin audit logs.",
    ],
  },
  {
    slug: "maternalens-ai",
    title: "MaternaLens AI",
    eyebrow: "Edunet × IBM · Healthcare Analytics",
    tagline:
      "Maternal health analytics dashboard and AI Q&A assistant tracking MMR trends using Streamlit and IBM watsonx.ai.",
    status: "Internship Build",
    period: "Aug – Sep 2026",
    featured: false,
    visualType: "default",
    categories: ["ai-ml"],
    githubUrl: "https://github.com/GDAMPraveen/MaternaLens-AI",
    liveUrl: "https://maternalens-ai-mknaw47edrux4hcrlzju98.streamlit.app/",
    deploymentNote: "Streamlit + IBM watsonx.ai",
    stack: ["Python", "Streamlit", "IBM watsonx.ai", "Llama 3.3 70B", "Granite", "Pandas"],
    metrics: [
      { value: "watsonx.ai", label: "LLM Platform" },
      { value: "Llama 3.3 70B", label: "Q&A Model" },
      { value: "MMR Focus", label: "Health Trends" },
      { value: "Streamlit", label: "Dashboard" },
    ],
    summary:
      "Built during the Edunet Foundation × IBM AI & Cloud Analytics internship to inspect maternal mortality ratio (MMR) indicators alongside an interactive Q&A assistant powered by IBM watsonx.ai (Meta Llama 3.3 70B Instruct and Granite).",
    problem:
      "Public maternal health indicators often sit inside static tables, making it slow for non-technical readers to explore trends and ask contextual questions.",
    architecture: [
      { layer: "01", name: "Data Layer", detail: "Structured maternal health datasets processed in Pandas." },
      { layer: "02", name: "Analytics UI", detail: "Streamlit dashboard visualizing regional trends and factors." },
      { layer: "03", name: "watsonx.ai Q&A", detail: "Contextual Q&A backed by Llama 3.3 70B / Granite models." },
    ],
    decisions: [
      "Prioritized fast exploratory filtering and readable visual hierarchy over dense charts.",
      "Integrated IBM watsonx.ai foundation models directly inside Streamlit.",
    ],
    nextUp: [
      "Add citation-grounded retrieval (RAG) over verified public health guidelines.",
      "Add explicit safety guardrails and multilingual summary views.",
    ],
  },
  {
    slug: "ai-fashion-studio",
    title: "AI Fashion Studio",
    eyebrow: "Generative AI · Creative Tooling",
    tagline:
      "Dual-mode generative AI clothing studio with OpenCV image processing and automated ReportLab PDF lookbook export.",
    status: "Completed",
    period: "2026",
    featured: false,
    visualType: "default",
    categories: ["ai-ml"],
    githubUrl: "https://github.com/GDAMPraveen/AI-FASHION-DESIGN-STUDIO",
    liveUrl: "https://ai-fashion-design-studio-5ahq3bqo6xfw567evh96e3.streamlit.app/",
    deploymentNote: "Streamlit + OpenCV + ReportLab",
    stack: ["Python", "Streamlit", "OpenCV", "ReportLab", "Generative AI"],
    metrics: [
      { value: "Dual-Mode", label: "Workflow" },
      { value: "OpenCV", label: "Processing" },
      { value: "ReportLab", label: "PDF Lookbook" },
      { value: "Streamlit", label: "Studio UI" },
    ],
    summary:
      "Interactive generative AI apparel studio pairing dual-mode ideation workflows with OpenCV visual processing and ReportLab export so users can compile generated outfits into polished PDF portfolios.",
    problem:
      "Single image prompts rarely fit a real design workflow—outputs need consistent post-processing and an easy way to package variations into shareable lookbooks.",
    architecture: [
      { layer: "01", name: "Studio UI", detail: "Dual-mode Streamlit workspace guiding garment ideation." },
      { layer: "02", name: "Visual Pipeline", detail: "OpenCV processing for refining and compositing outputs." },
      { layer: "03", name: "PDF Export", detail: "ReportLab generator compiling curated outfits into lookbooks." },
    ],
    decisions: [
      "Treated PDF portfolio export as a first-class step rather than stopping at isolated images.",
    ],
    nextUp: [
      "Add fabric consistency controls and customizable lookbook layout templates.",
    ],
  },
  {
    slug: "sayukta-water-ai",
    title: "SAYUKTA — Water AI",
    eyebrow: "Applied ML · Smart Campus",
    tagline:
      "AI-based water demand forecasting and pump schedule optimization web app built for campus operations and resource efficiency.",
    status: "Deployed on Streamlit",
    period: "2026",
    featured: false,
    visualType: "default",
    categories: ["ai-ml", "research-geo"],
    githubUrl: "https://github.com/GDAMPraveen/AI-Based-Water-Demand-Forecast",
    liveUrl: "https://ai-based-water-demand-forecast-hvc7kkta5oif8bvytmhbp3.streamlit.app/",
    deploymentNote: "Hosted on Streamlit",
    stack: ["Python", "Streamlit", "Time-Series ML", "Optimization"],
    metrics: [
      { value: "Demand AI", label: "Forecasting" },
      { value: "Scheduling", label: "Pump Control" },
      { value: "Streamlit", label: "Deployed App" },
      { value: "Smart Campus", label: "Target Domain" },
    ],
    summary:
      "An interactive forecasting and scheduling application that predicts daily campus water consumption with machine learning and optimizes pumping schedules to reduce water overflow and unnecessary energy draw.",
    problem:
      "Manual pumping schedules routinely over-pump during low-demand intervals or risk shortfall during peak hours, wasting both water and electricity.",
    architecture: [
      { layer: "01", name: "Input Signals", detail: "Tank level, inflow/outflow, and occupancy calendar inputs." },
      { layer: "02", name: "Forecaster", detail: "Time-series ML predictor for daily and peak water demand." },
      { layer: "03", name: "Optimizer", detail: "Constraint-aware scheduling reducing energy draw and overflow." },
      { layer: "04", name: "Dashboard UI", detail: "Interactive Streamlit app for exploring forecasts and schedules." },
    ],
    decisions: [
      "Paired demand forecasting directly with constraint-aware pump scheduling inside one interactive Streamlit dashboard rather than stopping at a standalone forecast chart.",
      "Kept live water- and energy-savings claims decoupled from the demo until validated against real campus sensor telemetry.",
    ],
    nextUp: [
      "Connect to live campus IoT tank sensors to benchmark against real historical consumption.",
      "Extend to multi-campus telemetry for broader municipal-scale scheduling.",
    ],
  },
  {
    slug: "river-interlinking-twin",
    title: "National River Interlinking",
    eyebrow: "Horizon Concept · Network Optimization",
    tagline:
      "Uncertainty-aware, 20-basin national graph model for transferring surplus monsoon water via existing reservoirs under strict quota and e-flow constraints.",
    status: "Upcoming · 2027",
    period: "2027 Roadmap",
    featured: false,
    visualType: "default",
    categories: ["concept", "research-geo"],
    githubUrl: null,
    liveUrl: null,
    deploymentNote: "Concept & formulation · build planned",
    stack: ["Network Flow", "Optimization", "Graph Modeling", "Python"],
    metrics: [
      { value: "20 Basins", label: "National Graph" },
      { value: "Min-Cost Flow", label: "Optimization" },
      { value: "E-Flow", label: "Ocean Constraints" },
      { value: "Quotas", label: "Inter-State Rules" },
    ],
    summary:
      "A Mathematics & Computing research concept framing nationwide water scarcity mitigation as an uncertainty-aware digital twin over a 20-basin graph. Focuses on reusing existing reservoirs to route surplus monsoon water while strictly enforcing inter-state water-sharing quotas and ecological flow to the oceans.",
    problem:
      "India's monsoon rainfall is highly skewed across basins and seasons, yet naive water-transfer models ignore reservoir capacity, ecological outflow requirements, inter-state allocation treaties, and hydrological uncertainty.",
    architecture: [
      { layer: "01", name: "20-Basin Graph", detail: "Directed network linking existing reservoirs, transfer links, and sinks." },
      { layer: "02", name: "Hydrology Layer", detail: "Monsoon inflow uncertainty and seasonal storage physics constraints." },
      { layer: "03", name: "Flow Optimizer", detail: "Constrained network-flow solver routing surplus water without violations." },
      { layer: "04", name: "Policy Guardrails", detail: "Hard constraints preserving inter-state quotas and ocean environmental flow." },
    ],
    decisions: [
      "Scoped around reusing existing reservoirs rather than assuming unconstrained new mega-dam construction.",
      "Treats inter-state water quotas and minimum environmental flow to the oceans as hard feasibility constraints, not soft penalties.",
    ],
    nextUp: [
      "Assemble public basin-level inflow, storage, and quota datasets across the 20-basin graph.",
      "Build the deterministic baseline network-flow solver before introducing stochastic monsoon scenarios.",
    ],
  },
];

const ARCHIVE = [
  {
    name: "Netflix Content Analysis",
    note: "Exploratory analysis & visual storytelling across catalog trends with Pandas and Matplotlib.",
  },
  {
    name: "Movie Analytics",
    note: "Feature exploration and statistical insights over film metadata and performance patterns.",
  },
  {
    name: "Employee Salary Prediction",
    note: "End-to-end regression baseline covering preprocessing, encoding, and evaluation.",
  },
];

function GithubIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ProjectVisual({ type }) {
  const gradId = useId();

  if (type === "hydrogen") {
    return (
      <svg viewBox="0 0 420 165" className="w-full h-full" role="img" aria-label="Split conformal forecast interval plot">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        {[38, 72, 106, 140].map((y) => (
          <line key={y} x1="20" y1={y} x2="400" y2={y} stroke="var(--border)" strokeDasharray="3 5" />
        ))}
        <path
          d="M24,114 Q72,94 120,84 T216,72 T312,50 T396,38 L396,90 T312,100 T216,116 T120,124 Q72,130 24,140 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M24,127 Q72,112 120,104 T216,94 T312,75 T396,64"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M24,125 L64,116 L104,102 L144,107 L184,90 L224,93 L264,82 L304,74 L344,70 L384,63"
          fill="none"
          stroke="var(--sky)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {[[64, 116], [144, 107], [224, 93], [304, 74], [384, 63]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3.4" fill="var(--bg-elevated)" stroke="var(--peach)" strokeWidth="2" />
        ))}
        <text x="24" y="22" fontSize="9" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          90% CONFORMAL BAND · R² = 0.9036
        </text>
      </svg>
    );
  }

  if (type === "quant") {
    const eigenBars = [
      { x: 256, h: 86, sig: true },
      { x: 274, h: 58, sig: true },
      { x: 292, h: 40, sig: true },
      { x: 310, h: 24, sig: false },
      { x: 328, h: 20, sig: false },
      { x: 346, h: 17, sig: false },
      { x: 364, h: 14, sig: false },
      { x: 382, h: 11, sig: false },
    ];
    const cloud = [
      [56, 126], [72, 118], [84, 108], [96, 120], [108, 98],
      [122, 112], [134, 92], [148, 104], [162, 86], [176, 98],
      [190, 82], [116, 84], [140, 74], [168, 68],
    ];
    return (
      <svg viewBox="0 0 420 165" className="w-full h-full" role="img" aria-label="Efficient frontier and RMT spectral eigenvalue chart">
        {/* Left: Efficient frontier */}
        <line x1="36" y1="38" x2="36" y2="140" stroke="var(--border)" strokeWidth="1.2" />
        <line x1="36" y1="140" x2="212" y2="140" stroke="var(--border)" strokeWidth="1.2" />
        {cloud.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.2" fill="var(--sky)" opacity="0.4" />
        ))}
        <path
          d="M52,130 Q74,80 124,62 T204,48"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <circle cx="104" cy="70" r="4" fill="var(--bg-elevated)" stroke="var(--peach)" strokeWidth="2" />
        <text x="112" y="73" fontSize="8" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          HRP
        </text>
        <circle cx="152" cy="54" r="4" fill="var(--bg-elevated)" stroke="var(--sky)" strokeWidth="2" />
        <text x="160" y="57" fontSize="8" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          MVO
        </text>
        {/* Right: RMT eigenvalue spectrum */}
        <line x1="246" y1="140" x2="398" y2="140" stroke="var(--border)" strokeWidth="1.2" />
        <line x1="305" y1="42" x2="305" y2="140" stroke="var(--peach)" strokeDasharray="3 3" strokeOpacity="0.8" />
        {eigenBars.map((b) => (
          <rect
            key={b.x}
            x={b.x}
            y={140 - b.h}
            width="12"
            height={b.h}
            rx="2.5"
            fill={b.sig ? "var(--accent)" : "var(--sky)"}
            opacity={b.sig ? 0.88 : 0.35}
          />
        ))}
        <text x="310" y="52" fontSize="7.5" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          λ+ RMT
        </text>
        <text x="28" y="22" fontSize="9" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          MVO · HRP · RMT SPECTRAL PCA
        </text>
        <text x="392" y="22" textAnchor="end" fontSize="8.5" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          PDE p ≈ 1.90
        </text>
      </svg>
    );
  }

  if (type === "credit") {
    const bars = [
      { label: "DTI RATIO", w: 118, pos: true },
      { label: "UTILIZATION", w: 92, pos: true },
      { label: "DELINQ 2Y", w: 70, pos: true },
      { label: "TENURE", w: -64, pos: false },
      { label: "INCOME", w: -84, pos: false },
    ];
    return (
      <svg viewBox="0 0 420 165" className="w-full h-full" role="img" aria-label="TreeSHAP waterfall attribution diagram">
        <line x1="210" y1="30" x2="210" y2="148" stroke="var(--border)" strokeWidth="1.5" />
        {bars.map((b, idx) => {
          const y = 40 + idx * 22;
          const x = b.pos ? 210 : 210 + b.w;
          return (
            <g key={b.label}>
              <text x="24" y={y + 10} fontSize="9" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
                {b.label}
              </text>
              <rect
                x={x}
                y={y}
                width={Math.abs(b.w)}
                height="13"
                rx="3"
                fill={b.pos ? "var(--peach)" : "var(--accent)"}
                opacity={0.84}
              />
            </g>
          );
        })}
        <text x="24" y="22" fontSize="9" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          TREESHAP · ECOA REASON RANKING
        </text>
      </svg>
    );
  }

  if (type === "wildfire") {
    const cells = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 11; c++) {
        const dist = Math.hypot(c - 6.2, r - 2.1);
        const heat = Math.max(0, 1 - dist / 4.2);
        const fill =
          heat > 0.55
            ? "var(--peach)"
            : heat > 0.25
              ? "var(--blush)"
              : "var(--accent)";
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={30 + c * 33}
            y={36 + r * 22}
            width="28"
            height="17"
            rx="3"
            fill={fill}
            opacity={0.09 + heat * 0.78}
          />
        );
      }
    }
    return (
      <svg viewBox="0 0 420 165" className="w-full h-full" role="img" aria-label="Grad-CAM wildfire saliency grid">
        {cells}
        <circle
          cx={30 + 6.2 * 33 + 14}
          cy={36 + 2.1 * 22 + 8.5}
          r="28"
          fill="none"
          stroke="var(--text-heading)"
          strokeOpacity="0.38"
          strokeDasharray="3 4"
        />
        <text x="30" y="22" fontSize="9" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          GRAD-CAM SALIENCY · 92% RECALL
        </text>
      </svg>
    );
  }

  if (type === "lunar") {
    const zones = [
      { x: 104, y: 74, r: 24, rank: "1" },
      { x: 158, y: 66, r: 16, rank: "2" },
      { x: 108, y: 120, r: 16, rank: "3" },
      { x: 352, y: 74, r: 16, rank: "4" },
      { x: 348, y: 118, r: 14, rank: "5" },
    ];
    return (
      <svg viewBox="0 0 420 165" className="w-full h-full" role="img" aria-label="Chandrayaan-2 landing site hazard map">
        <rect x="28" y="34" width="364" height="110" rx="8" fill="var(--accent)" fillOpacity="0.06" stroke="var(--border)" />
        {[62, 89, 116].map((y) => (
          <line key={y} x1="28" y1={y} x2="392" y2={y} stroke="var(--border)" strokeOpacity="0.55" strokeDasharray="2 5" />
        ))}
        <circle cx="272" cy="92" r="42" fill="var(--peach)" fillOpacity="0.16" stroke="var(--peach)" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="272" cy="92" r="27" fill="var(--peach)" fillOpacity="0.22" stroke="var(--peach)" strokeOpacity="0.6" strokeDasharray="3 3" />
        <circle cx="272" cy="92" r="14" fill="var(--accent)" fillOpacity="0.14" stroke="var(--border)" />
        <circle cx="176" cy="116" r="12" fill="var(--peach)" fillOpacity="0.22" stroke="var(--peach)" strokeOpacity="0.55" />
        {zones.map((z) => (
          <g key={z.rank}>
            <circle cx={z.x} cy={z.y} r={z.r} fill="var(--accent)" fillOpacity="0.1" stroke="var(--accent)" strokeOpacity="0.55" strokeDasharray="3 3" />
            <circle cx={z.x} cy={z.y} r="7.5" fill="var(--bg-elevated)" stroke="var(--sky)" strokeWidth="1.6" />
            <text x={z.x} y={z.y + 3} textAnchor="middle" fontSize="8" fontWeight="600" fill="var(--text-heading)" fontFamily="JetBrains Mono, monospace">
              {z.rank}
            </text>
          </g>
        ))}
        <text x="28" y="22" fontSize="9" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          CHANDRAYAAN-2 · 3D GIS &amp; LANDING ZONES
        </text>
        <text x="392" y="22" textAnchor="end" fontSize="8.5" fill="var(--text-light)" fontFamily="JetBrains Mono, monospace">
          SAFE ≤ 8° · MAX ≤ 12°
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 130" className="w-full h-full" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={65 + i * 72}
          cy={65 + (i % 2 === 0 ? -10 : 12)}
          r={22 + (i % 3) * 8}
          fill="none"
          stroke={i % 2 === 0 ? "var(--accent)" : "var(--sky)"}
          strokeOpacity="0.28"
          strokeWidth="1.3"
        />
      ))}
      <path d="M25,65 Q110,20 210,65 T395,65" fill="none" stroke="var(--peach)" strokeOpacity="0.45" strokeWidth="1.6" />
    </svg>
  );
}

function CaseStudyModal({ project, onClose }) {
  const gridCols =
    project.architecture.length === 3
      ? "md:grid-cols-3"
      : project.architecture.length === 4
        ? "md:grid-cols-2 lg:grid-cols-4"
        : "md:grid-cols-2 lg:grid-cols-5";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl border border-hairline bg-surface-elevated shadow-2xl"
      >
        <div
          style={{ backgroundColor: "var(--nav-bg)" }}
          className="sticky top-0 z-10 backdrop-blur-xl border-b border-hairline px-6 py-4 flex items-center justify-between gap-4"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent truncate">
            {project.eyebrow}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-full border border-hairline bg-surface text-ink hover:border-accent transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <span className="inline-block rounded-full border border-hairline bg-surface px-3 py-0.5 font-mono text-[10px] text-ink-muted">
              {project.status} · {project.period}
            </span>
            <h3 id="case-study-title" className="mt-3 text-3xl sm:text-4xl font-serif text-ink leading-tight">
              {project.title}
            </h3>
            <p className="mt-2 font-serif text-lg text-ink-soft leading-snug">
              {project.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink text-canvas px-4 py-2 text-xs font-medium hover:bg-accent hover:text-white transition-colors"
                >
                  <GithubIcon />
                  View Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-soft border border-accent/40 px-4 py-2 text-xs font-medium text-accent"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {project.slug === "u2e-platform" ? "Candidate Portal" : "Open Live App"}
                </a>
              )}
              {project.extraLinks?.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink-soft hover:border-accent hover:text-accent transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {link.label}
                </a>
              ))}
              <span className="font-mono text-[11px] text-ink-muted">{project.deploymentNote}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface p-3 h-44 sm:h-52 overflow-hidden">
            <ProjectVisual type={project.visualType} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-hairline bg-surface p-4">
                <div className="font-serif text-xl sm:text-2xl text-ink leading-none">{m.value}</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-1.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-serif text-xl text-ink">Overview</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.summary}</p>
            </div>
            <div>
              <h4 className="font-serif text-xl text-ink">Problem Framing</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.problem}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-hairline bg-surface p-5">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                System Architecture
              </span>
              <span className="font-mono text-[10px] text-ink-muted">
                {project.architecture.length} layers
              </span>
            </div>
            <div className={`grid grid-cols-1 ${gridCols} gap-3`}>
              {project.architecture.map((layer, idx) => (
                <div key={layer.layer} className="relative">
                  <div className="h-full rounded-xl border border-hairline bg-surface-elevated p-3.5">
                    <span className="font-mono text-[10px] text-accent">LAYER {layer.layer}</span>
                    <p className="text-xs font-semibold text-ink mt-1 leading-snug">{layer.name}</p>
                    <p className="text-[11px] leading-relaxed text-ink-muted mt-1.5">{layer.detail}</p>
                  </div>
                  {idx < project.architecture.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden lg:block w-3.5 h-3.5 text-accent/60 absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 bg-surface rounded-full"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-hairline bg-surface p-5">
              <h4 className="font-serif text-xl text-ink flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Key Engineering Decisions
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm leading-relaxed text-ink-soft list-disc pl-5">
                {project.decisions.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface p-5">
              <h4 className="font-serif text-xl text-ink flex items-center gap-2">
                <Compass className="w-4 h-4 text-accent" />
                Next Production Upgrades
              </h4>
              <ul className="mt-3 space-y-2 text-xs sm:text-sm leading-relaxed text-ink-soft list-disc pl-5">
                {project.nextUp.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-hairline flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-hairline bg-surface px-3 py-1 font-mono text-[11px] text-ink-soft"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [category, setCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const filtered = useMemo(() => {
    if (category === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(category));
  }, [category]);

  const flagships = filtered.filter((p) => p.featured);
  const secondary = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 sm:py-28 border-t border-hairline bg-surface">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading + Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-accent mb-4">
              <span className="opacity-70">02</span>
              <span className="h-px w-8 bg-accent/40" aria-hidden="true" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif leading-[1.08] tracking-tight text-ink">
              Systems built to prove rigor beyond notebooks.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Filter flagship builds, deployed apps, geospatial CV pipelines, and
              upcoming concepts. Open any card for its architecture and trade-offs.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? "bg-ink text-canvas border-ink"
                      : "bg-surface-elevated text-ink-soft border-hairline hover:border-accent hover:text-ink"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Grid */}
        {flagships.length > 0 && (
          <motion.div
            key={`flag-${category}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {flagships.map((project, idx) => {
              const isWide =
                flagships.length > 1 &&
                flagships.length % 2 === 1 &&
                idx === flagships.length - 1;

              return (
                <article
                  key={project.slug}
                  style={{ boxShadow: "var(--shadow)" }}
                  className={`group rounded-2xl border border-hairline bg-surface-elevated overflow-hidden flex flex-col transition-colors duration-300 hover:border-accent/50 ${
                    isWide ? "lg:col-span-2 lg:grid lg:grid-cols-12" : ""
                  }`}
                >
                  <div
                    className={`bg-canvas p-3 overflow-hidden border-hairline ${
                      isWide
                        ? "h-44 sm:h-48 lg:h-full lg:col-span-5 border-b lg:border-b-0 lg:border-r flex items-center"
                        : "h-44 sm:h-48 border-b"
                    }`}
                  >
                    <ProjectVisual type={project.visualType} />
                  </div>

                  <div className={`p-6 sm:p-7 flex-1 flex flex-col ${isWide ? "lg:col-span-7" : ""}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-accent">
                        {project.eyebrow}
                      </span>
                      <span className="rounded-full border border-hairline bg-surface px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl sm:text-3xl font-serif text-ink">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left hover:text-accent transition-colors"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {project.tagline}
                    </p>

                    <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-hairline">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-mono text-xs sm:text-[13px] font-medium text-ink">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-ink-muted mt-0.5 leading-tight">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted border border-hairline"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      <div className="flex items-center gap-3 text-xs text-ink-muted">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                          >
                            <GithubIcon />
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </motion.div>
        )}

        {/* Secondary & Concept Row */}
        {secondary.length > 0 && (
          <motion.div
            key={`sec-${category}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className={`mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 ${
              secondary.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {secondary.map((project) => (
              <article
                key={project.slug}
                style={{ boxShadow: "var(--shadow)" }}
                className="rounded-2xl border border-hairline bg-surface-elevated p-5 flex flex-col justify-between transition-colors hover:border-accent/50"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-accent">
                    {project.status}
                  </span>
                  <h3 className="text-xl font-serif text-ink mt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left hover:text-accent transition-colors"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-soft mt-2">
                    {project.tagline}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-hairline flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="font-medium text-ink hover:text-accent inline-flex items-center gap-1 transition-colors"
                  >
                    Details <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} live app`}
                        className="text-ink-muted hover:text-accent transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} repository on GitHub`}
                        className="text-ink-muted hover:text-accent transition-colors"
                      >
                        <GithubIcon />
                      </a>
                    )}
                    {!project.liveUrl && !project.githubUrl && (
                      <span className="font-mono text-[10px] text-ink-muted">Planned</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        )}

        {/* Foundational Analytics Archive */}
        <div className="mt-10 rounded-2xl border border-hairline bg-surface-elevated/70 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Foundational Analytics Archive
            </span>
            <span className="text-xs text-ink-muted">
              Early Python &amp; Scikit-learn builds that led into the flagships above
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ARCHIVE.map((item) => (
              <div key={item.name} className="rounded-xl bg-surface border border-hairline p-4">
                <h4 className="font-sans text-sm font-medium text-ink">{item.name}</h4>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
