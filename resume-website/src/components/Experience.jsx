import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'توسعه‌دهنده ارشد React',
      company: 'شرکت فناوری ABC',
      period: '۱۴۰۲ - اکنون',
      description: [
        'توسعه و نگهداری اپلیکیشن‌های React با استفاده از بهترین روش‌های صنعت',
        'همکاری با تیم طراحی برای پیاده‌سازی رابط کاربری زیبا و کاربرپسند',
        'بهینه‌سازی عملکرد و افزایش سرعت بارگذاری تا ۴۰٪'
      ]
    },
    {
      title: 'توسعه‌دهنده فول استک',
      company: 'استارت‌آپ XYZ',
      period: '۱۴۰۰ - ۱۴۰۲',
      description: [
        'ساخت API های RESTful با Node.js و Express',
        'طراحی و پیاده‌سازی پایگاه داده با MongoDB',
        'توسعه رابط کاربری با React و TypeScript'
      ]
    },
    {
      title: 'توسعه‌دهنده جونیور',
      company: 'شرکت نرم‌افزاری DEF',
      period: '۱۳۹۸ - ۱۴۰۰',
      description: [
        'کمک به توسعه وب‌سایت‌های تجاری',
        'یادگیری تکنولوژی‌های مدرن و کار تیمی',
        'رفع باگ‌ها و بهبود کیفیت کد'
      ]
    }
  ];

  return (
    <section className="experience section">
      <h2 className="section-title">تجربه کاری</h2>
      <div className="experience-timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-item">
            <div className="timeline-marker"></div>
            <div className="experience-content">
              <h3 className="experience-title">{exp.title}</h3>
              <div className="experience-company">{exp.company}</div>
              <div className="experience-period">{exp.period}</div>
              <ul className="experience-description">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
