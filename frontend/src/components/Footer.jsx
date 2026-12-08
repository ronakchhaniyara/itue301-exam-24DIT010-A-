import SwiftParcelLogo from './SwiftParcelLogo';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <SwiftParcelLogo variant="dark" size="sm" />
          <span className="footer-tagline">Courier Booking &amp; Tracking System</span>
        </div>
        <p className="footer-copy">&copy; 2026 SwiftParcel. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
