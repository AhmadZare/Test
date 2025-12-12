import './Contact.css';

const Contact = () => {
  return (
    <section className="contact section">
      <h2 className="section-title">تماس با من</h2>
      <div className="contact-content">
        <p className="contact-intro">
          برای همکاری، پیشنهادهای شغلی یا هر سوالی، خوشحال می‌شوم با شما در ارتباط باشم.
        </p>
        <div className="contact-methods">
          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div className="contact-info">
              <h3>ایمیل</h3>
              <a href="mailto:your.email@example.com">your.email@example.com</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">💼</div>
            <div className="contact-info">
              <h3>LinkedIn</h3>
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/yourprofile
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">💻</div>
            <div className="contact-info">
              <h3>GitHub</h3>
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                github.com/yourusername
              </a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon">📱</div>
            <div className="contact-info">
              <h3>تلفن</h3>
              <a href="tel:+989123456789">+98 912 345 6789</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
