export const projects = [
  {
    slug: "stride-cv-telemetry-engine",
    href: "/stride",
    title: "STRIDE: CV Telemetry Engine",
    summary:
      "Single-camera pose estimation and court tracking in PyTorch & OpenCV.",
    description:
      "An offline monocular tennis telemetry and biomechanics pipeline built with PyTorch, YOLO, OpenCV, and SciPy. Tracks fast-moving ~10px balls, calibrates camera geometry and player-to-wall depth, evaluates 17-keypoint posture, and renders a 1080p 60 FPS AR HUD on local hardware.",
    ctaLabel: "Read more", //
    image: "/assets/stride.webp",
    // video: "/assets/stride-demo.mp4", // optional: autoplays in SelectedWork
    date: "2026",
    featured: true,
  },
  {
    slug: "aerial-maritime-detection",
    title: "Aerial-maritime object detection pipeline",
    summary:
      "Fine-tuned YOLOv8 pipeline for detecting maritime objects in aerial drone imagery.",
    description:
      "Built a Python data pipeline to convert monolithic COCO JSON annotations into normalized YOLO format and fine-tuned YOLOv8 models in PyTorch with early stopping and batch optimization to detect boats, docks, lifts, and jetskis. Reached 0.75 mAP50 on validation sets using FiftyOne to visually isolate false positives, class confusion, and heavy occlusion cases for targeted dataset curation.",
    image: "/assets/aerial-maritime.webp",
    repoUrl: "https://github.com/an-msn/aerial-maritime-cv",
    repoLabel: "View repository",
    date: "2026",
    featured: true,
  },
  {
    slug: "mlops-dataset-versioning",
    title: "MLOps Dataset versioning & differential sync pipeline",
    summary:
      "Containerized lakeFS + MinIO data lake for Git-style CV dataset branching and delta syncs.",
    description:
      "Deployed a containerized S3-compatible data lake (MinIO, PostgreSQL, lakeFS) via Docker Compose to enable zero-copy, Git-style dataset branching, commits, and rollbacks for computer vision workflows. Scripted differential sync pipelines with Python, AWS CLI, and PowerShell to pull only branch-level deltas, cutting local data transfer by 85% across 10+ training runs.",
    image: null,
    repoUrl: "https://github.com/an-msn/lakefs-data-versioning",
    repoLabel: "View repository",
    date: "2026",
    featured: true,
  },
  {
    slug: "frep-browser-extension",
    title: "FREP. Content filtering & universal comment extension",
    summary:
      "Client-side TensorFlow.js image filtering and URL-anchored GraphQL comments in a browser extension.",
    description:
      "Built a cross-site browser extension in React and TypeScript that intercepts DOM imagery and runs client-side TensorFlow.js (NSFWJS) inference to filter sensitive content in real time with zero server cost. Paired it with a GraphQL-backed comment interface that anchors discussions directly to any webpage URL.",
    image: null,
    repoUrl: "https://github.com/an-msn/frep-browser-extension",
    repoLabel: "View repository",
    featured: true,
  },
  {
    slug: "full-stack-banking-app",
    title: "Full-Stack Banking application",
    summary:
      "Layered Spring Boot, Spring MVC, JSP, and MySQL banking system with transactional REST APIs.",
    description:
      "Built a full-stack banking system with Java, Spring Boot, Spring MVC, JSP, and MySQL structured around a layered Controller-Service-Repository architecture. Implemented transactional CRUD operations and validated REST API robustness and payload handling through comprehensive Postman test suites.",
    image: null,
    repoUrl: null,
    repoLabel: "View repository",
    featured: true,
  },
];
