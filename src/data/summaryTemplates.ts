// src/data/summaryTemplates.ts

// Summary Templates in English - ATS Optimized
export const summaryTemplates: Record<string, string[]> = {
  'frontend': [
    'Frontend Developer with {experience}+ years of experience specializing in {tech}. Successfully built and deployed {projects}+ web projects ranging from startup MVPs to enterprise-grade applications. Expert in performance optimization, SEO implementation, and accessibility standards (WCAG). Passionate about creating visually stunning UI/UX designs and consistently applying industry best practices in software development.',
    'Results-driven Frontend Developer with {experience} years of experience in {tech}. Proven track record working in Agile teams, contributing to high-traffic products with millions of users. Committed to staying current with emerging technologies and continuously optimizing user experiences across all devices.',
    'Frontend Developer with {experience} years of expertise in {tech}. I believe that polished, seamless interfaces are the cornerstone of successful products. Experienced in delivering projects of varying scales—from small startups to large enterprises—with unwavering focus on code quality, maintainability, and exceptional user experience.'
  ],
  'backend': [
    'Backend Developer with {experience}+ years of experience building scalable, high-performance systems using {tech}. Designed and deployed {projects}+ microservices handling millions of concurrent requests. Deep expertise in database optimization, caching strategies, security implementation, and distributed systems architecture.',
    'Senior Backend Developer with {experience} years of experience in {tech}. Extensive experience building RESTful APIs, processing large-scale data, and optimizing system performance. Passionate about architectural design and solving complex technical challenges with elegant, maintainable solutions.',
    'Backend Engineer with {experience} years of experience mastering {tech}. Contributed to enterprise-scale projects, building robust, highly available systems with strong security posture and horizontal scalability.'
  ],
  'fullstack': [
    'Full Stack Developer with {experience}+ years of experience, proficient in {tech}. Successfully delivered {projects}+ end-to-end applications from frontend UI to backend infrastructure. Experienced in architectural design, performance optimization, and cloud deployment strategies.',
    'Versatile Full Stack Developer with {experience} years of experience in {tech}. Capable of working independently and leading projects from concept to deployment. Passionate about building high-quality products with clean, maintainable architecture and exceptional user experience.',
    'Adaptable Full Stack Developer with {experience} years of experience across the entire technology stack. Successfully contributed to diverse projects from startups to enterprise environments, consistently delivering high-quality code and optimizing application performance.'
  ],
  'devops': [
    'DevOps Engineer with {experience}+ years of experience building and managing cloud infrastructure using {tech}. Established {projects}+ CI/CD pipelines, automated deployment workflows, and implemented comprehensive monitoring solutions. Experienced in large-scale system deployment and infrastructure management.',
    'DevOps Professional with {experience} years of experience in automation and infrastructure as code using {tech}. Proven ability to solve complex scalability and reliability challenges. Passionate about building resilient, self-healing systems and driving automation across the development lifecycle.',
    'DevOps Engineer with {experience} years of experience specializing in {tech}. Worked extensively with cloud-native technologies, containerization (Docker, Kubernetes), and implementing robust monitoring and logging solutions for production environments.'
  ],
  'mobile': [
    'Mobile Developer with {experience}+ years of experience specializing in {tech}. Successfully published {projects}+ applications on App Store and Google Play with {downloads}K+ total downloads. Passionate about delivering smooth, intuitive user experiences and optimizing app performance.',
    'Mobile Developer with {experience} years of experience in {tech}. Experienced in building cross-platform applications, integrating RESTful APIs, and implementing native device features. Committed to staying current with mobile development trends and best practices.',
    'Mobile Developer passionate about building high-quality applications with {tech}. {experience} years of experience delivering projects from prototype to production, with focus on smooth interactions, offline capabilities, and modern mobile features.'
  ],
  'data': [
    'Data Scientist with {experience}+ years of experience, proficient in {tech}. Developed {projects}+ machine learning models solving complex business problems. Strong ability to analyze large datasets, extract actionable insights, and communicate findings to stakeholders.',
    'Data Scientist with {experience} years of experience specializing in {tech}. Experienced in building end-to-end data pipelines, feature engineering, and deploying ML models in production environments. Passionate about leveraging data to drive business decisions.',
    'Data Scientist with {experience} years of experience combining statistics and machine learning with {tech}. Delivered data-driven solutions for complex problems across multiple industries including finance, healthcare, and e-commerce.'
  ],
  'ai-engineer': [
    'AI/ML Engineer with {experience}+ years of experience specializing in {tech}. Built {projects}+ deep learning models for NLP and Computer Vision applications. Experienced in MLOps, model deployment on cloud platforms, and production-grade AI solutions.',
    'AI Engineer with {experience} years of experience in {tech}. Hands-on experience with transformer models, fine-tuning, and deployment. Passionate about applying cutting-edge AI research to real-world products and solving challenging business problems.',
    'AI/ML Engineer with {experience} years of experience focusing on {tech}. Developed AI solutions across multiple domains including healthcare, finance, and e-commerce, with a focus on production-ready, scalable machine learning systems.'
  ],
  'product': [
    'Product Manager with {experience}+ years of experience in technology-driven product development. Successfully managed {projects}+ products from ideation to launch. Strong skills in market analysis, roadmap planning, and leading cross-functional teams.',
    'Product Manager with {experience} years of experience driving product strategy and development. Proven ability to bridge the gap between business objectives and technical execution, delivering value to users and stakeholders.',
    'Product Manager with {experience} years of experience in technology products. Achieved significant KPIs and user growth for managed products through strategic planning, user-centric design, and data-driven decision making.'
  ]
};

// Fallback/default summary templates
export const defaultSummaryTemplates: string[] = [
  'Technology professional with {experience}+ years of experience in software development. Proven track record of delivering high-quality solutions across the full development lifecycle. Strong problem-solving skills and commitment to continuous learning and professional growth.',
  'Results-driven software developer with {experience} years of experience in {tech}. Demonstrated ability to deliver complex projects on time while maintaining high code quality standards. Passionate about technology innovation and team collaboration.',
  'Versatile software engineer with {experience} years of experience across multiple technologies and domains. Strong foundation in software architecture, design patterns, and development best practices. Committed to building impactful products that solve real user problems.'
];
