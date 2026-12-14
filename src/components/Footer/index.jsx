/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import appData from "../../data/app.json";
import navigation from "../../data/navigation";

const Footer = () => {
  const [subscribed, setSubscribed] = React.useState(false);
  const [subError, setSubError] = React.useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();
    const website = String(data.get("website") || "").trim();

    if (website) {
      form.reset();
      setSubError(false);
      setSubscribed(true);
      return;
    }

    const body = new URLSearchParams();
    body.set("form-name", "newsletter");
    body.set("email", email);
    body.set("website", "");

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (res.ok) {
        setSubError(false);
        setSubscribed(true);
        form.reset();
      } else {
        setSubError(true);
      }
    } catch {
      setSubError(true);
    }
  };

  return (
    <footer className="footer-half sub-bg section-padding pb-0">
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <div className="cont">
              <div className="logo">
                <Link href="/">
                  <a className="d-flex">
                    <img src={appData.lightLogo} alt="WeMaAd" width={32} height={32} loading="lazy" />
                    <h2>WeMaAd</h2>
                  </a>
                </Link>
              </div>
              <div className="con-info custom-font">
                <ul>
                  <li>
                    <span>Email : </span>
                    <a href={`mailto:${appData.email}`}>{appData.emailDisplay}</a>
                  </li>
                  <li>
                    <span>Phone : </span>
                    <a href={`tel:${appData.phone}`}>{appData.phoneDisplay}</a>
                  </li>
                </ul>
              </div>
              <div className="social-icon">
                <h6 className="custom-font stit simple-btn">Follow Us</h6>
                <div className="social">
                  {/* <a href="" className="icon"><i className="fab fa-facebook-f"></i></a> */}
                  <a href={appData.social.instagram} className="icon">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href={appData.social.twitter} className="icon">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href={appData.social.linkedin} className="icon">
                    <i className="fab fa-linkedin"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3 offset-lg-1">
            <div className="mb-50">
              <h6 className="custom-font stit simple-btn">Quick Links</h6>
              <ul style={{ listStyle: "none", padding: 0, marginTop: "15px" }}>
                {navigation.map(({ href, label }) => (
                  <li key={href} style={{ marginBottom: "8px" }}>
                    <Link href={href}>
                      <a style={{ color: "inherit", opacity: 0.7 }}>{label}</a>
                    </Link>
                  </li>
                ))}
                <li style={{ marginBottom: "8px" }}>
                  <Link href="/embedded-vs-eor-vs-staff-augmentation/">
                    <a style={{ color: "inherit", opacity: 0.7 }}>
                      Embed, EOR, or staff up?
                    </a>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="subscribe mb-50">
              <h6 className="custom-font stit simple-btn">Newsletter</h6>
              <p>
                Subscribe to stay updated on what we&apos;re building and
                thinking about.
              </p>
              {subscribed ? (
                <div className="alert alert-success" role="alert">
                  Thanks! You&apos;re subscribed.
                </div>
              ) : (
                <form
                  className="newsletter-form"
                  name="newsletter"
                  action="/__forms.html"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="website"
                  onSubmit={handleSubscribe}
                >
                  <input type="hidden" name="form-name" value="newsletter" />
                  <div className="contact-hp" aria-hidden="true">
                    <label htmlFor="newsletter-website">Website</label>
                    <input
                      id="newsletter-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                  {subError && (
                    <div className="alert alert-danger" role="alert">
                      Something went wrong. Please try again.
                    </div>
                  )}
                  <div className="form-group custom-font">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      required
                    />
                    <button className="cursor-pointer" type="submit">
                      Subscribe
                    </button>
                  </div>
                </form>
              )}
            </div>
            <div className="linkedin-follow">
              <h6 className="custom-font stit simple-btn">LinkedIn</h6>
              <p>
                Project notes and company updates are on our LinkedIn page.
              </p>
              <a
                className="btn-curve btn-color linkedin-follow-link"
                href={appData.social.linkedin}
                target="_blank"
                rel="noreferrer"
                data-no-cursor=""
              >
                <span>
                  <i className="fab fa-linkedin" aria-hidden="true"></i>
                  Follow WeMaAd
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="copyrights text-center">
          <p>
            © WeMaAd, Egypt · Wemaad LLC, Oregon, USA · Studio in Cairo
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
