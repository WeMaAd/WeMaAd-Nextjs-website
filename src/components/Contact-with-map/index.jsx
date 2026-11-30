import React from "react";
import BookCall from "../Book-call";

const contactMethods = [
  {
    icon: "fas fa-envelope",
    label: "EMAIL",
    value: "hello@wemaad.net",
    href: "mailto:hello@wemaad.net",
    external: false,
  },
  {
    icon: "fab fa-whatsapp",
    label: "WHATSAPP",
    value: "+20 114 254 9787",
    href: "https://wa.me/201142549787",
    external: true,
  },
  {
    icon: "fab fa-linkedin",
    label: "LINKEDIN",
    value: "linkedin.com/company/wemaad",
    href: "https://www.linkedin.com/company/wemaad/",
    external: true,
  },
];

const cardStyle = {
  display: "block",
  padding: "40px 32px",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "3px",
  transition: "border-color 0.3s ease",
  height: "100%",
  textDecoration: "none",
  color: "inherit",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactWithMap = () => {
  const [status, setStatus] = React.useState("idle");
  const [errors, setErrors] = React.useState({});

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const company = String(data.get("company") || "").trim();
    const message = String(data.get("message") || "").trim();
    const website = String(data.get("website") || "").trim();
    const nextErrors = {};

    if (!name) nextErrors.name = "Please enter your name.";
    if (!email || !EMAIL_RE.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message) nextErrors.message = "Please enter a message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    if (website) {
      form.reset();
      setStatus("success");
      return;
    }

    const body = new URLSearchParams();
    body.set("form-name", "contact");
    body.set("name", name);
    body.set("email", email);
    body.set("company", company);
    body.set("message", message);
    body.set("website", "");

    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <section className="contact section-padding">
        <div className="container">
          <div className="row mb-80">
            <div className="col-lg-7">
              <BookCall />
              <h3 className="custom-font" style={{ marginTop: "36px" }}>
                Or write to us.
              </h3>
              <p style={{ marginTop: "16px", maxWidth: "520px" }}>
                Send a message below, or use email, WhatsApp, or LinkedIn. We
                reply within one business day.
              </p>
              <form
                className="contact-form"
                name="contact"
                action="/__forms.html"
                method="POST"
                data-netlify="true"
                netlify-honeypot="website"
                noValidate
                onSubmit={onSubmit}
              >
                <input type="hidden" name="form-name" value="contact" />
                <div className="contact-hp" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={errors.name ? "true" : "false"}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="contact-field-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="contact-field-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-company">
                    Company <span className="contact-optional">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="contact-field-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
                <button
                  type="submit"
                  className="contact-submit"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
                {status === "success" ? (
                  <p className="contact-status" role="status">
                    Thanks. We received your message and will reply within one
                    business day.
                  </p>
                ) : null}
                {status === "error" ? (
                  <p className="contact-status contact-status-error" role="alert">
                    Something went wrong. Please try again, or email
                    hello@wemaad.net.
                  </p>
                ) : null}
              </form>
            </div>
          </div>

          <div className="row">
            {contactMethods.map((method) => (
              <div key={method.label} className="col-lg-4 col-md-6 mb-30">
                <a
                  href={method.href}
                  style={cardStyle}
                  {...(method.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <i
                    className={method.icon}
                    style={{
                      fontSize: "28px",
                      color: "#1bd8eb",
                      display: "block",
                      marginBottom: "22px",
                    }}
                  />
                  <h6
                    className="custom-font"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "4px",
                      opacity: 0.45,
                      marginBottom: "12px",
                    }}
                  >
                    {method.label}
                  </h6>
                  <span style={{ fontSize: "15px" }}>{method.value}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="map" id="ieatmaps">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1726.633706773957!2d31.191688358100585!3d30.057868395469413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145841477414d38f%3A0x9968602e746c396!2sMit%20Akaba%2C%20Agouza%2C%20Giza%20Governorate%203752402!5e0!3m2!1sen!2seg!4v1656036647392!5m2!1sen!2seg"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="WeMaAd office map"
        />
      </div>
    </>
  );
};

export default ContactWithMap;
