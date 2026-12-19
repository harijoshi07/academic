// content.ts — All site content in one place. Fill in your own details.

export const basePath = '/academic'

export const prefixPath = (src: string) => {
  if (!src) return src
  if (src.startsWith('http') || src.startsWith('mailto:') || src.startsWith('data:')) return src
  if (src.startsWith(basePath + '/') || src === basePath) return src
  return `${basePath}${src.startsWith('/') ? '' : '/'}${src}`
}

export interface Publication {
  id: string
  year: number
  type: 'preprint' | 'conference' | 'journal' | 'demonstration'
  venue: string
  title: string
  authors: string
  abstract: string
  contribution: string
  status: string
  links: { label: string; href: string }[]
}

export interface ResearchInvestigation {
  id: string
  title: string
  context: string
  question: string
  methodology: string
  findings: string
  systemsFocus: string
  tags: string[]
  links: { label: string; href: string }[]
}

export interface Project {
  id: string
  title: string
  category: string
  description: string
  summary?: string
  systemsFocus: string
  tags: string[]
  status: 'Active' | 'Archived'
  links: { label: string; href: string }[]
}

export interface Note {
  slug: string
  date: string
  type: 'research log' | 'note' | 'reading note'
  title: string
  summary: string
}

export interface TimelineItem {
  year: string
  label: string
  detail: string
  type: 'education' | 'work' | 'research'
}

export interface Content {
  personal: {
    name: string
    initials: string
    title: string
    location: string
    email: string
    github: string
    linkedin: string
    orcid: string | null
    twitter: string | null
    cv: string
  }
  hero: {
    eyebrow: string
    identity: string
    thesis: string
    support: string
  }
  currentResearch: {
    question: string
    evidence: string
    status: string
  } | null
  investigations: ResearchInvestigation[]
  publications: Publication[]
  projects: Project[]
  notes: Note[]
  about: {
    bio: string[]
    interests: string[]
    education: TimelineItem[]
  }
}

export const UAV_TITLE =
  'Vision-Based Autonomous UAV for Obstacle Detection, Avoidance, and Navigation'

export const TRANSIT_TITLE =
  'Real-Time GPS Telemetry and Neural Network ETA Prediction for Urban Transit'

export const SECURITY_TITLE =
  'Security Checks in a Remittance App: Where They Hold'

export const MIGRATION_TITLE =
  'Stabilizing a Java-to-Kotlin Navigation App'

