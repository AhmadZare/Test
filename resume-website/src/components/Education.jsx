import './Education.css';

const Education = () => {
  const educations = [
    {
      degree: 'کارشناسی ارشد مهندسی کامپیوتر',
      school: 'دانشگاه صنعتی شریف',
      period: '۱۳۹۸ - ۱۴۰۰',
      gpa: 'معدل: ۱۸.۵',
      description: 'تخصص: هوش مصنوعی و یادگیری ماشین'
    },
    {
      degree: 'کارشناسی مهندسی نرم‌افزار',
      school: 'دانشگاه تهران',
      period: '۱۳۹۴ - ۱۳۹۸',
      gpa: 'معدل: ۱۷.۸',
      description: 'پروژه پایانی: سیستم مدیریت محتوا با React و Node.js'
    }
  ];

  return (
    <section className="education section">
      <h2 className="section-title">تحصیلات</h2>
      <div className="education-grid">
        {educations.map((edu, index) => (
          <div key={index} className="education-card">
            <div className="education-icon">🎓</div>
            <h3 className="education-degree">{edu.degree}</h3>
            <div className="education-school">{edu.school}</div>
            <div className="education-period">{edu.period}</div>
            <div className="education-gpa">{edu.gpa}</div>
            <p className="education-description">{edu.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
