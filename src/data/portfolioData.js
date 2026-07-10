export const personal = {
  name: "Mahalakshmi D",
  title: "Data Analyst | Frontend Developer | Software Developer",
  intro:
    "Aspiring Data Analyst & Frontend Developer — turning data into insights and ideas into interfaces.",
  location: "Salem, Tamil Nadu",
  email: "mahadhana2006@gmail.com",
  github: "https://github.com/mahalakshmi-dev06",
  linkedin: "https://www.linkedin.com/in/mahalakshmi-dhanraj-428174293",
  resumePath: "/portfolio/resume/Mahalakshmi_Resume.pdf",
  photo: "/portfolio/images/profile.jpg",
};

export const about = {
  education: {
    degree: "B.E. Electrical and Electronics Engineering",
    college: "Knowledge Institute of Technology",
    cgpa: "8.33",
    years: "2023 – 2027",
  },
  interests: ["Data Analytics", "Frontend Development", "Business Intelligence"],
  careerGoal: "Data Analyst",
  languages: ["Python", "SQL", "Power BI", "Excel", "Java"],
};

export const skills = {
  "Programming & Data Analytics": [
    "Java",
    "Python",
    "SQL",
    "Power BI",
    "Microsoft Excel",
    "Pandas",
    "NumPy",
    "Matplotlib",
  ],
  "Frontend Development": ["React", "JavaScript"],
  "Tools & Database": ["MySQL", "GitHub", "Visual Studio Code"],
};

export const projects = [
  {
    title: "Sign Echo",
    description:
      "Designed and built an AI-powered sign language recognition system that bridges communication gaps for the hearing and speech impaired. The system uses a webcam to capture hand gestures in real time, processes them through a hand-tracking pipeline, and classifies each gesture into its corresponding alphabet using a trained machine learning model. Recognized letters are converted instantly into both on-screen text and spoken audio, enabling natural two-way communication. Achieved approximately 90% recognition accuracy across varied lighting conditions and hand positions through careful preprocessing and model tuning.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    features: [
      "Real-time hand gesture detection using MediaPipe hand-landmark tracking",
      "Machine learning model trained to classify sign language alphabets",
      "Instant text and audio output for two-way communication",
      "~90% recognition accuracy across different users and lighting",
    ],
    github: "https://github.com/mahalakshmi-dev06",
    demo: "",
  },
  {
    title: "Wearable Blood Blockage Detection",
    description:
      "Engineered a compact, wearable safety device aimed at the early detection of blood flow blockage — a condition that can go unnoticed until it becomes serious. The device continuously monitors a person's pulse signal and body temperature using an integrated sensor, and runs the data through an Arduino Nano-based logic that flags abnormal readings in real time. When a potential blockage or irregular vital sign is detected, the system immediately triggers an audible buzzer alert and sends an SMS notification to a designated contact, allowing for quick intervention. Built with affordability and portability in mind, making continuous health monitoring accessible outside hospital settings.",
    tech: ["Arduino Nano", "Pulse Sensor"],
    features: [
      "Continuous real-time monitoring of pulse and body temperature",
      "Onboard logic to detect abnormal vitals indicating possible blockage",
      "Instant buzzer alert for immediate on-site awareness",
      "SMS notification system for remote alerting of caregivers/family",
    ],
    github: "https://github.com/mahalakshmi-dev06",
    demo: "",
  },
  {
    title: "Smart Medicine Reminder & Health Tracker",
    description:
      "Built a full-stack health management web application designed to help patients — especially elderly users — stay consistent with their medication schedules and keep track of their health over time. The app sends timely reminders for each prescribed medicine, maintains a running history of health records that can be reviewed by the user or shared with a doctor, and supports secure prescription management through QR-code scanning. To make it genuinely accessible across different communities, the interface and voice features were built with full Tamil and English language support, including Tamil voice input and output, so users who are more comfortable in Tamil are not left out. The backend, built with Node.js, Express, and MongoDB, handles user data, reminders, and records reliably, while the React frontend delivers a clean, easy-to-navigate experience for all age groups.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    features: [
      "Automated medication reminders with scheduling",
      "Health record tracking and history for ongoing monitoring",
      "QR-code based prescription management",
      "Full Tamil & English language support, including voice input/output",
    ],
    github: "https://github.com/mahalakshmi-dev06",
    demo: "",
  },
  {
    title: "E-commerce Customer Insights",
    description:
      "Analyzed real-world e-commerce sales and customer data to uncover patterns in purchasing behavior and revenue trends. Using Python for data cleaning and exploratory analysis alongside SQL for querying and aggregating transactional data, the project identified key customer segments, peak sales periods, and product performance trends. Built clear visualizations to translate raw data into actionable insights, making it easier to understand which customer groups and products were driving the most value — the kind of analysis that directly supports smarter, data-backed business decisions.",
    tech: ["Python", "SQL", "Pandas", "Matplotlib"],
    features: [
      "Cleaned and processed e-commerce sales and customer datasets",
      "Wrote SQL queries to extract and aggregate transactional data",
      "Identified customer behavior patterns and sales trends",
      "Built visualizations to present insights clearly",
    ],
    github: "https://github.com/mahalakshmi-dev06",
    demo: "",
  },
];

export const experience = [
  {
    role: "Paper Presentation — Piezoelectric Effect",
    org: "Sona College of Technology",
    period: "",
    description: "Presented research on piezoelectric energy conversion; secured First Place.",
  },
  {
    role: "Obstacle Avoiding Robot",
    org: "IDEA Lab, KIOT",
    period: "",
    description: "Designed and built an obstacle-avoiding robot; recognized as Top Performer.",
  },
  {
    role: "24-Hour Women's Hackathon",
    org: "Wireless Power Transmission for EV",
    period: "",
    description: "Built a wireless power transmission prototype for EVs; secured Third Place.",
  },
];

export const certifications = [
  {
    name: "Introduction to Industry 4.0 and Industrial IoT",
    issuer: "NPTEL",
    score: "67%",
    image: "/portfolio/certifications/nptel-industry4.jpg",
  },
];

export const achievements = [
  {
    rank: "First Place",
    title: "Paper Presentation — Piezoelectric Effect",
    org: "Sona College of Technology",
    images: [
      "/portfolio/certifications/first-place-certificate.jpg",
      "/portfolio/certifications/first-place-photo.jpg",
    ],
  },
  {
    rank: "Top Performer",
    title: "Obstacle Avoiding Robot",
    org: "IDEA Lab, KIOT",
    images: ["/portfolio/certifications/top-performer.jpg"],
  },
  {
    rank: "Third Place",
    title: "24-Hour Women's Hackathon — Wireless Power Transmission for EV",
    org: "",
    images: [
      "/portfolio/certifications/third-place-certificate.jpg",
      "/portfolio/certifications/third-place-photo.jpg",
    ],
  },
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];