// ── Career profiles ────────────────────────────────────────────────────────
// Each profile drives: recommended template, section order, visible sections,
// and the label shown in the wizard's profile-segmentation step.
export const CAREER_PROFILES = {
  student: {
    id: "student",
    label: "Student",
    icon: "🎓",
    desc: "Currently studying, no or little work experience",
    recommendedTemplate: "Modern",
    recommendedTemplates: ["Modern", "Minimal"],
    sectionOrder: ["objective", "education", "skills", "projects", "certifications", "experience", "languages"],
    visibleSections: ["objective", "education", "skills", "projects", "certifications"],
  },
  fresher: {
    id: "fresher",
    label: "Fresh Graduate",
    icon: "🚀",
    desc: "Recently graduated, looking for first job",
    recommendedTemplate: "Professional",
    recommendedTemplates: ["Professional", "Modern"],
    sectionOrder: ["objective", "education", "skills", "projects", "experience", "certifications", "languages"],
    visibleSections: ["objective", "education", "skills", "projects", "experience", "certifications"],
  },
  experienced: {
    id: "experienced",
    label: "Experienced",
    icon: "💼",
    desc: "1+ years of work experience",
    recommendedTemplate: "Executive",
    recommendedTemplates: ["Executive", "Professional"],
    sectionOrder: ["objective", "experience", "skills", "education", "projects", "certifications", "languages"],
    visibleSections: ["objective", "experience", "skills", "education", "projects", "certifications"],
  },
  career_change: {
    id: "career_change",
    label: "Career Change",
    icon: "🔄",
    desc: "Switching fields or industries",
    recommendedTemplate: "Creative",
    recommendedTemplates: ["Creative", "Minimal"],
    sectionOrder: ["objective", "skills", "experience", "education", "projects", "certifications", "languages"],
    visibleSections: ["objective", "skills", "experience", "education", "projects"],
  },
};

