// --- IMPORTAZIONE DELLE ICONE DEGLI STRUMENTI ---
import Tools1 from "/assets/tools/vscode.png";       
import Tools2 from "/assets/tools/github.png";  
import Tools3 from "/assets/tools/java.png";       
import Tools4 from "/assets/tools/python.png";  
import Tools5 from "/assets/tools/mysql.png";        
import Tools6 from "/assets/tools/ngrok.png";        
import Tools7 from "/assets/tools/crypto.png";       
import Tools8 from "/assets/tools/agisoft.png";  
import Tools9 from "/assets/tools/pix4d.png";     
import Tools10 from "/assets/tools/rete.png";          
import Tools11 from "/assets/tools/yolo.png";        
import Tools14 from "/assets/tools/robo.png"; 
import Tools15 from "/assets/tools/rete.png";
import Tools16 from "/assets/tools/s3.png";
import Tools18 from "/assets/tools/docker.png";
import Tools19 from "/assets/tools/kub.png";
import Tools20 from "/assets/tools/plc.jpg";
import Tools21 from "/assets/tools/runpod.png";
import Tools23 from "/assets/tools/amazoniam.png";
import Tools24 from "/assets/tools/textract.png";
import Tools25 from "/assets/tools/vertex.png";
import Tools26 from "/assets/tools/mcp.png";
import Tools27 from "/assets/tools/orto.png";
import Tools28 from "/assets/tools/supbase.png";
import Tools29 from "/assets/tools/dji.png";
import Tools30 from "/assets/tools/poly.png";
import Tools31 from "/assets/tools/hub2.png";
import Tools32 from "/assets/tools/djithermal.png";
import Tools33 from "/assets/tools/terra.jpeg";
import Tools34 from "/assets/tools/gitlab.png";
import Tools35 from "/assets/tools/raspberrypi.png";
import Tools36 from "/assets/tools/cloudflare.png";
import Tools37 from "/assets/tools/slam.png";


// --- IMPORTAZIONE LOGHI CERTIFICATI (Icone Griglia) ---
import Cert1 from "/assets/cert/challenge.png"; 
import Cert2 from "/assets/cert/b2.png"; 
import Cert3 from "/assets/cert/a1a3.png"; 
import Cert4 from "/assets/cert/aws3.png";
import Cert5 from "/assets/cert/kub.png";
import Cert6 from "/assets/cert/docker.png";
import Cert7 from "/assets/cert/google.png";
import Cert8 from "/assets/cert/aws1.png";
import Cert9 from "/assets/cert/aws2.png";
import Cert10 from "/assets/cert/plcprog.png";
import Cert11 from "/assets/cert/nvidia.png";
import Cert13 from "/assets/cert/nvidia3.png";
import Cert14 from "/assets/cert/antropic1.png";
import Cert17 from "/assets/cert/a2.jpg";
import Cert18 from "/assets/cert/c1.png";

// --- IMPORTAZIONE IMMAGINI CERTIFICATI (Full Size per Modal) ---
import fullCert1 from "/assets/certificati/inglese.png"; 
import fullCert2 from "/assets/certificati/drone.png"; 
import fullCert3 from "/assets/certificati/cyber.png";
import fullCert4 from "/assets/certificati/AIpractitioner.png";  
import fullCert5 from "/assets/certificati/MCP.png";
import fullCert6 from "/assets/certificati/google.png";
import fullCert7 from "/assets/certificati/a2.png";

