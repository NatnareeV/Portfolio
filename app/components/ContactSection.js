export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-title">
        <h2>Contact</h2>
        <div className="section-line" />
      </div>
      <p className="contact-subtitle">
        Let's build something great together! I am currently seeking new opportunities and internships.
        <br />
        Feel free to contact me directly.
      </p>
      <div className="contact-grid">
        <a href="mailto:vkzazabs04@gmail.com" className="contact-item-card">
          <div className="contact-info-text">
            <h4>Email</h4>
            <p>vkzazabs04@gmail.com</p>
          </div>
        </a>

        <a href="tel:0922634966" className="contact-item-card">
          <div className="contact-info-text">
            <h4>Phone</h4>
            <p>092-2634966</p>
          </div>
        </a>
      </div>
    </section>
  );
}
