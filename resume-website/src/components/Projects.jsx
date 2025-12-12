import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'پلتفرم فروشگاه آنلاین',
      description: 'یک پلتفرم کامل فروشگاه آنلاین با قابلیت پرداخت، مدیریت محصولات و پنل ادمین',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#'
    },
    {
      title: 'اپلیکیشن مدیریت وظایف',
      description: 'برنامه مدیریت وظایف با قابلیت همکاری تیمی، نوتیفیکیشن و ردیابی پیشرفت',
      tech: ['React', 'Firebase', 'Material-UI'],
      link: '#'
    },
    {
      title: 'داشبورد تحلیل داده',
      description: 'داشبورد تعاملی برای نمایش و تحلیل داده‌ها با چارت‌ها و گزارش‌های پیشرفته',
      tech: ['React', 'D3.js', 'Express', 'PostgreSQL'],
      link: '#'
    },
    {
      title: 'سیستم رزرواسیون',
      description: 'سیستم رزرواسیون آنلاین برای رستوران‌ها با تقویم هوشمند و پنل مدیریت',
      tech: ['TypeScript', 'Next.js', 'Prisma', 'MySQL'],
      link: '#'
    }
  ];

  return (
    <section className="projects section">
      <h2 className="section-title">پروژه‌ها</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i} className="tech-badge">{tech}</span>
              ))}
            </div>
            <a href={project.link} className="project-link">
              مشاهده پروژه →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
