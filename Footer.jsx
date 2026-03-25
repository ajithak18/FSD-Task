

const Footer = () => {
  return (
    <div className="footer-wrapper">
      
      {/* CTA SECTION */}
      <div className="cta-box">
        <h1 className="cta-title">
          Ready to Write Your{" "}
          <span className="highlight">Success Story?</span>
        </h1>

        <p className="cta-text">
          These are just a few examples of what we can achieve together.
          Let's discuss your goals and create a custom strategy for your business.
        </p>

        <div className="cta-buttons">
          <button className="btn primary">
            Start Your Success Story ↗
          </button>
          <button className="btn secondary">
            View All Case Studies
          </button>
        </div>
      </div>

      {/* FOOTER SECTION */}
      <div className="footer">
        <div className="footer-left">
          <div className="logo">
            <span className="logo-circle">@</span>
            <span>Swivel</span>
          </div>

          <div className="footer-links">
            <a href="#">About us</a>
            <a href="#">Services</a>
            <a href="#">Use Cases</a>
            <a href="#">Team</a>
            <a href="#">Contact</a>
          </div>

          <div className="social-icons">
            <span>in</span>
            <span>f</span>
            <span>t</span>
          </div>
          <div className="footer-bottom">
        <p>© 2024 Positivus. All Rights Reserved.</p>
        <a href="#">Privacy Policy</a>
      </div>
        </div>

        <div className="footer-right">
          <h3>
            <span className="highlight">Subscribe to our newsletter</span>
          </h3>
          <p>Stay up to date with our latest news and updates</p>

          <div className="newsletter">
            <input type="email" placeholder="Email" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>

      

    </div>
  );
};
export default Footer;