import collegeImage from '../images/collegeai.png';
import cultivisionImage from '../images/CultiVision.png';
import indShieldImage from '../images/IndShield.png';
import shadowImage from '../images/Shadow.png';
import yumeLearnImage from '../images/YumeLearn.png';
import amdocsLogo from '../images/amdocs_logo.jpg';

export const Bio = {
  name: "Suraj Sanap",
  headline: "Associate Software Engineer at Amdocs",
  roles: [
    "Data Engineering",
    "Data Science"
  ],
  description:
    "I build data pipelines with Python and SQL, prepare datasets for analysis, and develop machine learning applications. My software development background helps me deliver that work through APIs and web applications.",
  github: "https://github.com/SurajSanap",
  linkedin: "https://www.linkedin.com/in/surajsanap01/",
  email: "surajsanapcontact@gmail.com",
};

export const skills = [
  {
    title: "Programming Languages and Frameworks",
    skills: [
      { name: "Python", image: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg" },
      { name: "Core Java", image: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg" },
      { name: "HTML", image: "https://www.w3.org/html/logo/badge/html5-badge-h-solo.png" },
      { name: "CSS", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/CSS3_logo.svg/1024px-CSS3_logo.svg.png" },
      { name: "Flask", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNqtHYopo_XXmaa60pJtj_7yNPnYsWU_KkZmtNyHxkPA&s" }
    ],
  },
  {
    title: "Data Science Expertise",
    skills: [
      { name: "Machine Learning", image: "https://cdn-icons-png.flaticon.com/512/8637/8637099.png" },
      { name: "Data Analysis", image: "https://w7.pngwing.com/pngs/73/309/png-transparent-yellow-graph-increase-icon-or-logo.png" },
      { name: "Time Series Analysis", image: "https://cdn-icons-png.flaticon.com/512/2939/2939413.png" },
      { name: "Natural Language Processing", image: "https://cdn.iconscout.com/icon/premium/png-256-thumb/nlp-8926384-7279481.png" },
      { name: "Generative AI", image: "https://ih1.redbubble.net/image.4911784195.8379/st,small,507x507-pad,600x600,f8f8f8.jpg" }
    ],
  },
  {
    title: "Tools and Technologies",
    skills: [
      { name: "Git", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Git_icon.svg/1200px-Git_icon.svg.png" },
      { name: "LangChain", image: "https://avatars.githubusercontent.com/u/105049481?s=200&v=4" },
      { name: "Streamlit", image: "https://streamlit.io/images/brand/streamlit-logo-primary-colormark-darktext.png" },
      { name: "HuggingFace", image: "https://huggingface.co/front/assets/huggingface_logo.svg" },
      { name: "PowerBI", image: "https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg" },
      { name: "SQL", image: "https://symbols.getvecta.com/stencil_28/61_sql-database-generic.90b41636a8.png" }
    ],
  },
];

export const experiences = [
  {
    id: 0,
    role: "Associate Software Engineer",
    company: "Amdocs, Pune, India",
    logo: amdocsLogo,
    date: "Jul 2025 – Present",
    desc: [
      "Develop and adapt SQL scripts for an Oracle-to-Snowflake data migration. Translate existing joins, filters, and transformations, and resolve SQL compatibility issues while preserving business logic.",
      "Validate migrated data end to end by comparing row counts, sample records, and aggregate results between Oracle and Snowflake to identify discrepancies.",
      "Maintain job scripts, schedules, parameters, and dependencies in Tivoli Workload Scheduler (TWS) to support enterprise batch workflows.",
      "Collaborate with developers, QA teams, and business stakeholders to troubleshoot issues, review changes through Git pull requests, and support testing and deployments.",
      "Analyze execution logs across development and production environments to diagnose and resolve data and application defects.",
    ],
    skills: ["SQL", "Oracle", "Snowflake", "Data Validation", "Tivoli Workload Scheduler", "Git"],
  },
];

export const education = [
  {
    id: 0,
    school: "Savitribai Phule Pune University",
    date: "Aug 2021 – Jun 2025",
    degree: "B.E. in Information Technology",
  },
  {
    id: 1,
    school: "Maharashtra HSC Board",
    date: "Mar 2021",
    degree: "Class XII",
  },
  {
    id: 2,
    school: "Maharashtra SSC Board",
    date: "Mar 2019",
    degree: "Class X",
  },
];

export const projects = [
  {
    id: 1,
    title: "College.ai",
    thumbnail: "college-ai",
    categories: ["generative ai", "web app"],
    description: "A generative and agentic AI platform for college students preparing job applications. It includes résumé analysis, ATS checks, and PDF chat.",
    image: collegeImage,
    tags: ["Streamlit", "LangChain", "Google Gemini API", "SQLite", "HTML", "CSS"],
    github: "https://github.com/SurajSanap/College.ai-main",
    webapp: "https://collegeai.streamlit.app/"
  },
  {
    id: 2,
    title: "CultiVision",
    thumbnail: "cultivision",
    categories: ["machine learning", "web app"],
    description: "A Flask application that recommends crops from soil and pest data using machine learning models built in Python.",
    image: cultivisionImage,
    tags: ["Python", "Flask", "scikit-learn", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/SurajSanap/Cultivision",
  },
  {
    id: 3,
    title: "My Future Stock",
    thumbnail: "my-future-stock",
    categories: ["machine learning", "web app"],
    description: "A Flask web application that forecasts stock prices using a Python regression model and SQL.",
    image: "https://akm-img-a-in.tosshub.com/businesstoday/images/story/202306/gettyimages-1311007681-2afbfba73b744b88ab3bd388ae6c8b00_2-sixteen_nine.jpg?size=948:533", // Replace with the actual image URL
    tags: ["Python", "Flask", "Regression", "Machine Learning", "SQL"],
    github: "https://github.com/SurajSanap/My-Future-Stock",
  },

  {
    "id": 4,
    "title": "YumeLearn",
    "thumbnail": "yumelearn",
    "categories": ["generative ai", "web app"],
    "description": "A Japanese study app with Hiragana, Katakana, and Kanji practice, listening quizzes, and tests. Built with Python and Streamlit, with OpenAI and Google Gemini for learning feedback.",
    "image": yumeLearnImage,
    "tags": ["Generative AI","Python", "Streamlit", "Language Learning", "Education", "OpenAI", "Google Gemini"],
    "github": "https://github.com/SurajSanap/YumeLearn",
    "webapp": "https://yumelearn.streamlit.app" // Replace with the actual live link if available
  },
  {
    "id": 5,
    "title": "Shadow",
    "thumbnail": "shadow",
    "categories": ["generative ai", "machine learning", "web app"],
    "description": "A retrieval-augmented generation (RAG) prototype that explores how agents can deliver precise, explainable answers while respecting document access permissions.",
    "image": shadowImage,
    "tags": ["Python", "Streamlit", "RAG", "LangChain", "sentence-transformers", "scikit-learn"],
    "github": "https://github.com/SurajSanap/Shadow",
    "webapp": "https://Shadowproject.streamlit.app" // Replace with the actual live link if available
  },

  {
    "id": 6,
    "title": "IndShield",
    "thumbnail": "indshield",
    "categories": ["machine learning", "web app"],
    "description": "A Flask web app that analyzes live CCTV feeds for safety gear and restricted-zone activity, with gesture-triggered emergency alerts. It uses YOLOv8, MediaPipe, and OpenCV for real-time detection.",
    "image": indShieldImage,
    "tags": ["Python", "Flask", "YOLOv8", "MediaPipe", "OpenCV", "SQL"],
    "github": "https://github.com/SurajSanap/IndShield_Intro",
    "webapp": "https://github.com/SurajSanap/IndShield_Intro" // Replace with the actual live link if available
  },
  
  
];
