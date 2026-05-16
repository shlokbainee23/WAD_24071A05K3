import '../styles/footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">
          &copy; {year} Safar Tourism App · 24071A05K3
        </p>
      </div>
    </footer>
  );
}

export default Footer;
