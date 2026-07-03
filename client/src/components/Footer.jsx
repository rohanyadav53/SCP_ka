import { Link } from "react-router-dom";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import Logo from "./Logo.jsx";

const socials = [
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com" },
  { Icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com" },
  { Icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com" },
  { Icon: FaXTwitter, label: "X (Twitter)", href: "https://www.x.com" },
  { Icon: FaYoutube, label: "YouTube", href: "https://www.youtube.com" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo size={64} light />
          <p className="footer__tag">
            Precision in Every Drop. Triple ISO-certified premium printing &amp;
            industrial inks, engineered in India for global supply chains.
          </p>
          <div className="footer__certs">
            <Link to="/quality" className="badge">ISO 9001</Link>
            <Link to="/quality" className="badge">ISO 14001</Link>
            <Link to="/quality" className="badge">ISO 27001</Link>
            <Link to="/quality" className="badge eco">REACH</Link>
          </div>
          <div className="footer__social">
            {socials.map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="footer__social-link"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="footer__h">Products</h4>
          <Link to="/products">Offset Inks</Link>
          <Link to="/products">Flexographic Inks</Link>
          <Link to="/products">Gravure Inks</Link>
          <Link to="/products">Solvent Digital Inks</Link>
          <Link to="/products">Specialty &amp; Industrial</Link>
        </div>

        <div>
          <h4 className="footer__h">Company</h4>
          <Link to="/quality">Quality &amp; R&amp;D</Link>
          <Link to="/company">Our Story</Link>
          <Link to="/company">Roadmap</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin">Admin Login</Link>
        </div>

        <div>
          <h4 className="footer__h">Reach Us</h4>
          <p className="footer__addr">
            F-612, Manda Industrial Area, 2nd Phase,<br />
            Jaipur, Rajasthan – 303712, India
          </p>
          <a href="tel:+919314430566">+91 93144 30566</a>
          <a href="mailto:shyamchemicaljpr@gmail.com">
            shyamchemicaljpr@gmail.com
          </a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Shyam Chemical &amp; Polymers. All rights reserved.</span>
        <span>Shyam Chemical &amp; Polymers — Premium Industrial Ink Manufacturer, India</span>
      </div>
    </footer>
  );
}