export const listTools = [
  { id: 1,  gambar: Tools1,  nama: "Visual Studio Code",    ket: "Code Editor",                      dad: "100",  done: true,  cv: false, desc: "Primary development environment used for writing, debugging and managing code across multiple languages and frameworks." },
  { id: 2,  gambar: Tools2,  nama: "GitHub",                ket: "Repository",                        dad: "200",  done: true,  desc: "Version control platform used for source code management, collaboration and CI/CD pipelines." },
  { id: 3,  gambar: Tools3,  nama: "Java",                  ket: "Language",                          dad: "300",  done: true,  desc: "Object-oriented language used for building robust backend applications, algorithms and university-level projects." },
  { id: 4,  gambar: Tools4,  nama: "Python",                ket: "Language",                          dad: "400",  done: true,  desc: "Main language for AI, Machine Learning and data science projects. Used with libraries such as TensorFlow, PyTorch and OpenCV." },
  { id: 5,  gambar: Tools5,  nama: "SQL",                   ket: "Database",                          dad: "500",  done: true,  desc: "Used for relational database design and querying in both academic and personal projects." },
  { id: 14, gambar: Tools14, nama: "Roboflow",              ket: "Computer Vision Tool",              dad: "550",  done: true,  desc: "Platform used to label, augment and export datasets for training custom object detection and segmentation models." },
  { id: 15, gambar: Tools15, nama: "GAN",                   ket: "Generative Adversarial Networks",   dad: "610",  done: true,  desc: "Applied generative deep learning techniques for image synthesis and data augmentation in AI research projects." },
  { id: 6,  gambar: Tools6,  nama: "Ngrok",                 ket: "Network Tool",                      dad: "650",  done: true,  desc: "Used to expose local servers to the internet for testing webhooks, APIs and remote demos." },
  { id: 7,  gambar: Tools7,  nama: "Cryptography",          ket: "Security",                          dad: "700",  done: true,  desc: "Applied symmetric and asymmetric encryption, hashing and digital signatures in cybersecurity coursework and projects." },
  { id: 8,  gambar: Tools8,  nama: "Agisoft Metashape",     ket: "Photogrammetry Software",           dad: "900",  done: true,  desc: "Professional photogrammetry software used to process aerial drone imagery into 3D models and orthophotos." },
  { id: 9,  gambar: Tools9,  nama: "Pix4Dmapper",           ket: "Photogrammetry Software",           dad: "1200", done: true,  desc: "Used for mapping and surveying workflows, generating point clouds and digital surface models from drone imagery." },
  { id: 10, gambar: Tools10, nama: "Instance Segmentation", ket: "Computer Vision",                   dad: "1000", done: true,  desc: "Implemented instance segmentation pipelines to detect and delineate individual objects in images at pixel level." },
  { id: 11, gambar: Tools11, nama: "YOLOv26",               ket: "AI Model",                          dad: "1100", done: true,  desc: "State-of-the-art real-time object detection model used in computer vision projects for fast and accurate inference." },
  { id: 16, gambar: Tools16, nama: "Amazon S3",             ket: "Cloud Storage",                     dad: "1300", done: true,  desc: "AWS object storage service used to store and serve datasets, model artifacts and static assets in the cloud." },
  { id: 18, gambar: Tools18, nama: "Docker",                ket: "Containerization",                  dad: "1500", done: false, desc: "Platform used to build, ship and run applications in lightweight containers, ensuring consistent environments across development, testing and production." },
  { id: 19, gambar: Tools19, nama: "Kubernetes",            ket: "Container Orchestration",           dad: "1600", done: false, desc: "Open-source system for automating deployment, scaling and management of containerized applications across clusters of machines." },
  { id: 20, gambar: Tools20, nama: "PLC Programming",       ket: "Industrial Automation",             dad: "1700", done: false, desc: "Programmable Logic Controllers are used to automate industrial processes and machinery. PLC programming enables real-time control of production lines, robotics, SCADA systems and critical infrastructure in manufacturing and energy sectors." },
  { id: 21, gambar: Tools21, nama: "RunPod",               ket: "GPU Cloud Platform",                dad: "1800", done: true,  desc: "Cloud platform for renting on-demand and spot GPUs to train, fine-tune and deploy machine learning models at scale without managing physical infrastructure." },
  { id: 23, gambar: Tools23, nama: "IAM Identity Center", ket: "AWS Security",                     dad: "2000", done: false, desc: "AWS service for centrally managing workforce identities and access to multiple AWS accounts and applications through single sign-on." },
  { id: 24, gambar: Tools24, nama: "Amazon Textract",    ket: "Document AI",                       dad: "2100", done: false, desc: "AWS machine learning service that automatically extracts text, handwriting and structured data from scanned documents, PDFs and images without manual configuration." },
  { id: 25, gambar: Tools25, nama: "Vertex AI",          ket: "Google Cloud AI Platform",           dad: "2200", done: false, desc: "Google Cloud's unified AI platform for building, deploying and scaling machine learning models and generative AI applications with managed infrastructure and MLOps tools." },
  { id: 26, gambar: Tools26, nama: "Model Context Protocol", ket: "Anthropic Open Standard",        dad: "2300", done: true, cv: false, desc: "Open protocol by Anthropic that standardizes how AI models connect to external tools, APIs and data sources, enabling modular and context-aware AI application architectures." },
  { id: 27, gambar: Tools27, nama: "Orthophotogrammetry",   ket: "Aerial Mapping",                  dad: "2400", done: true, desc: "Technique for producing geometrically corrected aerial orthophotos from drone imagery, enabling accurate planimetric measurements and GIS integration for mapping and surveying applications." },
  { id: 28, gambar: Tools28, nama: "Supabase",              ket: "Backend as a Service",            dad: "2500", done: true, desc: "Open-source Firebase alternative providing a Postgres database, authentication, real-time subscriptions and storage for building full-stack web applications." },
  { id: 29, gambar: Tools29, nama: "DJI", cvNama: "DJI SDK",                 ket: "Enterprise Drones & SDK",         dad: "2600", done: true, desc: "DJI Enterprise drones (Matrice 4T) for thermal and RGB inspection flights, and on-board apps built with the DJI SDK on the Manifold 3 computer for live AI detection." },
  { id: 30, gambar: Tools30, nama: "Polycam",               ket: "3D Capture & Scanning",           dad: "2700", done: true, desc: "Mobile and web app for capturing high-quality 3D models and environments using LiDAR, photogrammetry and NeRF, used for spatial data collection and 3D reconstruction." },
  { id: 31, gambar: Tools31, nama: "DJI FlightHub 2",       ket: "Drone Operations Management",     dad: "2800", done: true, desc: "Cloud-based drone operations management platform offering full fleet tracking, mission routing, and real-time situational awareness." },
  { id: 32, gambar: Tools32, nama: "DJI Thermal",           ket: "Thermal Analysis Software",       dad: "2900", done: true, desc: "Thermal imaging analysis software used to process, measure, and analyze radiometric thermal images captured by drone payloads." },
  { id: 33, gambar: Tools33, nama: "DJI Terra",             ket: "Photogrammetry & Mapping",        dad: "3000", done: true, desc: "3D model reconstruction software that takes photogrammetry to the next level for mapping, surveying, and infrastructure inspection." },
  { id: 34, gambar: Tools34, nama: "GitLab",                ket: "Repository & CI/CD",              dad: "3100", done: true, desc: "DevOps platform used for issue boards, merge requests and GitLab CI/CD pipelines for automated build, test and deploy." },
  { id: 35, gambar: Tools35, nama: "Raspberry Pi Pico W",   ket: "Embedded Hardware",               dad: "3200", done: true, cv: false, desc: "RP2040 microcontroller board with WiFi, programmed in C with the Pico SDK for sensor acquisition (I2C), MQTT communication and embedded debugging." },
  { id: 36, gambar: Tools36, nama: "Cloudflare",            ket: "Hosting, CDN & Edge",             dad: "3300", done: true, desc: "Cloud platform used to host web apps on Cloudflare Pages, with Workers, R2 storage, DNS and CDN for fast and secure delivery." },
  { id: 37, gambar: Tools37, nama: "SLAM",                  ket: "Localization & Mapping",          dad: "3400", done: true, desc: "Simultaneous Localization and Mapping: estimating a robot or drone trajectory while building a map of the scene, with loop closure and pose graph optimization to remove drift." },
];