// ── Expert suggestions ─────────────────────────────────────────────────────
// One-click pre-written content shown inside each wizard step.
// Keyed by section, then by field (falls back to "default").
export const EXPERT_SUGGESTIONS = {
  objective: {
    "Computer Science / IT": [
      "Motivated Computer Science graduate seeking entry-level software development roles to apply strong programming skills in Python, JavaScript, and React.js while contributing to innovative tech solutions.",
      "Passionate full-stack developer with hands-on project experience in React and Node.js, eager to join a dynamic team and build scalable web applications.",
      "Detail-oriented CS student with expertise in data structures and algorithms, seeking a software engineering internship to solve real-world problems.",
    ],
    "Data Science & AI": [
      "Aspiring Data Scientist with strong foundation in Python, Machine Learning, and statistical analysis, seeking to leverage AI skills to drive data-driven business decisions.",
      "ML enthusiast with hands-on experience in TensorFlow and Scikit-learn, eager to apply predictive modeling skills in a challenging data science role.",
    ],
    "Web Development": [
      "Creative front-end developer skilled in React.js, Tailwind CSS, and modern JavaScript, passionate about building beautiful, performant user interfaces.",
      "Full-stack web developer with experience in MERN stack, seeking to contribute to impactful web products in a collaborative engineering team.",
    ],
    "MBA / Management": [
      "Dynamic MBA graduate with strong analytical and leadership skills, seeking a management role to drive strategic growth and operational excellence.",
      "Results-oriented business professional with expertise in market research and financial analysis, eager to contribute to organizational success.",
    ],
    default: [
      "Motivated and detail-oriented graduate seeking an entry-level position to apply academic knowledge and contribute meaningfully to organizational goals.",
      "Enthusiastic professional with strong problem-solving skills and a passion for continuous learning, looking to grow in a challenging role.",
    ],
  },

  experience: {
    "Computer Science / IT": [
      "Developed and maintained RESTful APIs using Node.js and Express, improving response time by 30%.",
      "Collaborated with cross-functional teams to deliver 3 production features using React.js and TypeScript.",
      "Wrote unit and integration tests achieving 85% code coverage, reducing production bugs by 40%.",
      "Optimized SQL queries and database schema, reducing page load time from 4s to 1.2s.",
      "Participated in daily standups and sprint planning in an Agile/Scrum environment.",
    ],
    "Data Science & AI": [
      "Built and deployed a machine learning model achieving 94% accuracy on customer churn prediction.",
      "Performed exploratory data analysis on 500K+ records using Pandas and Matplotlib.",
      "Automated data pipeline using Python scripts, reducing manual processing time by 60%.",
    ],
    "MBA / Management": [
      "Led a team of 8 to execute a market expansion strategy, resulting in 25% revenue growth.",
      "Conducted competitive analysis across 5 product categories and presented findings to senior leadership.",
      "Managed end-to-end project delivery for a $2M initiative, completing 2 weeks ahead of schedule.",
    ],
    default: [
      "Contributed to team projects and delivered tasks on time with high quality standards.",
      "Collaborated with senior team members to learn industry best practices and improve processes.",
      "Assisted in research, documentation, and reporting activities for the department.",
    ],
  },

  education: {
    default: [
      "Relevant coursework: Data Structures, Algorithms, Database Management, Operating Systems",
      "Relevant coursework: Machine Learning, Statistics, Linear Algebra, Data Mining",
      "Relevant coursework: Web Technologies, Software Engineering, Computer Networks",
      "Academic achievement: Maintained Dean's List for 3 consecutive semesters",
      "Academic achievement: Graduated with First Class Honors (CGPA 8.5+)",
    ],
  },

  skills: {
    "Computer Science / IT": {
      technical: ["Python", "JavaScript", "React.js", "Node.js", "SQL", "Git/GitHub", "REST APIs", "HTML/CSS", "TypeScript", "MongoDB"],
      soft: ["Problem Solving", "Teamwork", "Communication", "Attention to Detail", "Time Management"],
    },
    "Data Science & AI": {
      technical: ["Python", "Machine Learning", "TensorFlow", "Pandas", "NumPy", "SQL", "Data Visualization", "Scikit-learn", "Statistics"],
      soft: ["Analytical Thinking", "Critical Thinking", "Communication", "Curiosity", "Attention to Detail"],
    },
    "Web Development": {
      technical: ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "MongoDB", "Git", "Tailwind CSS", "REST APIs"],
      soft: ["Creativity", "Problem Solving", "Collaboration", "Adaptability"],
    },
    "MBA / Management": {
      technical: ["MS Excel", "PowerPoint", "Financial Analysis", "Market Research", "SAP", "PowerBI", "Project Management"],
      soft: ["Leadership", "Strategic Thinking", "Communication", "Negotiation", "Decision Making"],
    },
    default: {
      technical: ["MS Office", "Google Workspace", "Data Analysis", "Research", "Documentation"],
      soft: ["Communication", "Teamwork", "Problem Solving", "Time Management", "Adaptability"],
    },
  },

  projects: {
    "Computer Science / IT": [
      { title: "E-Commerce Platform", tech: "React, Node.js, MongoDB", description: "Built a full-stack shopping platform with cart, payment gateway, and admin dashboard serving 500+ test users." },
      { title: "Real-time Chat App", tech: "Socket.io, Node.js, React", description: "Developed a multi-room chat application with user authentication, online status indicators, and file sharing." },
      { title: "Student Attendance System", tech: "Python, Flask, MySQL", description: "Automated attendance tracking with QR code scanning, reducing manual effort by 80% for 200+ students." },
    ],
    "Data Science & AI": [
      { title: "House Price Predictor", tech: "Python, Scikit-learn, Flask", description: "ML regression model predicting property prices with 92% accuracy, deployed as a web API." },
      { title: "Sentiment Analysis Dashboard", tech: "Python, NLTK, Streamlit", description: "Real-time sentiment analysis of customer reviews with interactive visualizations and trend reports." },
    ],
    "Web Development": [
      { title: "Portfolio Website", tech: "React, Tailwind CSS, Framer Motion", description: "Responsive personal portfolio with smooth animations, dark mode, and 95+ Lighthouse performance score." },
      { title: "Blog CMS Platform", tech: "Next.js, PostgreSQL, GraphQL", description: "Content management system with rich text editor, SEO optimization, and 1000+ monthly active users." },
    ],
    default: [
      { title: "Final Year Project", tech: "Relevant technologies", description: "Designed and implemented a solution addressing a real-world problem, demonstrating technical and analytical skills." },
      { title: "Academic Research Project", tech: "Research tools", description: "Conducted in-depth research and presented findings to faculty, receiving distinction grade." },
    ],
  },
};