export const content: Content = {
  personal: {
    name: 'Hari Joshi',
    initials: 'HJ',
    title: 'Mobile Engineer · Security and Correctness of Payment Software',
    location: 'Kathmandu, Nepal',
    email: 'harijoshi07x@gmail.com',
    github: 'https://github.com/harijoshi07',
    linkedin: 'https://linkedin.com/in/harijoshi07',
    orcid: null,
    twitter: 'https://x.com/sometimesIcode_',
    cv: prefixPath('/academic_cv.pdf'),
  },

  hero: {
    eyebrow: 'Kathmandu, Nepal',
    identity:
      'Mobile engineer on remittance apps, applying for a research-based MSc starting in 2027 on the security and correctness of mobile and payment software.',
    thesis:
      'When code that moves money is changed, migrated, or written by a coding agent, how do we know its security checks still hold, and where are they actually enforced: in the app or on the server?',
    support:
      'Mobile engineer in Kathmandu working on the security of remittance apps, and on checking that security rules survive code changes.',
  },

  currentResearch: {
    question:
      'Which security checks in a mobile money app does the server enforce, which exist only in the client, and which survive when the code is rewritten?',
    evidence:
      'Security hardening of a production remittance app, a Java-to-Kotlin codebase moved to a new architecture with crashes down 30% in key flows, and two undergraduate systems projects.',
    status:
      'Mobile engineer at Swift Technology, Kathmandu, since July 2026. Applying to research-based master\'s programs in software engineering and security for Fall 2027, with the plan of an industry career in application and payment security.',
  },

  investigations: [
    {
      id: 'remittance-security-investigation',
      title: SECURITY_TITLE,
      context: 'Production work · Swift Technology, Kathmandu (Jul 2026–Present)',
      question:
        'A remittance app has to decide when to trust a session, a device and a network. Which of those checks can the app itself enforce, and which only hold if the server repeats them?',
      methodology:
        'For Japan Money Express, a remittance service, I built a QR-based ATM cash-in flow in Kotlin and Jetpack Compose with coroutines and StateFlow, which tracks the deposit in real time. I added protections to its older Java/XML client against reverse engineering, session hijacking after idle time, screen capture, VPN spoofing and logins from unknown devices.',
      findings:
        'A check placed in the app is only as strong as the app itself: anyone who repackages the APK can remove it. The checks that actually hold are the ones the server repeats.',
      systemsFocus:
        'Client-side hardening, session and device trust, Kotlin coroutines and StateFlow.',
      tags: ['Android', 'Kotlin', 'Java', 'Mobile Security', 'Session Management', 'Payments'],
      links: [],
    },
    {
      id: 'kotlin-migration-investigation',
      title: MIGRATION_TITLE,
      context: 'Production work · Kathmandu Living Labs (Apr 2025–Apr 2026)',
      question:
        'A Kotlin codebase converted from Java runs, but is unstable. How do you find what the conversion left fragile, and make the code safe to keep changing?',
      methodology:
        'Baato Maps is a navigation app built on the MapLibre SDK. I built its navigation, search and main map view, wrote the team\'s Clean Architecture and MVVM guide, moved most user-facing features to it, and fixed lifecycle and threading leaks in the map views.',
      findings:
        'The crash rate in key navigation flows fell by about 30%. The fixes were in lifecycle and threading code around the map views.',
      systemsFocus:
        'Java-to-Kotlin migration, Clean Architecture and MVVM, coroutine scopes, MapLibre map-view lifecycle.',
      tags: ['Kotlin', 'Java', 'Code Migration', 'MVVM', 'MapLibre SDK', 'Coroutines'],
      links: [
        { label: 'Portfolio', href: 'https://harijoshi07.github.io/portfolio/' },
      ],
    },
    {
      id: 'autonomous-uav-investigation',
      title: UAV_TITLE,
      context: 'Final-year project · IOE Thapathali Campus, Tribhuvan University (2024–2025)',
      question:
        'How does a small quadrotor see an obstacle and change course when the only computer onboard is a Raspberry Pi?',
      methodology:
        'F330 quadrotor with a Pixhawk 4X, Raspberry Pi 4B, and Intel RealSense D435. YOLOv8 is quantized through ONNX and TFLite (FP16/INT8), run with OpenCV DNN, then replanned with an occupancy map and RRT* on the Pi. Commands go to the Pixhawk over UART. Flown in Gazebo, then in a college parking lot, a forest area, and open ground.',
      findings:
        'On a logged flight the auto segment was 0–1 m/s (average 0.36 m/s) at about 0.9–1.5 m altitude. Early flights were limited by GPS interference from the Pi and the battery; raising the GPS module reduced it. The log is not fast flight through dense clutter, and it is not flight without GPS.',
      systemsFocus:
        'Onboard depth processing, occupancy mapping and RRT* planning on a Raspberry Pi, with UART commands to a Pixhawk 4X.',
      tags: ['ROS', 'Computer Vision', 'Depth Sensing', 'Embedded Linux', 'Python'],
      links: [
        { label: 'Report', href: 'https://drive.google.com/file/d/1XXjeIgFgG1DwsJRwUCZ7RjVk2_VBTKLe/view?usp=sharing' },
        { label: 'Demo', href: 'https://drive.google.com/file/d/1MTHDK0L21io8D2WmGxGLWsQl3sj8WFYp/view?usp=sharing' },
      ],
    },
    {
      id: 'public-transport-investigation',
      title: TRANSIT_TITLE,
      context: 'Third-year project · IOE Thapathali Campus, Tribhuvan University (2024)',
      question:
        'How do you keep a bus position when the cellular link is intermittent, and how close can a small network get to the arrival time on a known Kathmandu corridor?',
      methodology:
        'Arduino Mega tracker (NEO-6M GPS, SIM900 GSM) that sends a fix every 30 seconds over GPRS, and a Django backend that accepts fixes over HTTP and serves routes, stops and fares to a Leaflet map. A feedforward network with hidden layers of 64 and 32 units estimates the minutes for each hop, trained on 2022–2023 corridor GPS records. The report\'s TensorFlow version used dropout 0.3; the deployed scikit-learn version does not.',
      findings:
        'The project report measured R² = 0.965 and MAPE 6.74% on a 20% test split of scaled targets. The model the app now serves, retrained in scikit-learn on five inputs, scores differently (see the write-up). A trip is drawn only when both ends share a stored corridor. A fix older than 30 seconds is marked stale.',
      systemsFocus:
        'Sparse GPS telemetry over GSM, a stored-corridor map, and arrival-time estimation with a small feedforward network.',
      tags: ['Arduino', 'GPS/GSM', 'Neural Network', 'Django', 'Leaflet', 'Python'],
      links: [
        { label: 'Repository', href: 'https://github.com/harijoshi07/public-transport-assistant-ann' },
        { label: 'Report', href: 'https://drive.google.com/file/d/1OQ9E2Be1z1Rs9MlQo7qIhcqWz8Cyc8Of/view?usp=sharing' },
        { label: 'Demo', href: 'https://drive.google.com/file/d/1QK_E9o4nTWwKg8LO8D3vSZ7M-Gffb--v/view?usp=sharing' },
      ],
    },
  ],

  publications: [],

  projects: [
    // Production work
    {
      id: 'remittance-security',
      title: SECURITY_TITLE,
      category: 'mobile security',
      description:
        'Swift Technology, since July 2026. QR-based ATM cash-in for Japan Money Express in Kotlin and Jetpack Compose, and protections for its older Java client against reverse engineering, session hijacking after idle time, screen capture, VPN spoofing and logins from unknown devices.',
      systemsFocus:
        'Client-side hardening, session and device trust, Kotlin coroutines and StateFlow.',
      summary:
        'Session, device and tamper checks for a production remittance app, and what they taught me: only the checks the server repeats actually hold.',
      tags: ['Android', 'Kotlin', 'Java', 'Mobile Security', 'Payments'],
      status: 'Active',
      links: [],
    },
    {
      id: 'kotlin-migration',
      title: MIGRATION_TITLE,
      category: 'code migration',
      description:
        'Kathmandu Living Labs, April 2025 to April 2026. Baato Maps navigation, search and main map view on the MapLibre SDK; a Clean Architecture and MVVM guide for the team; most user-facing features of the Java-to-Kotlin codebase moved to it; crash rate in key flows down about 30%.',
      systemsFocus:
        'Java-to-Kotlin migration, Clean Architecture and MVVM, coroutine scopes, map-view lifecycle.',
      summary:
        'A Kotlin codebase converted from Java, moved to a documented architecture, with crashes in key navigation flows down about 30%.',
      tags: ['Kotlin', 'Java', 'MVVM', 'MapLibre SDK', 'Coroutines'],
      status: 'Archived',
      links: [
        { label: 'Portfolio', href: 'https://harijoshi07.github.io/portfolio/' },
      ],
    },

    // Undergraduate projects
    {
      id: 'autonomous-uav',
      title: UAV_TITLE,
      category: 'undergraduate project',
      description:
        'Final-year major project at IOE, Thapathali Campus. Team lead of a 4-member team. Supervisor: Er. Umesh Kanta Ghimire. F330 quadrotor (Pixhawk 4X, Raspberry Pi 4B, Intel RealSense D435) that detects obstacles with YOLOv8, quantized through ONNX and TFLite and run with OpenCV DNN, then replans with an occupancy map and RRT* on the Pi. Logged auto flight was 0–1 m/s (average 0.36 m/s) at about 0.9–1.5 m altitude.',
      systemsFocus:
        'Onboard perception and local planning on a Raspberry Pi, occupancy mapping, RRT*, UART commands to a Pixhawk 4X.',
      summary:
        'A quadrotor that sees obstacles with a camera and a depth sensor, then replans its path on a Raspberry Pi with no off-board computer.',
      tags: ['ROS', 'Computer Vision', 'YOLOv8', 'Depth Sensing', 'Pixhawk 4X', 'Embedded Linux', 'Python', 'RRT*'],
      status: 'Archived',
      links: [
        { label: 'Report', href: 'https://drive.google.com/file/d/1XXjeIgFgG1DwsJRwUCZ7RjVk2_VBTKLe/view?usp=sharing' },
        { label: 'Demo', href: 'https://drive.google.com/file/d/1MTHDK0L21io8D2WmGxGLWsQl3sj8WFYp/view?usp=sharing' },
      ],
    },
    {
      id: 'public-transport-assistant',
      title: TRANSIT_TITLE,
      category: 'undergraduate project',
      description:
        'Third-year minor project at IOE, Thapathali Campus. Team lead of a 4-member team. Supervisor: Er. Kiran Chandra Dahal. Arduino Mega tracker (NEO-6M GPS, SIM900 GSM) sending a fix every 30 seconds over GPRS, and a Django backend serving routes, stops and fares to a Leaflet map. The project report measured R² = 0.965 and MAPE 6.74% on a 20% test split of scaled targets.',
      systemsFocus:
        'Sparse GPS telemetry over GSM, a stored-corridor map, and arrival-time estimation with a small feedforward network.',
      summary:
        'A GPS and GSM tracker, a live map, and a neural net that estimates bus arrival on Kathmandu corridors.',
      tags: ['Arduino', 'GPS (NEO-6M)', 'SIM900 GSM', 'Django', 'Leaflet', 'Neural Network', 'Python'],
      status: 'Archived',
      links: [
        { label: 'Repository', href: 'https://github.com/harijoshi07/public-transport-assistant-ann' },
        { label: 'Report', href: 'https://drive.google.com/file/d/1OQ9E2Be1z1Rs9MlQo7qIhcqWz8Cyc8Of/view?usp=sharing' },
        { label: 'Demo', href: 'https://drive.google.com/file/d/1QK_E9o4nTWwKg8LO8D3vSZ7M-Gffb--v/view?usp=sharing' },
      ],
    },
  ],

  notes: [],

  about: {
    bio: [
      'I live in Kathmandu and work as a mobile engineer at Swift Technology on remittance apps, where a mistake in how a session or a device is trusted can move someone\'s money. Before that I spent a year at Kathmandu Living Labs on Baato Maps, a navigation app whose codebase had been converted from Java to Kotlin.',
      'In 2025 I finished a bachelor\'s in Electronics, Communication and Information Engineering at the Institute of Engineering, Thapathali Campus, Tribhuvan University, where I led a drone project and a bus-tracking project.',
      'I am applying to research-based master\'s programs for Fall 2027 to study the security and correctness of mobile and payment software, especially now that coding agents write and migrate much of the code that ships. After the degree I plan to work in industry on application and payment security.',
    ],
    interests: [
      'Where a mobile app\'s security checks are actually enforced, in the client or on the server',
      'Whether those checks survive code changes and migrations, including changes made by coding agents',
      'Testing and program analysis for codebases that keep changing',
    ],
    education: [
      {
        year: '2026–Present',
        label: 'Swift Technology',
        detail: 'Mobile Engineer. Japan Money Express: QR-based ATM cash-in in Kotlin and Compose, and client-side security hardening against reverse engineering, idle-session hijacking, screen capture, VPN spoofing and unknown-device logins. Multi-module Flutter remittance architecture.',
        type: 'work',
      },
      {
        year: '2025–2026',
        label: 'Kathmandu Living Labs',
        detail: 'Mobile Engineer. Baato Maps: navigation, search and map view. Wrote the team\'s Clean Architecture and MVVM guide and moved most features of the Java-to-Kotlin codebase to it. Crash rate down 30% in key flows.',
        type: 'work',
      },
      {
        year: '2024–2025',
        label: UAV_TITLE,
        detail: 'Final-year project at IOE Thapathali Campus. Onboard obstacle detection and RRT* on a Raspberry Pi. Logged flight 0–1 m/s, average 0.36 m/s.',
        type: 'research',
      },
      {
        year: '2024',
        label: TRANSIT_TITLE,
        detail: 'Third-year project at IOE Thapathali Campus. GPS and GSM tracker, live map, and a report result of R² 0.965 and MAPE 6.74% on a 20% test split.',
        type: 'research',
      },
      {
        year: '2024',
        label: "Uncle Sam's Technologies",
        detail: 'Android Developer Intern. Stripe SDK payment flow, Ktor networking, coroutine-based async state.',
        type: 'work',
      },
      {
        year: '2021–2025',
        label: 'Institute of Engineering (IOE), Thapathali Campus',
        detail: 'Bachelor of Electronics, Communication and Information Engineering. 63.99% (First Division).',
        type: 'education',
      },
    ],
  },
}
