import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>Little Lemon</h4>
          <p>Mediterranean cuisine with a modern twist</p>
        </div>

        <div className="footer-section">
          <h5>Navigation</h5>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#menu">Menu</a>
            </li>
            <li>
              <a href="#reservations">Reservations</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h5>Contact</h5>
          <p>Address: 123 Restaurant Lane</p>
          <p>Phone: (555) 123-4567</p>
          <p>Email: info@littlelemon.com</p>
        </div>

        <div className="footer-section">
          <h5>Hours</h5>
          <p>Mon - Thu: 11am - 10pm</p>
          <p>Fri - Sat: 11am - 11pm</p>
          <p>Sunday: 12pm - 10pm</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
      </div>
    </footer>
  );
}
