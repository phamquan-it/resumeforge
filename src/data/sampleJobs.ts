// src/data/sampleJobs.ts
import type { SavedJob } from '../store/slices/jobSlice';

export const sampleJobs: Omit<SavedJob, 'id' | 'dateSaved'>[] = [
  {
    title: 'Senior Frontend Developer',
    company: 'TechVision Solutions',
    description: `We are looking for a Senior Frontend Developer to join our team. You will be responsible for building responsive, user-friendly web applications using modern JavaScript frameworks.

Requirements:
- 5+ years of experience in frontend development
- Strong proficiency in React.js and TypeScript
- Experience with HTML5, CSS3, Tailwind CSS
- Understanding of state management (Redux, Zustand)
- Experience with RESTful APIs and GraphQL
- Knowledge of responsive design and cross-browser compatibility
- Familiarity with Git and version control
- Experience with Next.js is a plus

Benefits:
- Competitive salary
- Flexible working hours
- Remote work options
- Health insurance
- Annual performance bonus`,
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux', 'GraphQL'],
    requiredSkills: ['React', 'TypeScript', 'HTML/CSS', 'Responsive Design', 'State Management'],
    keywords: ['UI', 'UX', 'responsive', 'SPA', 'component', 'state management', 'web performance', 'accessibility'],
    source: 'LinkedIn',
    url: 'https://linkedin.com/jobs/techvision-frontend',
    salary: '$2000 - $3500',
    location: 'Ho Chi Minh City, Vietnam',
    status: 'saved',
  },
  {
    title: 'Backend Developer (Node.js)',
    company: 'DataFlow Systems',
    description: `We are seeking a Backend Developer to design, develop, and maintain robust backend systems. You will work with microservices architecture and cloud-native technologies.

Requirements:
- 3+ years of experience in backend development
- Strong expertise in Node.js and Python
- Experience with PostgreSQL, MongoDB, Redis
- Experience with microservices architecture and Docker
- Knowledge of AWS cloud services
- Experience with CI/CD pipelines
- Understanding of message queues (RabbitMQ, Kafka)
- Strong problem-solving and analytical skills

Benefits:
- Attractive salary package
- 13th month salary + performance bonus
- Premium health insurance
- Laptop and equipment provided`,
    technologies: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS', 'Redis'],
    requiredSkills: ['Node.js', 'Python', 'Database Design', 'API Development', 'Docker'],
    keywords: ['API', 'microservices', 'scalable', 'performance', 'caching', 'security'],
    source: 'TopDev',
    url: 'https://topdev.com/jobs/dataflow-backend',
    salary: '$1800 - $3000',
    location: 'Hanoi, Vietnam',
    status: 'applied',
  },
  {
    title: 'Full Stack Developer',
    company: 'E-Commerce Plus',
    description: `We are looking for a Full Stack Developer to build and maintain web applications from frontend to backend. You will work with modern technologies and agile methodologies.

Requirements:
- 4+ years of experience in full stack development
- Proficiency in React.js, Next.js
- Strong experience with Node.js, Express.js
- Experience with MongoDB, PostgreSQL
- Understanding of TypeScript and JavaScript (ES6+)
- Experience with REST APIs and GraphQL
- Familiarity with Docker and containerization
- Knowledge of cloud platforms (AWS, GCP)
- Experience with Git and Agile/Scrum workflows

Benefits:
- Competitive salary + yearly performance bonus
- 15 days annual leave + public holidays
- Full social insurance
- Free lunch and parking`,
    technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Next.js', 'Docker', 'GraphQL'],
    requiredSkills: ['React', 'Node.js', 'TypeScript', 'MongoDB/PostgreSQL', 'Cloud Services'],
    keywords: ['end-to-end', 'full cycle', 'scalable', 'cloud', 'performance', 'architecture'],
    source: 'ITviec',
    url: 'https://itviec.com/jobs/ecommerce-fullstack',
    salary: '$2200 - $4000',
    location: 'Da Nang, Vietnam',
    status: 'interviewing',
  },
  {
    title: 'DevOps Engineer',
    company: 'CloudNative Corp',
    description: `We are seeking a DevOps Engineer to automate and optimize our infrastructure and deployment processes.

Requirements:
- 3+ years of experience in DevOps/SRE
- Strong experience with Docker and Kubernetes
- Deep understanding of cloud providers (AWS, GCP)
- Experience with CI/CD tools (Jenkins, GitLab CI)
- Knowledge of infrastructure as code (Terraform, Ansible)
- Experience with monitoring and logging (Prometheus, Grafana)
- Proficiency in Linux and scripting (Bash, Python)
- Understanding of networking and security best practices

Benefits:
- Attractive salary package
- Annual bonus
- Flexible working hours
- Remote-first culture
- Learning and development budget`,
    technologies: ['Docker', 'Kubernetes', 'AWS', 'Terraform', 'Jenkins', 'Grafana', 'Python'],
    requiredSkills: ['Docker', 'Kubernetes', 'Cloud (AWS/GCP)', 'CI/CD', 'Linux'],
    keywords: ['infrastructure', 'automation', 'monitoring', 'scalability', 'reliability', 'security'],
    source: 'VietnamWorks',
    url: 'https://vietnamworks.com/jobs/cloudnative-devops',
    salary: '$2500 - $4500',
    location: 'Remote',
    status: 'saved',
  },
  {
    title: 'AI/ML Engineer',
    company: 'AI Research Lab',
    description: `We are looking for an AI/ML Engineer to research and deploy deep learning models for NLP and Computer Vision applications.

Requirements:
- 3+ years of experience in AI/ML
- Strong proficiency in Python (NumPy, Pandas, Scikit-learn)
- Experience with TensorFlow, PyTorch
- Knowledge of NLP and Computer Vision
- Experience with MLOps and model deployment
- Understanding of transformer architectures (BERT, GPT)
- Strong analytical and problem-solving skills
- Bachelor's/Master's degree in Computer Science or related field

Benefits:
- Competitive salary
- R&D budget
- Flexible working hours
- Remote work options
- Professional development support`,
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'FastAPI', 'Docker'],
    requiredSkills: ['Python', 'TensorFlow/PyTorch', 'NLP/CV', 'MLOps', 'Cloud AI'],
    keywords: ['AI', 'machine learning', 'deep learning', 'transformers', 'neural networks'],
    source: 'Referral',
    url: 'https://airesearch.com/jobs/ml-engineer',
    salary: '$2800 - $5000',
    location: 'Hanoi, Vietnam',
    status: 'saved',
  },
];
