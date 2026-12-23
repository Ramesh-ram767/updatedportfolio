// Project data is strictly data-driven and avoids inventing metrics, user counts,
// deployment claims, or fake URLs. Leave unknown URLs/images as null until verified.
// Buttons for Live Demo, GitHub, and LinkedIn render only when their URL is set.

export const projects = [
  {
    id: 'agripredict-ai',
    title: 'AgriPredict AI',
    category: 'AI/ML · AgriTech',
    year: null,
    status: 'Featured Project',
    description:
      'An AI-powered agricultural platform designed to help farmers make informed decisions through crop yield prediction, fertilizer recommendations, satellite imagery, and weather-related insights.',
    overview:
      'AgriPredict AI brings together predictive modeling and environmental context into one accessible platform focused on practical decision support for farmers.',
    problem:
      'Small and medium-scale farmers often lack unified, easy-to-understand insights combining crop predictions, nutrient guidance, satellite observations, and local weather conditions.',
    solution:
      'Designed as an AI-assisted agricultural platform exploring crop yield prediction, fertilizer recommendations, satellite imagery analysis, and weather API integrations.',
    image: null, // TODO: Add verified screenshot (import from src/assets/projects/)
    placeholderIcon: 'Sprout',
    technologies: [
      'Python',
      'CatBoost',
      'Machine Learning',
      'Google Earth Engine',
      'Sentinel-2',
      'JavaScript',
      'Weather APIs',
    ],
    features: [
      'Crop yield prediction workflow',
      'Fertilizer recommendation concepts',
      'Satellite imagery context (Sentinel-2 / Earth Engine)',
      'Weather-related insights integration',
    ],
    contribution: 'Details pending confirmation from the project repository.',
    githubUrl: null, // TODO: Add verified GitHub repository URL
    liveUrl: null, // TODO: Add verified live deployment URL
    linkedinUrl: null, // TODO: Add verified LinkedIn post URL
    needsVerification: true,
  },
  {
    id: 'civic-resolve-ai',
    title: 'Civic Resolve AI',
    category: 'AI/ML · Computer Vision · Social Impact',
    year: null,
    status: 'Featured Project',
    description:
      'An AI-powered civic issue prioritization platform that uses computer vision and multiple factors to assess reported civic problems and help prioritize their resolution.',
    overview:
      'Civic Resolve AI applies modern computer vision models to analyze citizen-reported issues and support structured prioritization for faster resolution.',
    problem:
      'Municipal teams frequently receive large volumes of uncategorized civic complaints, making it difficult to assess urgency and allocate response resources fairly.',
    solution:
      'Combines vision-language and detection models with multi-factor evaluation to inspect reported issues and organize them by priority.',
    image: null, // TODO: Add verified screenshot (import from src/assets/projects/)
    placeholderIcon: 'ScanEye',
    technologies: [
      'YOLO11n',
      'CLIP',
      'BLIP',
      'DINOv2',
      'Python',
      'FastAPI',
      'Node.js',
    ],
    features: [
      'Automated visual assessment of civic reports',
      'Multi-model computer vision pipeline exploration',
      'Multi-factor issue prioritization approach',
      'API-driven backend architecture',
    ],
    contribution: 'Details pending confirmation from the project repository.',
    githubUrl: null, // TODO: Add verified GitHub repository URL
    liveUrl: null, // TODO: Add verified live deployment URL
    linkedinUrl: null, // TODO: Add verified LinkedIn post URL
    needsVerification: true,
  },
  {
    id: 'our-little-universe',
    title: 'OUR LITTLE UNIVERSE',
    category: 'Full Stack · Creative Web App',
    year: null,
    status: 'Featured Project',
    description:
      'A creative couple-memory web application featuring ASCII art generation, shared memories, photo uploads, interactive painting experiences, and playful animations.',
    overview:
      'OUR LITTLE UNIVERSE is a full-stack creative web app designed as an interactive personal space for saving memories and creating expressive digital keepsakes.',
    problem:
      'Standard photo albums feel static and impersonal when capturing shared moments, creative doodles, and interactive memories together.',
    solution:
      'Built a warm, animated web experience uniting authentication, cloud photo storage, ASCII art generation, and interactive canvas painting.',
    image: null, // TODO: Add verified screenshot (import from src/assets/projects/)
    placeholderIcon: 'Sparkles',
    technologies: [
      'React',
      'Vite',
      'Supabase',
      'Authentication',
      'Storage',
      'JavaScript',
      'CSS',
    ],
    features: [
      'ASCII art generator experience',
      'Memory wall and photo uploads',
      'Interactive painting canvas',
      'User authentication and storage via Supabase',
    ],
    contribution: 'Details pending confirmation from the project repository.',
    githubUrl: null, // TODO: Add verified GitHub repository URL
    liveUrl: null, // TODO: Add verified live deployment URL
    linkedinUrl: null, // TODO: Add verified LinkedIn post URL
    needsVerification: true,
  },
  {
    id: 'dead-reckoning-system',
    title: 'Dead Reckoning System',
    category: 'Software Engineering · Navigation',
    year: null,
    status: 'Prototype',
    description:
      'An intelligent dead-reckoning prototype designed to maintain navigation estimates when GNSS/GPS signals become unreliable, using inertial navigation concepts and adaptive filtering.',
    overview:
      'This software engineering prototype explores continuous positioning estimation during simulated GNSS/GPS dropouts using inertial navigation and adaptive filtering techniques.',
    problem:
      'Satellite navigation signals can degrade or drop in tunnels, dense urban corridors, and obstructed environments, leaving systems without reliable position updates.',
    solution:
      'Prototypes an Adaptive Extended Kalman Filter workflow paired with interactive map visualization to estimate trajectories during signal interruptions.',
    image: null, // TODO: Add verified screenshot (import from src/assets/projects/)
    placeholderIcon: 'Compass',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Adaptive Extended Kalman Filter',
      'OpenStreetMap',
    ],
    features: [
      'Prototype navigation estimate visualization on OpenStreetMap',
      'Inertial navigation and adaptive filtering exploration',
      'GNSS/GPS dropout scenario modeling',
      'Responsive TypeScript web interface',
    ],
    contribution: 'Details pending confirmation from the project repository.',
    githubUrl: null, // TODO: Add verified GitHub repository URL
    liveUrl: null, // TODO: Add verified live deployment URL
    linkedinUrl: null, // TODO: Add verified LinkedIn post URL
    needsVerification: true,
  },
];