// --- SEZIONE PROGETTI ---
import Project2 from "/assets/project/super.png"; 
import Project3 from "/assets/project/artigiano.jpg"; 
import Project5 from "/assets/project/compgraph.jpg";
import Project6 from "/assets/project/pico_dashboard.jpg";
import Project7 from "/assets/project/vo_cloud_trajectory.jpg";
import Project8 from "/assets/project/drone_slam.jpg";
import DroneSlamG1 from "/assets/project/droneslam_gallery_1.jpg";
import DroneSlamG2 from "/assets/project/droneslam_gallery_2.jpg";
import CompGraphG1 from "/assets/project/compgraph_gallery_1.jpg";
import CompGraphG2 from "/assets/project/compgraph_gallery_2.jpg";
import VoKeypoints from "/assets/project/vo_gallery_keypoints.jpg";
import VoCompare from "/assets/project/vo_gallery_compare.jpg";
import VoSetting from "/assets/project/vo_setting.jpg";
import PicoG1 from "/assets/project/pico_gallery_1.jpg";
import PicoG2 from "/assets/project/pico_gallery_2.jpg";
import SuperG1 from "/assets/project/super_gallery_1.jpg";
import SuperG2 from "/assets/project/super_gallery_2.jpg";
import ArtigG1 from "/assets/project/artig_gallery_1.jpg";
import ArtigG2 from "/assets/project/artig_gallery_2.jpg";

