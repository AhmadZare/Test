import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {currentYear} تمامی حقوق محفوظ است | ساخته شده با ❤️ و React</p>
    </footer>
  );
};

export default Footer;
