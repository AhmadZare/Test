import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="profile-image">
          <div className="avatar-placeholder">👤</div>
        </div>
        <h1 className="name">نام و نام خانوادگی</h1>
        <p className="title">توسعه‌دهنده فول استک</p>
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:email@example.com">Email</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
