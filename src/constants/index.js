export const FIELD_SKILLS = {
  "Computer Science / IT": ["Python", "JavaScript", "Java", "C++", "SQL", "Git/GitHub", "Data Structures", "Algorithms", "React.js", "Node.js", "MongoDB", "REST APIs", "HTML/CSS", "TypeScript"],
  "Data Science & AI": ["Python", "R", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Pandas", "NumPy", "SQL", "Data Visualization", "Statistics", "NLP", "Computer Vision"],
  "Web Development": ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs", "Git", "TypeScript", "Tailwind CSS", "Docker"],
  "Mobile Development": ["React Native", "Flutter", "Kotlin", "Swift", "Firebase", "REST APIs", "Git", "UI/UX Design", "Android SDK", "Xcode"],
  "Mechanical Engineering": ["AutoCAD", "SolidWorks", "ANSYS", "CATIA", "MATLAB", "Manufacturing Processes", "Thermodynamics", "CNC Programming", "Six Sigma", "MS Project"],
  "Electronics & ECE": ["Circuit Design", "VLSI Design", "Embedded C", "Arduino", "Raspberry Pi", "PCB Design", "MATLAB/Simulink", "Signal Processing", "Microcontrollers", "IoT"],
  "Civil Engineering": ["AutoCAD", "STAAD Pro", "SAP2000", "Revit", "MS Project", "Structural Analysis", "Surveying", "Estimation & Costing"],
  "MBA / Management": ["Leadership", "Strategic Planning", "Financial Analysis", "Market Research", "Project Management", "MS Excel", "PowerPoint", "SAP", "CRM Tools", "Business Analytics"],
  "BCA / MCA": ["Java", "Python", "PHP", "MySQL", "HTML/CSS", "JavaScript", "C/C++", "DBMS", "Operating Systems", "Networking Basics", "Android Development"],
  "Commerce / Finance": ["Tally ERP", "MS Excel (Advanced)", "Financial Modeling", "GST & Taxation", "Accounting", "SAP FICO", "PowerBI", "Auditing", "Financial Analysis"],
};

export const ALL_PROJECTS = {
  "Computer Science / IT": [
    { title: "Student Attendance System", tech: "Python, Flask, MySQL", desc: "Automated attendance tracking with QR code scanning, analytics dashboard and email notifications" },
    { title: "Expense Tracker App", tech: "React.js, Node.js, MongoDB", desc: "Personal finance management app with budget planning, categorization and visual monthly reports" },
    { title: "Online Quiz Platform", tech: "HTML/CSS, JavaScript, Firebase", desc: "Interactive quiz site with timer, leaderboard, admin panel and score history" },
    { title: "E-commerce Website", tech: "React, Node.js, MongoDB, Stripe", desc: "Full-stack shopping platform with cart, wishlist, and Stripe payment gateway integration" },
    { title: "Real-time Chat App", tech: "Socket.io, Node.js, React", desc: "Multi-room chat application with user authentication, online status and file sharing" },
  ],
  "Data Science & AI": [
    { title: "Sentiment Analysis Dashboard", tech: "Python, NLTK, Streamlit", desc: "Analyze customer review or social media sentiment in real-time with visual charts" },
    { title: "House Price Predictor", tech: "Python, Scikit-learn, Flask", desc: "ML regression model predicting property prices achieving 92% accuracy on test data" },
    { title: "Fake News Detector", tech: "Python, NLP, Logistic Regression", desc: "Binary classifier distinguishing real vs fake news articles using TF-IDF and ML" },
    { title: "Customer Churn Predictor", tech: "Python, XGBoost, Tableau", desc: "Predict customer churn probability with feature importance analysis and business insights" },
  ],
  "Web Development": [
    { title: "Job Portal Platform", tech: "Next.js, MongoDB, Tailwind CSS", desc: "Job posting and application platform targeting freshers with resume upload and email alerts" },
    { title: "Blog & CMS Platform", tech: "React, GraphQL, PostgreSQL", desc: "Content management system with rich markdown editor, SEO optimization and analytics" },
    { title: "Restaurant Ordering System", tech: "React, Firebase, Stripe", desc: "Online food ordering with QR code menu, real-time order tracking and payment gateway" },
  ],
  "Mobile Development": [
    { title: "Fitness Tracker App", tech: "Flutter, Firebase, Google Fit API", desc: "Track workouts, calories and health metrics with streak-based gamification and charts" },
    { title: "Language Learning App", tech: "React Native, MongoDB, TTS API", desc: "Gamified language learning with flashcards, spaced repetition algorithm and XP streaks" },
  ],
  "Mechanical Engineering": [
    { title: "Automated Solar Panel Tracker", tech: "Arduino, SolidWorks, Embedded C", desc: "Sun-tracking solar panel system using servo motors, improving energy efficiency by 30%" },
    { title: "Smart Irrigation System", tech: "IoT Sensors, Arduino, CAD Design", desc: "Soil moisture-based automated irrigation reducing water wastage by 40% in field trials" },
  ],
  "Electronics & ECE": [
    { title: "Smart Home Automation", tech: "Arduino, NodeMCU, MQTT", desc: "IoT-based home automation system controlling appliances via mobile app and voice commands" },
  ],
  "Civil Engineering": [
    { title: "Structural Analysis Tool", tech: "STAAD Pro, AutoCAD, Excel VBA", desc: "Automated structural load calculation tool reducing design time by 50% for beam design" },
  ],
  "MBA / Management": [
    { title: "Market Research Dashboard", tech: "Excel, PowerBI, Python", desc: "Competitive analysis dashboard tracking 15 KPIs across 5 product categories with forecasting" },
  ],
  "BCA / MCA": [
    { title: "Online Examination System", tech: "PHP, MySQL, JavaScript", desc: "Web-based exam portal with randomized questions, anti-cheat detection and instant result" },
  ],
  "Commerce / Finance": [
    { title: "Financial Portfolio Tracker", tech: "Excel VBA, PowerBI, Python", desc: "Investment portfolio tracker with returns analysis, risk metrics and visual reporting" },
  ],
};

export const SOFT_SKILLS_LIST = [
  "Communication", "Teamwork", "Problem Solving", "Leadership", "Time Management",
  "Critical Thinking", "Adaptability", "Creativity", "Attention to Detail",
  "Work Ethic", "Collaboration", "Initiative",
];

export const INITIAL_RESUME = {
  personal: { name: "", phone: "", email: "", linkedin: "", portfolio: "", address: "", title: "" },
  objective: "",
  education: [{ id: 1, degree: "", college: "", university: "", year: "", grade: "" }],
  skills: { technical: [], soft: [] },
  projects: [{ id: 1, title: "", description: "", tech: "" }],
  certifications: [{ id: 1, name: "", org: "" }],
  experience: [{ id: 1, company: "", role: "", duration: "", description: "" }],
  languages: [],
  achievements: "",
  interests: "",
  publications: [{ id: 1, title: "", journal: "", year: "" }],
  customSections: {},  // { [sectionId]: { title: string, content: string } }
};
