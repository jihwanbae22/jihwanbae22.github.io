// Curated Research Lines & Side Projects — Jihwan Bae
// Deduplicated into 3 core research lines + 3 applied/side projects.
// To add a new project later, append an object to EXHIBITION_WORKS below.

window.EXHIBITION_WORKS = [
  {
    id: "multisensory-hrv-eeg",
    plate: "01",
    shortLabel: "HRV & EEG Alertness",
    year: "2025–2027",
    category: "Research · Human Factors",
    venue: "Ergonomics (Under Review) · 2027 IISE Oral Presentation",
    title: "Multisensory Vehicle Stimulation: HRV & EEG Measures of Alertness and Mood",
    authors: "Bae, J., Nasir, M., Pitts, B. J., & Yu, D.",
    medium: "Physiological Sensing · HRV & EEG · Experimental Design",
    description:
      "Purdue–Ford collaborative study investigating within-participant associations between objective physiological signals (heart rate variability and EEG engagement) and self-reported alertness and mood during in-vehicle multisensory stimulation.",
    outputs: [
      "Manuscript Under Review — Ergonomics: Within-Participant Associations of Heart Rate Variability and EEG With Self-Reported Alertness and Mood During In-Vehicle Multisensory Stimulation.",
      "Oral Presentation (Abstract Accepted) — 2027 IISE Annual Conference & Expo, Louisville, KY (May 2027)."
    ],
    citation:
      "Bae, J., Nasir, M., Pitts, B., & Yu, D. Within-Participant Associations of Heart Rate Variability and EEG With Self-Reported Alertness and Mood During In-Vehicle Multisensory Stimulation. Ergonomics, under review.",
    image: "img/fig_ergonomics.png"
  },
  {
    id: "healthcare-choice-experience",
    plate: "02",
    shortLabel: "Healthcare Choice",
    year: "2025–2026",
    category: "Research · Behavioral Modeling",
    venue: "Journal of Choice Modelling (Under Review) · KIIE 2025 & 2026",
    title: "Modeling Experience Effects in Healthcare Choice: State Dependence & Heterogeneity",
    authors: "Bae, J., Kim, J., & Lee, T.",
    medium: "Econometric Choice Modeling · CMA-ES & MLE · Clinical Data",
    description:
      "Develops an outer-inner (CMA-ES / MLE) statistical framework to construct experience measures across related yet non-identical clinical choice contexts, disentangling true state dependence from unobserved preference heterogeneity using patient records.",
    outputs: [
      "Manuscript Under Review — Journal of Choice Modelling: Modeling Experience Effects from Related but Non-Identical Choice Contexts.",
      "2026 KIIE Annual Spring Conference (Gyeongju) — Constructed Experience Measure and Hospital Choice.",
      "2025 KIIE Annual Fall Conference (Daejeon) — Disentangling Experience and Attribute Effects in a State-Dependent Hospital Choice Model."
    ],
    citation:
      "Bae, J., Kim, J., & Lee, T. Modeling Experience Effects from Related but Non-Identical Choice Contexts. Journal of Choice Modelling, under review.",
    image: "img/fig_jocm.png"
  },
  {
    id: "epidemic-scenario-projection",
    plate: "03",
    shortLabel: "Epidemic Projection",
    year: "2025–2026",
    category: "Research · Healthcare Systems",
    venue: "2026 Winter Simulation Conference · KIIE 2025 · NMC Project",
    title: "Semi-Mechanistic Epidemic Scenario Projection with Empirical Temporal Dynamics",
    authors: "Kim, M., Kim, J., Bae, J., & Lee, T.",
    medium: "Extended Kalman Smoother · Bayesian Filtering · Simulation",
    description:
      "A semi-mechanistic data-assimilation and analog-continuation framework reconstructing latent transmission dynamics from COVID-19 records to project hypothetical Pandemic-X healthcare demand scenarios for the National Medical Center.",
    outputs: [
      "Conference Proceedings — Proceedings of the 2026 Winter Simulation Conference: Semi-Mechanistic Epidemic Scenario Projection with Empirical Temporal Dynamics.",
      "2025 KIIE Annual Fall Conference (Daejeon) — Emulating Pandemic-X Scenarios: A Semi-Mechanistic Framework with Bayesian Filtering."
    ],
    citation:
      "Kim, M., Kim, J., Bae, J., & Lee, T. (2026). Semi-Mechanistic Epidemic Scenario Projection with Empirical Temporal Dynamics. In Proceedings of the 2026 Winter Simulation Conference.",
    image: "img/fig_wsc2026.png"
  },
  {
    id: "han-river-recycling-ios",
    plate: "04",
    shortLabel: "Han River iOS App",
    year: "2020",
    category: "Side Project · iOS Bootcamp",
    venue: "Swift 5 · Google Maps SDK · Genetic Algorithm",
    title: "Hannun (한눈): Smart Han River Waste Collection & Shortest-Route iOS App",
    authors: "Bae, J. & Team Hankkang",
    medium: "Swift 5 · Google Maps iOS SDK · Firebase Realtime DB · Genetic Algorithm",
    description:
      "Built during an iOS development program to help sanitation workers along the Han River. Ingests drone-detected litter coordinates via Firebase Realtime Database, visualizes live markers on Google Maps, and computes optimal shortest collection routes using a Genetic Algorithm.",
    outputs: [
      "Live marker visualization, collection status tracking, and shortest-route pathfinding on iOS."
    ],
    github: "https://github.com/jihwanbae22/IOS_App_Development_Han_River_Recyc",
    image: "img/fig_hanriver_ios.png"
  },
  {
    id: "multimodal-fashion-recommender",
    plate: "05",
    shortLabel: "Multimodal Recommender",
    year: "2023",
    category: "Side Project · KUIAI Hackathon",
    venue: "Korea University AI Hackathon · Team RPyKnow",
    title: "Multimodal Fashion Influencer Recommendation Platform (NLP + Computer Vision)",
    authors: "Bae, J. & Team RPyKnow",
    medium: "NLP Hashtag Embeddings · Computer Vision · Multimodal Retrieval",
    description:
      "Developed a multimodal recommendation system for the Korea University AI Hackathon that pairs NLP hashtag similarity modeling with computer-vision style extraction from Instagram feeds to recommend matching fashion influencers.",
    outputs: [
      "End-to-end multimodal pipeline combining text embeddings and visual feature similarity."
    ],
    github: "https://github.com/jihwanbae22/KUIAI-HACKATON",
    image: "img/fig_kuiai_hackathon.jpg"
  },
  {
    id: "kounosoft-vision-pipeline",
    plate: "06",
    shortLabel: "360° Vision Pipeline",
    year: "2023",
    category: "Applied Project · KOUNOSOFT",
    venue: "Industry–University Cooperation · MODE360",
    title: "Automated 360° Multi-Angle Image Acquisition & Preprocessing Pipeline",
    authors: "Bae, J. (Research Intern, KOUNOSOFT)",
    medium: "Python · MODE360 Optical Rig · Automated Dataset Pipeline",
    description:
      "Designed and automated a raw-data capture, renaming, and preprocessing pipeline using MODE360 multi-angle photography hardware to train a security firm's counterfeit-identification computer vision model.",
    outputs: [
      "Standardized multi-angle image ingestion and batch preprocessing scripts in Python."
    ],
    github: "https://github.com/jihwanbae22/Industry-University-Collaboration-at-kounosoft-",
    image: "img/fig_kounosoft.jpg"
  }
];
