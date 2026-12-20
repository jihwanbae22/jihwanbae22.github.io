// Curated Research Lines & Side Projects — Jihwan Bae
// Each item includes rich structured sections (overview, methodology, findings, outputs)
// for the dedicated in-page detail view.

window.EXHIBITION_WORKS = [
  {
    id: "multisensory-hrv-eeg",
    type: "research",
    plate: "01",
    shortLabel: "HRV & EEG Alertness",
    year: "2025 — 2027",
    category: "Research · Human Factors",
    venue: "Ergonomics (Under Review) · 2027 IISE Oral Presentation",
    title: "Multisensory Vehicle Stimulation: HRV & EEG Measures of Alertness and Mood",
    authors: "Bae, J., Nasir, M., Pitts, B. J., & Yu, D.",
    tags: ["Physiological Sensing", "HRV (RMSSD)", "EEG Engagement", "Experimental Design", "Purdue–Ford"],
    summary:
      "Purdue–Ford study evaluating how physiological signals (HRV and EEG) track within-participant shifts in driver alertness and mood during multisensory in-vehicle stimulation.",
    overview:
      "Driver drowsiness and declining vigilance remain major safety risks in both manual and partially automated vehicles. While self-reported ratings can capture perceived alertness and mood, they cannot be collected continuously without disrupting driving. In collaboration with Ford Motor Company at Purdue University's HEAL Lab, this study investigates whether passive physiological sensing — specifically heart rate variability (HRV) and electroencephalography (EEG) — reliably tracks within-participant changes in alertness and affective state across baseline, multisensory stimulation, and post-stimulation periods.",
    methodology:
      "We analyzed multimodal physiological and subjective time-series data collected from human-subject simulator trials across three experimental periods (Baseline, Stimulation, and Post-stimulation). Continuous ECG signals were processed to extract RMSSD (a vagally mediated HRV metric), while multichannel EEG recordings were transformed into frequency-band engagement indices. We modeled period-specific within-participant associations between physiological changes and self-reported alertness and mood scores while accounting for individual baselines.",
    findings:
      "Multisensory vehicle stimulation produced significant gains in both self-reported alertness and mood compared to baseline. Crucially, within-participant increases in RMSSD showed strong, statistically significant positive concurrent associations with improvements in mood (r = .66, p = .006) and alertness (r = .61, p = .020) during stimulation, demonstrating the value of cardiac autonomic markers alongside EEG for real-time driver state monitoring.",
    outputs: [
      "Manuscript Under Review — Ergonomics: Within-Participant Associations of Heart Rate Variability and EEG With Self-Reported Alertness and Mood During In-Vehicle Multisensory Stimulation.",
      "Oral Presentation (Abstract Accepted) — 2027 IISE Annual Conference & Expo, Louisville, KY (May 2027)."
    ],
    citation:
      "Bae, J., Nasir, M., Pitts, B., & Yu, D. Within-Participant Associations of Heart Rate Variability and EEG With Self-Reported Alertness and Mood During In-Vehicle Multisensory Stimulation. Ergonomics, under review.",
    thumbnail: "img/thumb_hrv_eeg.jpg",
    image: "img/fig_ergonomics.png",
    figureCaption: "Period-specific within-participant concurrent associations of RMSSD and EEG engagement index with changes in self-reported mood and alertness."
  },
  {
    id: "healthcare-choice-experience",
    type: "research",
    plate: "02",
    shortLabel: "Healthcare Choice",
    year: "2025 — 2026",
    category: "Research · Behavioral Modeling",
    venue: "Journal of Choice Modelling (Under Review) · KAIST CSD Lab M.S. Thesis · KIIE 2025 & 2026",
    title: "Constructed Experience Measure and Hospital Choice: Decomposing Preference Heterogeneity and State Dependence",
    authors: "Bae, J., Kim, J., & Lee, T. (Complex System Design Laboratory, KAIST)",
    tags: ["Discrete Choice Modeling", "CMA-ES", "MLE", "State Dependence", "KAIST CSD Lab"],
    summary:
      "KAIST CSD Lab research & M.S. thesis disentangling how prior clinical experiences transfer across related choice contexts to shape hospital selection.",
    overview:
      "When patients select a hospital for a major procedure such as total knee arthroplasty, their decisions are shaped not only by observable hospital attributes (distance, quality, volume) but also by accumulated prior healthcare encounters — often across different departments or milder conditions. Standard choice models typically assume repeated choices occur in identical contexts, conflating true state dependence (loyalty or familiarity formed through experience) with persistent unobserved preference heterogeneity.",
    methodology:
      "We formulated a bi-level Outer–Inner estimation framework. The outer loop uses Covariance Matrix Adaptation Evolution Strategy (CMA-ES) to optimize history-construction hyperparameters governing how general healthcare experience and alternative-specific momentum decay and transfer across non-identical visits. Given each constructed experience profile, the inner loop estimates structural discrete choice parameters via Maximum Likelihood Estimation (MLE), minimizing profiled negative log-likelihood on large-scale Korean National Health Insurance cohort records.",
    findings:
      "Separating general patient-level experience from hospital-specific momentum significantly improves out-of-sample choice prediction and reveals distinct behavioral mechanisms: general healthcare experience alters sensitivity to clinical attributes (preference heterogeneity), whereas hospital-specific familiarity drives direct repeat-selection tendencies (state dependence). Counterfactual simulations quantify how experience shifts patient flow across tertiary, general, and primary care facilities.",
    outputs: [
      "Manuscript Under Review — Journal of Choice Modelling: Modeling Experience Effects from Related but Non-Identical Choice Contexts.",
      "KAIST M.S. Thesis (2026, CSD Lab) — Constructed Experience Measure and Hospital Choice: Decomposing Preference Heterogeneity and State Dependence.",
      "SSRN Working Paper — Decomposing Experience Effects in Hospital Choice: State Dependence and Preference Evolution.",
      "2026 KIIE Annual Spring Conference (Gyeongju) — Constructed Experience Measure and Hospital Choice: Decomposing Preference Heterogeneity and State Dependence.",
      "2025 KIIE Annual Fall Conference (Daejeon) — Disentangling Experience and Attribute Effects in State-Dependent Hospital Choice Model."
    ],
    citation:
      "Bae, J., Kim, J., & Lee, T. Modeling Experience Effects from Related but Non-Identical Choice Contexts. Journal of Choice Modelling, under review.",
    links: [
      { label: "SSRN Working Paper ↗", url: "https://doi.org/10.2139/ssrn.5803625" },
      { label: "KIIE 2025 Slides (PDF) ↗", url: "docs/KIIE_2025_Hospital_Choice_Slides.pdf" }
    ],
    thumbnail: "img/fig_jocm_defense.png",
    image: "img/fig_kiie2025_hospital.png",
    figureCaption: "Counterfactual simulation of expected patient volume and relative market share across Seoul and Non-Seoul tertiary, general, and primary care hospitals as experience increases."
  },
  {
    id: "epidemic-scenario-projection",
    type: "research",
    plate: "03",
    shortLabel: "Epidemic Projection",
    year: "2025 — 2026",
    category: "Research · Healthcare Systems",
    venue: "2026 Winter Simulation Conference · KIIE 2025 · NMC Project",
    title: "Semi-Mechanistic Epidemic Scenario Projection with Empirical Temporal Dynamics",
    authors: "Kim, M., Kim, J., Bae, J., & Lee, T.",
    tags: ["Extended Kalman Smoother", "Bayesian Filtering", "SEIQRV", "Simulation", "Pandemic-X"],
    summary:
      "A semi-mechanistic data-assimilation framework reconstructing latent transmission dynamics to project realistic Pandemic-X healthcare demand scenarios.",
    overview:
      "Preparedness planning for hypothetical future infectious disease outbreaks ('Pandemic-X') requires projecting plausible surges in essential healthcare and isolation-bed demand. Purely mechanistic compartmental models (such as SEIR) allow policymakers to specify explicit scenario assumptions (variant transmissibility, vaccination uptake), but they generate overly smooth trajectories that miss the irregular temporal fluctuations driven by human behavior and policy shifts in real outbreaks.",
    methodology:
      "Developed as part of the National Medical Center (NMC) preparedness project, our semi-mechanistic framework couples an age-structured SEIQRV epidemic simulator with a latent time-varying transmission component. First, an Extended Kalman Smoother (EKS) and Bayesian filtering reconstruct historical latent transmission trajectories from South Korean COVID-19 case and vaccination records. Second, Analog-Based Stochastic Continuation (ASC) uses GRU-learned context embeddings to sample realistic 14-day historical continuations recursively under hypothetical scenario parameters.",
    findings:
      "Across 500+ stochastic replications under identical scenario assumptions, the framework generates diverse, realistic epidemic waves that preserve empirical temporal variability while remaining faithful to explicit policy and variant assumptions (e.g., contrasting observed vaccination rollouts against no-vaccination baselines). This enables more robust stress-testing of national hospital capacity.",
    outputs: [
      "Conference Proceedings — Proceedings of the 2026 Winter Simulation Conference: Semi-Mechanistic Epidemic Scenario Projection with Empirical Temporal Dynamics.",
      "2025 KIIE Annual Fall Conference (Daejeon) — Emulating Pandemic-X Scenarios: A Semi-Mechanistic Framework with Bayesian Filtering."
    ],
    citation:
      "Kim, M., Kim, J., Bae, J., & Lee, T. (2026). Semi-Mechanistic Epidemic Scenario Projection with Empirical Temporal Dynamics. In Proceedings of the 2026 Winter Simulation Conference.",
    links: [
      { label: "WSC 2026 Poster (PDF) ↗", url: "docs/WSC_2026_Poster.pdf" },
      { label: "KIIE 2025 Slides (PDF) ↗", url: "docs/KIIE_2025_PandemicX_Slides.pdf" }
    ],
    image: "img/fig_wsc2026.png",
    figureCaption: "Latent component reconstruction stage of the Scenario Projection Framework using an Extended Kalman Smoother coupled with an age-structured SEIQRV simulator."
  },
  {
    id: "han-river-recycling-ios",
    type: "project",
    plate: "04",
    shortLabel: "Han River iOS App",
    year: "2020",
    category: "Side Project · iOS Bootcamp",
    venue: "Swift 5 · Google Maps SDK · Genetic Algorithm",
    title: "Hannun (한눈): Smart Han River Waste Collection & Shortest-Route iOS App",
    authors: "Bae, J. & Team Hankkang",
    tags: ["Swift 5", "iOS", "Google Maps SDK", "Firebase", "Genetic Algorithm"],
    summary:
      "An iOS field application ingesting drone-detected Han River litter coordinates and computing optimal collection routes via a Genetic Algorithm.",
    overview:
      "Sanitation workers patrolling Seoul's expansive Han River parks spend substantial time locating scattered waste clusters across wide riverside zones. Built during the NAVER Connect Foundation iOS development program, 'Hannun (한눈)' bridges aerial computer-vision detection with mobile field operations — giving workers an immediate map of detected waste points and an optimized walking/driving collection sequence.",
    methodology:
      "Built natively in Swift 5 (Xcode 12) integrating the Google Maps iOS SDK and Google Firebase Realtime Database. Drone-detected litter coordinates are streamed into Firebase and rendered as interactive map markers with live collection-status toggles. To solve the multi-stop routing problem (TSP) in real time, we implemented a Genetic Algorithm module that computes and draws the shortest collection path across all active uncollected markers from the user's current GPS location.",
    findings:
      "Delivered a working end-to-end iOS prototype supporting real-time GPS tracking, live marker updates, one-tap collection confirmation, and automated shortest-route overlay (demonstrated across multi-stop campus and riverside test scenarios).",
    outputs: [
      "Full Swift 5 iOS codebase, Firebase real-time sync schema, and Genetic Algorithm routing module published on GitHub."
    ],
    github: "https://github.com/jihwanbae22/IOS_App_Development_Han_River_Recyc",
    image: "img/fig_hanriver_ios.png",
    figureCaption: "iOS simulator view showing live waste markers and the Genetic Algorithm-computed shortest collection route (950.35m)."
  },
  {
    id: "multimodal-fashion-recommender",
    type: "project",
    plate: "05",
    shortLabel: "Multimodal Recommender",
    year: "2023",
    category: "Side Project · KUIAI Hackathon",
    venue: "Korea University AI Hackathon · Team RPyKnow",
    title: "Multimodal Fashion Influencer Recommendation Platform (NLP + Computer Vision)",
    authors: "Bae, J. & Team RPyKnow",
    tags: ["Multimodal ML", "NLP Embeddings", "Computer Vision", "Recommender Systems", "Python"],
    summary:
      "A multimodal recommendation engine pairing NLP hashtag embeddings with computer-vision style features to match users with fashion influencers.",
    overview:
      "Discovering fashion influencers who match a user's personal aesthetic is difficult when relying solely on keyword search or popularity rankings — text hashtags are noisy, while pure image matching misses contextual style intent. Developed for the 2023 Korea University AI Hackathon (KUIAI), Team RPyKnow built a multimodal matching platform that analyzes both what users write and what they visually post on Instagram.",
    methodology:
      "We engineered a dual-stream retrieval pipeline in Python. The text branch trains NLP embeddings over fashion hashtags to map user captions into structured style categories, while the vision branch extracts visual garment and outfit representations from Instagram feed images. Both modalities are fused into a joint similarity space to rank influencers whose visual style and semantic tags align most closely with the user's profile (including a cold-start fallback flow for users without active feeds).",
    findings:
      "Successfully demonstrated an end-to-end multimodal recommendation prototype and web interface during the KUIAI Hackathon, showing noticeably more coherent style recommendations than single-modality hashtag or image-only baselines.",
    outputs: [
      "Complete Jupyter notebook pipeline, multimodal feature extraction code, and final hackathon presentation on GitHub."
    ],
    github: "https://github.com/jihwanbae22/KUIAI-HACKATON",
    image: "img/fig_kuiai_hackathon.jpg",
    figureCaption: "Conceptual diagram of the dual-stream NLP hashtag embedding and Computer Vision style clustering architecture."
  },
  {
    id: "kounosoft-vision-pipeline",
    type: "project",
    plate: "06",
    shortLabel: "360° Vision Pipeline",
    year: "2023",
    category: "Applied Project · KOUNOSOFT",
    venue: "Industry–University Cooperation · MODE360",
    title: "Automated 360° Multi-Angle Image Acquisition & Preprocessing Pipeline",
    authors: "Bae, J. (Research Intern, KOUNOSOFT)",
    tags: ["Computer Vision", "MODE360", "Data Pipeline", "Python", "Industrial QA"],
    summary:
      "An automated multi-angle raw-data capture, structuring, and preprocessing pipeline built with MODE360 hardware for counterfeit-identification AI.",
    overview:
      "Training reliable computer-vision models for physical counterfeit detection requires thousands of consistent, multi-angle, high-resolution product images captured under controlled lighting. During an Industry–University Cooperation internship at KOUNOSOFT, manual file organization and inconsistent raw captures from 360-degree studio rigs created a major bottleneck in dataset preparation.",
    methodology:
      "Using MODE360 multi-camera optical capture hardware, I designed and implemented a standardized Python ingestion and preprocessing pipeline. The scripts automate batch image extraction across camera elevation tiers, enforce deterministic SKU/angle/tier naming conventions, validate capture completeness, and prepare clean, model-ready image directories for downstream counterfeit-detection training.",
    findings:
      "Eliminated manual renaming errors and dramatically reduced raw-to-training dataset turnaround time across multi-tier product capture batches, providing a reproducible dataset backbone for the security firm's vision team.",
    outputs: [
      "Production Python automation scripts for MODE360 batch ingestion and file structuring published on GitHub."
    ],
    github: "https://github.com/jihwanbae22/Industry-University-Collaboration-at-kounosoft-",
    image: "img/fig_kounosoft.jpg",
    figureCaption: "Schematic representation of the 360-degree multi-angle optical capture and automated dataset standardization pipeline."
  }
];
