// src/data/objectiveTemplates.ts

// Objective Templates in English - ATS Optimized
export const objectiveTemplates: Record<string, string[]> = {
  'frontend': [
    'Seeking a Frontend Developer position to build modern web applications using {tech} with a focus on optimal user experience. Passionate about creating visually appealing, accessible, and high-performance user interfaces.',
    'Goal-oriented Frontend Developer aiming to leverage expertise in {tech} to contribute to innovative projects. Dedicated to delivering responsive, user-centric solutions that enhance digital experiences.',
    'Results-driven Frontend Developer with strong background in {tech}. Committed to building complex SPA applications, optimizing web performance, and implementing best practices in UI/UX design.'
  ],
  'backend': [
    'Aspiring Backend Developer focused on building scalable, high-performance systems with {tech}. Skilled in API design, database optimization, and microservices architecture.',
    'Detail-oriented Backend Developer seeking to apply deep knowledge of {tech} and database systems to solve complex problems. Experienced in designing robust, secure, and maintainable backend solutions.',
    'Passionate Backend Developer with expertise in {tech}. Aiming to build high-throughput APIs and distributed systems capable of handling millions of requests with low latency.'
  ],
  'fullstack': [
    'Versatile Full Stack Developer with comprehensive experience in {tech}. Capable of building end-to-end applications from frontend to backend with a focus on quality and performance.',
    'Full Stack Developer seeking to leverage both frontend and backend expertise with {tech} to deliver complete, scalable products. Committed to optimizing user experience and system architecture.',
    'Adaptable Full Stack Developer with strong background in {tech}. Dedicated to building robust web applications with clean architecture, ensuring scalability and maintainability.'
  ],
  'devops': [
    'Results-oriented DevOps Engineer seeking to automate workflows and optimize cloud infrastructure with {tech}. Experienced in CI/CD pipelines, containerization, and cloud-native architectures.',
    'DevOps professional with expertise in {tech} and cloud platforms. Dedicated to improving development processes, ensuring system reliability, and implementing scalable infrastructure solutions.',
    'Infrastructure-focused DevOps Engineer aiming to leverage {tech} to build resilient systems. Passionate about automation, monitoring, and continuous delivery in cloud environments.'
  ],
  'mobile': [
    'Mobile Developer with expertise in {tech} seeking to build cross-platform applications with native-like performance. Dedicated to creating engaging, responsive, and user-friendly mobile experiences.',
    'Results-driven Mobile Developer with strong background in {tech}. Experienced in developing applications for both iOS and Android platforms, focusing on performance and user engagement.',
    'Mobile Developer passionate about building high-quality applications using {tech}. Committed to delivering smooth interactions, offline capabilities, and modern mobile features.'
  ],
  'data': [
    'Data Scientist with strong background in {tech}. Seeking to apply analytical skills to extract insights from data, build predictive models, and support data-driven business decisions.',
    'Results-oriented Data Scientist experienced in {tech}. Dedicated to transforming raw data into actionable insights through machine learning and statistical analysis.',
    'Data professional with expertise in {tech} aiming to solve real-world problems through data analysis and predictive modeling. Passionate about deriving value from complex datasets.'
  ],
  'ai-engineer': [
    'AI/ML Engineer with deep expertise in {tech}. Seeking to build and deploy deep learning models for NLP and computer vision applications, driving innovation in AI products.',
    'Machine Learning Engineer focused on {tech} with experience in neural networks and transformer architectures. Dedicated to bridging the gap between research and production AI solutions.',
    'AI Engineer passionate about applying {tech} to solve complex problems. Experienced in developing intelligent systems that leverage state-of-the-art machine learning techniques.'
  ],
  'product': [
    'Product Manager with experience in technology-driven product development. Skilled in strategy, roadmap planning, and cross-functional team leadership to deliver successful products.',
    'Strategic Product Manager seeking to combine business acumen and technology knowledge to build market-leading products. Experienced in driving product vision from concept to launch.',
    'Product Management professional with strong background in agile development. Dedicated to optimizing user experience, achieving business goals, and leading teams to deliver impactful products.'
  ]
};

// Fallback/default template when job type not found
export const defaultObjectiveTemplates: string[] = [
  'Ambitious technology professional seeking a challenging role where I can apply my skills in software development and deliver innovative solutions. Committed to continuous learning and professional growth.',
  'Results-oriented software developer with strong technical background and problem-solving skills. Seeking a position where I can contribute to meaningful projects and grow as a professional.',
  'Passionate about technology and software development, aiming to join a dynamic team where I can leverage my skills to build impactful products and drive business success.'
];