// --- AZIENDA / SOFTWARE DI PUNTA ---
import SolarDinoImg from "/assets/project/solar.png"; 

export const solarDinoData = {
  title: "Co-Founder - CEO: SolarDino",
  subtitle: "High-precision instance segmentation framework for solar energy monitoring.",
  fullDescription: "SolarDino is an Italian technology company that combines drones and Artificial Intelligence to turn aerial data into clear, actionable decisions. Founded by computer scientists specialised in AI, it develops its own deep learning software and works with a network of more than 100 drone pilots and partners across Italy.\nIts work spans thermographic inspections of photovoltaic plants, solar panel cleaning, orthomosaics, 3D models, aerial mapping and surveying, and the sale of professional drones. The company runs a hybrid business model: B2B SaaS, giving drone companies the software to process their own images, and B2C, delivering turnkey services directly to clients.",
  url: "https://www.solardino.it",
  image: SolarDinoImg
};

export const listProyek = [
  {
    id: 8,
    image: Project8,
    title: "Drone SLAM & Loop Closure",
    subtitle: "Map2SLAM with loop closure on drone flights...",
    fullDescription: "Upcoming project: SLAM with loop closure on drone flights using Map2SLAM, to estimate the drone trajectory and build a consistent 3D point cloud map of large areas, removing drift when the drone returns to places already seen.",
    cvDescription: "Drone SLAM with Map2SLAM and loop closure for drift-free trajectories and 3D maps.",
    anno: "2027",
    soon: true,
    borderColor: "#EC4899",
    gradient: "linear-gradient(145deg, #EC4899, #000)",
    gallery: [
      { src: DroneSlamG1, caption: "Concept: keyframes along the flight and a loop closure link" },
      { src: DroneSlamG2, caption: "Concept: map drift before and after loop closure" },
    ],
    dad: "50",
  },
  {
    id: 5,
    image: Project5,
    title: "3D Graphics Engine",
    subtitle: "A C++ 3D engine and viewer built with OpenGL 1.x...",
    fullDescription: "Project at SUPSI: a C++ graphics engine and scene viewer built with OpenGL 1.x, with textured models, dynamic lights, multiple cameras and planar reflections.",
    cvDescription: "Graphics engine and scene viewer in OpenGL 1.x with textures, dynamic lights, cameras and reflections.",
    anno: "2027",
    soon: true,
    borderColor: "#F59E0B",
    gradient: "linear-gradient(145deg, #F59E0B, #000)",
    url: "https://github.com/Alex111145/CompGraph",
    gallery: [
      { src: CompGraphG1, caption: "Same scene in wireframe mode (F key)" },
      { src: CompGraphG2, caption: "Top orthographic camera with planar shadows" },
    ],
    dad: "75",
  },
  {
    id: 7,
    image: Project7,
    title: "Visual Odometry for Ground Robots",
    subtitle: "A downward camera tracks a wheeled robot from the floor texture...",
    fullDescription: "Project at SUPSI: visual odometry for a wheeled robot with a downward OAK-D Pro camera, comparing classic feature pipelines (ORB/SIFT) with the VGGT AI model.",
    cvDescription: "Visual odometry for a wheeled robot with a downward camera: classic (ORB-SIFT) vs VGGT.",
    anno: "2027",
    soon: true,
    borderColor: "#06B6D4",
    gradient: "linear-gradient(145deg, #06B6D4, #000)",
    url: "https://github.com/Alex111145/odometry_orb_sift_vggt",
    gallery: [
      { src: VoKeypoints, caption: "ORB keypoints on a floor photo from the nadir camera" },
      { src: VoCompare, caption: "Same closed-loop trip: ORB, SIFT and VGGT trajectories" },
      { src: VoSetting, caption: "Setup: robot with the downward camera and an ArUco marker" },
    ],
    dad: "100",
  },
  {
    id: 6,
    image: Project6,
    title: "Pico W IoT Monitoring",
    subtitle: "Pico W sensor data over MQTT to a web dashboard with LLM advice...",
    fullDescription: "Team project at SUPSI: a Pico W with an SHT3x sensor sends temperature and humidity over MQTT to a FastAPI web app with live charts and LLM advice via MCP. C firmware tested on the board, Docker and GitLab CI/CD.",
    cvDescription: "Pico W sends sensor data over MQTT to a FastAPI web app with LLM advice via MCP, Docker and GitLab CI/CD.",
    anno: "2027",
    soon: true,
    borderColor: "#C51A4A",
    gradient: "linear-gradient(180deg, #C51A4A, #000)",
    url: "https://github.com/Alex111145/TSM_PicoW_Blinky",
    gallery: [
      { src: PicoG1, caption: "Live readings, 48 h chart and climate recommendation" },
      { src: PicoG2, caption: "C4 container architecture of the system" },
    ],
    dad: "150",
  },
  {
    id: 2,
    image: Project2,
    title: "Image Super Resolution",
    subtitle: "A Deep Learning model designed to upscale and enhance image quality...",
    fullDescription: "This project explores advanced Deep Learning architectures for Single Image Super-Resolution (SISR).",
    cvDescription: "Advanced Deep Learning architectures for Single Image Super-Resolution.",
    anno: "2026",
    borderColor: "#8B5CF6",
    gradient: "linear-gradient(145deg, #8B5CF6, #000)",
    url: "https://github.com/Alex111145/SuperResolution",
    gallery: [
      { src: SuperG1, caption: "Hybrid HAT + RRDB GAN generator architecture" },
      { src: SuperG2, caption: "Dataset pipeline: Hubble vs ground-based images" },
    ],
    dad: "200",
  },
  {
    id: 3,
    image: Project3,
    title: "Artigianato Online",
    subtitle: "An e-commerce web platform dedicated to local artisans...",
    fullDescription: "A full-stack web application built to support local artisans by providing them with a dedicated e-commerce platform.",
    cvDescription: "A full-stack web application to support local artisans.",
    anno: "2025",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/Alex111145/ArtigianatoOnline",
    gallery: [
      { src: ArtigG1, caption: "Public artisan product catalogue with prices" },
      { src: ArtigG2, caption: "Artisan dashboard: sales chart and product management" },
    ],
    dad: "300",
  }
];

