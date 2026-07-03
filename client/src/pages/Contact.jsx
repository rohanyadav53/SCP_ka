import Reveal from "../components/Reveal.jsx";
import LeadForm from "../components/LeadForm.jsx";

const MAP_Q = encodeURIComponent(
  "F-612, Manda Industrial Area, 2nd Phase, Jaipur, Rajasthan 303712"
);

export default function Contact() {
  return (
    <>
      <section className="pagehead">
        <div className="molecular" />
        <div className="container">
          <Reveal>
            <span className="eyebrow">Contact · Sample Requests · B2B</span>
            <h1 className="h-display">Tell us your spec. We'll engineer the match.</h1>
            <p className="lead mt-2">
              Procurement managers: get a custom sample batch and technical
              datasheet, fast. Average response within one business day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad tint">
        <div className="container split">
          {/* Left: details */}
          <Reveal className="contact-card glass">
            <h3>Manufacturing Plant</h3>
            <p className="contact-addr">
              F-612, Manda Industrial Area, 2nd Phase,<br />
              Jaipur, Rajasthan – 303712, India
            </p>
            <div className="contact-touch">
              <a href="tel:+919314430566" className="touch">
                <span className="touch__ico">📞</span>
                <span><small>Call procurement</small>+91 93144 30566</span>
              </a>
              <a href="mailto:shyamchemicaljpr@gmail.com" className="touch">
                <span className="touch__ico">✉</span>
                <span><small>Email us</small>shyamchemicaljpr@gmail.com</span>
              </a>
            </div>
            <div className="contact-map">
              <iframe
                title="Shyam Chemical & Polymers plant location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${MAP_Q}&output=embed`}
              />
            </div>
            <div className="contact-certs">
              <span className="badge">ISO 9001</span>
              <span className="badge">ISO 14001</span>
              <span className="badge">ISO 27001</span>
              <span className="badge eco">REACH</span>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={120} className="formwrap glass">
            <h3>B2B Sample Builder</h3>
            <p className="formwrap__sub">
              Two quick steps. No spam — just a tailored ink recommendation.
            </p>
            <LeadForm source="contact-page" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
