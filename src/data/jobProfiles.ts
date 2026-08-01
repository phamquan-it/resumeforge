import type { JobProfile } from "../types";

const jobProfiles: JobProfile[] = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    technologies: ['React', 'Vue.js', 'Angular', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind', 'Next.js', 'Sass', 'Redux'],
    keywords: ['UI', 'UX', 'responsive', 'SPA', 'component', 'state management', 'web performance', 'accessibility'],
    description: 'Xây dựng giao diện người dùng hiện đại, responsive và tối ưu trải nghiệm người dùng',
    requiredSkills: ['React', 'TypeScript', 'HTML/CSS', 'Responsive Design', 'State Management'],
    experienceLevel: 'Mid',
    icon: 'https://cdn-icons-png.flaticon.com/128/1541/1541399.png'
  },
  {
    id: 'backend',
    title: 'Backend Developer',
    technologies: ['Node.js', 'Python', 'Java', 'Spring Boot', 'Django', 'PostgreSQL', 'MongoDB', 'Docker', 'Redis', 'GraphQL'],
    keywords: ['API', 'database', 'microservices', 'authentication', 'scalable', 'performance', 'caching', 'security'],
    description: 'Phát triển hệ thống backend mạnh mẽ, RESTful APIs, microservices và xử lý dữ liệu',
    requiredSkills: ['Node.js/Python', 'Database Design', 'API Development', 'Microservices', 'Docker'],
    experienceLevel: 'Senior',
    icon: 'https://cdn-icons-png.flaticon.com/128/15714/15714837.png'
  },
  {
    id: 'fullstack',
    title: 'Full Stack Developer',
    technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Express.js', 'Next.js', 'Docker', 'AWS', 'GraphQL', 'PostgreSQL'],
    keywords: ['end-to-end', 'full cycle', 'scalable', 'cloud', 'performance', 'architecture', 'devops'],
    description: 'Phát triển toàn diện cả frontend và backend, xây dựng ứng dụng end-to-end',
    requiredSkills: ['React', 'Node.js', 'TypeScript', 'MongoDB/PostgreSQL', 'Cloud Services'],
    experienceLevel: 'Senior',
    icon: 'https://cdn-icons-png.flaticon.com/128/16437/16437744.png'
  },
  {
    id: 'devops',
    title: 'DevOps Engineer',
    technologies: ['Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Jenkins', 'Terraform', 'Ansible', 'Prometheus', 'Grafana'],
    keywords: ['CI/CD', 'infrastructure', 'automation', 'monitoring', 'scalability', 'reliability', 'security'],
    description: 'Xây dựng và quản lý CI/CD pipelines, infrastructure as code, monitoring và scaling',
    requiredSkills: ['Docker', 'Kubernetes', 'Cloud (AWS/GCP)', 'CI/CD', 'Linux'],
    experienceLevel: 'Senior',
    icon: 'https://cdn-icons-png.flaticon.com/128/12372/12372204.png'
  },
  {
    id: 'mobile',
    title: 'Mobile Developer',
    technologies: ['React Native', 'Flutter', 'iOS', 'Android', 'Kotlin', 'Swift', 'Firebase', 'GraphQL', 'Push Notifications'],
    keywords: ['native', 'cross-platform', 'app store', 'mobile UI', 'performance', 'offline', 'push notifications'],
    description: 'Phát triển ứng dụng di động đa nền tảng với trải nghiệm native',
    requiredSkills: ['React Native/Flutter', 'Mobile UI/UX', 'API Integration', 'Firebase', 'App Store'],
    experienceLevel: 'Mid',
    icon: 'https://cdn-icons-png.flaticon.com/128/3437/3437364.png'
  },
  {
    id: 'data',
    title: 'Data Scientist',
    technologies: ['Python', 'R', 'SQL', 'TensorFlow', 'PyTorch', 'Pandas', 'Machine Learning', 'Statistics', 'Data Visualization'],
    keywords: ['analytics', 'machine learning', 'statistics', 'visualization', 'big data', 'insights'],
    description: 'Phân tích dữ liệu, xây dựng mô hình ML/DL và đưa ra insights',
    requiredSkills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Data Visualization'],
    experienceLevel: 'Senior',
    icon: 'https://cdn-icons-png.flaticon.com/128/2393/2393115.png'
  },
  {
    id: 'ai-engineer',
    title: 'AI/ML Engineer',
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'Transformers', 'MLOps', 'FastAPI'],
    keywords: ['AI', 'machine learning', 'deep learning', 'NLP', 'computer vision', 'LLM', 'neural networks'],
    description: 'Xây dựng và triển khai các mô hình AI/ML, xử lý ngôn ngữ tự nhiên và thị giác máy tính',
    requiredSkills: ['Python', 'TensorFlow/PyTorch', 'NLP/CV', 'MLOps', 'Cloud AI'],
    experienceLevel: 'Senior',
    icon: 'https://cdn-icons-png.flaticon.com/128/14509/14509672.png'
  },
  {
    id: 'product',
    title: 'Product Manager',
    technologies: ['Jira', 'Confluence', 'Figma', 'Miro', 'Agile', 'Scrum', 'Analytics', 'User Research'],
    keywords: ['product strategy', 'roadmap', 'user stories', 'MVP', 'agile', 'market research', 'stakeholder'],
    description: 'Quản lý sản phẩm, định hướng chiến lược và phát triển sản phẩm công nghệ',
    requiredSkills: ['Product Strategy', 'Agile/Scrum', 'User Research', 'Roadmap Planning', 'Communication'],
    experienceLevel: 'Senior',
    icon: '📋'
  }
];


export default jobProfiles