// --- SEZIONE CERTIFICATIONS ---
export const listCertifications = [
  // issuer: who issues it (the marquee keeps the same issuer side by side)
  // date format: "YYYY-MM-DD" — fill in when you receive the certificate; null = soon
  { id: 1, issuer: "Google",  gambar: Cert7,  certImage: fullCert6,  date: "2026/03/29", nama: "Google Cloud ML",                  ket: "Professional Engineer",        anno: "2026", dad: "100",  subtitle: "Designing and deploying ML models on Google Cloud with MLOps and TensorFlow.",           desc: "Validates advanced expertise in designing and deploying machine learning models on Google Cloud infrastructure, covering MLOps, TensorFlow and scalable AI pipelines." },
  { id: 2, issuer: "AWS",  gambar: Cert4,  certImage: null,      date: null, nama: "AWS Machine Learning",             ket: "Specialty Certification",      anno: "2026", dad: "200",  subtitle: "Advanced ML on AWS covering data engineering, modeling and full pipeline implementation.",  desc: "Demonstrates deep knowledge of AWS machine learning services, covering data engineering, exploratory data analysis, modeling and ML implementation on the AWS platform." },
  { id: 9, issuer: "AWS",  gambar: Cert9,  certImage: null,      date: null, nama: "AWS Machine Learning Engineer",    ket: "Associate Certification",      anno: "2026", dad: "900",  subtitle: "Building, training and deploying ML models with SageMaker across the full ML lifecycle.",  desc: "Certifies the ability to build, train, tune and deploy ML models using AWS services such as SageMaker, covering the full ML lifecycle from data preparation to production." },
  { id: 8, issuer: "AWS",  gambar: Cert8,  certImage: fullCert4, date: "2026/03/12", nama: "AWS Certified AI Practitioner",   ket: "Foundational Certification",   anno: "2026", dad: "800",  subtitle: "Core AWS AI/ML services, responsible AI principles and generative AI use cases.",         desc: "Foundational certification validating knowledge of AI and ML concepts on AWS, including core services, responsible AI principles and practical use cases for generative AI solutions." },
  { id: 3, issuer: "Docker",  gambar: Cert6,  certImage: null,      date: null, nama: "Docker",                           ket: "DevOps Certification",         anno: "2026", dad: "300",  subtitle: "Containerization with Docker: image building, networking and consistent deployments.",      desc: "Certifies proficiency in containerization with Docker, covering image building, container orchestration, networking and best practices for packaging and deploying applications consistently." },
  { id: 10, issuer: "PLC", gambar: Cert10, certImage: null,      date: null, nama: "PLC Programming",                  ket: "Industrial Automation Cert",   anno: "2025", dad: "1000", subtitle: "Ladder logic and function blocks for real-time control of industrial machinery.",           desc: "Validates skills in programming Programmable Logic Controllers for industrial automation, covering ladder logic, function blocks and real-time control of machinery and production systems." },
  { id: 4, issuer: "Kubernetes",  gambar: Cert5,  certImage: null,      date: null, nama: "Kubernetes",                       ket: "Container Orchestration",      anno: "2026", dad: "400",  subtitle: "Deploying and managing containerized workloads with Kubernetes in production clusters.",   desc: "Certifies expertise in deploying, scaling and managing containerized applications with Kubernetes, covering cluster architecture, workloads, networking and storage in production environments." },
  { id: 5, issuer: "EASA",  gambar: Cert3,  certImage: fullCert2, date: "2026/02/13", nama: "A1/A3 Open Category",             ket: "UAS/Drone Pilot License",      anno: "2026", dad: "500",  subtitle: "EU EASA drone pilot license for A1/A3 operations, aerial surveys and data collection.",   desc: "Official EU drone pilot license for Open Category A1 and A3 operations, authorizing the flight of unmanned aerial vehicles in compliance with EASA regulations for aerial surveys and data collection." },
  { id: 17, issuer: "EASA", gambar: Cert17, certImage: fullCert7,  date: "2026/03/31", nama: "A2 Open Category",                ket: "UAS/Drone Pilot License",      anno: "2026", dad: "1700", subtitle: "EU EASA drone pilot license for A2 operations, enabling flights closer to people.",         desc: "EU drone pilot license for Open Category A2 operations, authorizing the flight of unmanned aerial vehicles closer to uninvolved persons in compliance with EASA regulations for professional aerial work." },
  { id: 6, issuer: "English",  gambar: Cert2,  certImage: fullCert1, date: "2025/10/22", nama: "B2 English",                      ket: "Language Certification",       anno: "2025", dad: "600",  subtitle: "Upper-intermediate English: complex texts, fluent communication and technical writing.",   desc: "Upper-intermediate English language certification demonstrating the ability to understand complex texts, communicate fluently and produce detailed written content on technical and professional topics." },
  { id: 18, issuer: "English", gambar: Cert18, certImage: null,      date: null, cv: true, cvAnno: "Ongoing", cvSortYear: "9999", nama: "C1 English",                      ket: "Language Certification",       anno: "2026", dad: "1800", subtitle: "Advanced English: demanding texts, fluent spontaneous expression and professional writing.", desc: "Advanced (C1) English language certification demonstrating the ability to understand demanding, longer texts, express ideas fluently and spontaneously, and use the language flexibly and effectively for academic and professional purposes." },
  { id: 7, issuer: "Coding Challenge",  gambar: Cert1,  certImage: fullCert3, date: "2024/06/10", nama: "Coding Challenge",                ket: "Achievement / Award",          anno: "2024", dad: "700",  subtitle: "Competitive coding award for algorithmic problem-solving under time constraints.",          desc: "Award earned by placing in a competitive coding challenge, demonstrating problem-solving skills, algorithmic thinking and the ability to deliver efficient solutions under time constraints." },
  { id: 11, issuer: "NVIDIA", gambar: Cert11, certImage: null,      date: null, nama: "Agentic AI Professional",         ket: "NVIDIA Certification",         anno: "2026", dad: "1100", subtitle: "Multi-agent architectures, tool use and autonomous reasoning pipelines for enterprise AI.",  desc: "NVIDIA certification covering the design and deployment of agentic AI systems, including multi-agent architectures, tool use, memory and autonomous reasoning pipelines for enterprise applications." },
  { id: 13, issuer: "NVIDIA", gambar: Cert13, certImage: null,      date: null, nama: "Professional Gen AI LLMs",        ket: "NVIDIA Certification",         anno: "2026", dad: "1300", subtitle: "Fine-tuning, RAG architectures and deploying LLM-powered applications at scale.",           desc: "NVIDIA certification validating expertise in large language models and generative AI, covering fine-tuning, prompt engineering, RAG architectures and deploying LLM-powered applications at scale." },
  { id: 14, issuer: "Anthropic", gambar: Cert14, certImage: fullCert5, date: "2026/03/13", nama: "Intro to Model Context Protocol", ket: "Anthropic Certification",      anno: "2026", dad: "1400", subtitle: "Building MCP servers and clients to connect AI models with external tools and data sources.", desc: "Anthropic certification covering the Model Context Protocol standard for connecting AI models with external tools, APIs and data sources, enabling context-aware and tool-augmented AI applications." },
  { id: 15, issuer: "Anthropic", gambar: Cert14, certImage: null,      date: null, nama: "Claude with Amazon Bedrock",      ket: "Anthropic Certification",      anno: "2026", dad: "1500", subtitle: "Deploying and integrating Claude models on AWS Bedrock for production AI applications.",     desc: "Anthropic certification focused on deploying and integrating Claude models via Amazon Bedrock, covering API usage, prompt engineering, guardrails and building production-grade AI applications on AWS." },
  { id: 16, issuer: "Anthropic", gambar: Cert14, certImage: null,      date: null, nama: "Building with the Claude API",    ket: "Anthropic Certification",      anno: "2026", dad: "1600", subtitle: "End-to-end development of AI applications using the Claude API and Anthropic SDK.",          desc: "Anthropic certification validating the ability to build end-to-end AI applications using the Claude API, covering authentication, tool use, streaming, prompt design and production deployment patterns." },
];