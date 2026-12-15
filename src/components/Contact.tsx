import { FormEvent, useState } from "react";
import {
  MdArrowOutward,
  MdArrowUpward,
  MdCheckCircle,
  MdCopyright,
  MdEmail,
  MdErrorOutline,
  MdSend,
} from "react-icons/md";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { smoother } from "./Navbar";
import "./styles/Contact.css";

const CONTACT_EMAIL = "abubakar.muhammad@toptal.com";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    if (window.innerWidth > 1024 && smoother) {
      e.preventDefault();
      smoother.scrollTo(target, true, "top top");
    }
  };

  const handleBackToTop = () => {
    if (window.innerWidth > 1024 && smoother) {
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim() || "New Portfolio Inquiry",
            message: formData.message.trim(),
            _subject: `Portfolio Contact: ${formData.subject.trim() || formData.name.trim()}`,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMessage(
        "Could not send right now. Please try again or email directly."
      );
    }
  };

  return (
    <footer className="contact-section" id="contact">
      <div className="footer-glow" aria-hidden="true" />
      <div className="footer-top-line" aria-hidden="true" />

      <div className="contact-container section-container">
        {/* Top CTA Header */}
        <div className="footer-hero">
          <div className="footer-hero-left">
            <span className="footer-status-badge">
              <span className="status-dot" />
              Available for Freelance &amp; Collaborations
            </span>
            <h3 className="footer-headline">
              Let&apos;s Build Something{" "}
              <span className="footer-headline-accent">Extraordinary</span>
            </h3>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="footer-cta-btn"
            data-cursor="disable"
          >
            <MdEmail className="footer-cta-icon" />
            <span>{CONTACT_EMAIL}</span>
            <MdArrowOutward className="footer-cta-arrow" />
          </a>
        </div>

        {/* Animated Contact Us Form Section */}
        <div className="contact-form-wrapper">
          <div className="contact-form-card">
            <div className="form-card-orb form-card-orb-1" aria-hidden="true" />
            <div className="form-card-orb form-card-orb-2" aria-hidden="true" />

            <div className="contact-form-intro">
              <span className="form-kicker">Contact Us</span>
              <h4 className="form-title">
                Have a project in mind? <span>Send a message.</span>
              </h4>
              <p className="form-subtitle">
                Fill out the form and your details will be delivered straight to
                my inbox. I usually respond within 24 hours.
              </p>

              <div className="form-highlights">
                <div className="form-highlight-pill">
                  <span className="highlight-dot" />
                  Full Stack Web &amp; Mobile Apps
                </div>
                <div className="form-highlight-pill">
                  <span className="highlight-dot" />
                  UI/UX Design &amp; Prototyping
                </div>
                <div className="form-highlight-pill">
                  <span className="highlight-dot" />
                  Direct Inbox Delivery
                </div>
              </div>
            </div>

            <div className="contact-form-panel">
              {status === "success" ? (
                <div className="form-success-state">
                  <div className="success-icon-ring">
                    <MdCheckCircle />
                  </div>
                  <h5>Message Sent Successfully!</h5>
                  <p>
                    Thank you for reaching out. Your details have been sent to{" "}
                    <span>{CONTACT_EMAIL}</span>. I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    className="form-reset-btn"
                    onClick={() => setStatus("idle")}
                    data-cursor="disable"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  className="animated-contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                >
                  <div className="form-row">
                    <div className="form-field">
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        placeholder=" "
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        data-cursor="disable"
                      />
                      <label htmlFor="contact-name">Your Name</label>
                      <span className="field-focus-line" />
                    </div>

                    <div className="form-field">
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        placeholder=" "
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        data-cursor="disable"
                      />
                      <label htmlFor="contact-email">Your Email</label>
                      <span className="field-focus-line" />
                    </div>
                  </div>

                  <div className="form-field">
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      placeholder=" "
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      data-cursor="disable"
                    />
                    <label htmlFor="contact-subject">
                      Subject / Project Type
                    </label>
                    <span className="field-focus-line" />
                  </div>

                  <div className="form-field form-field-textarea">
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder=" "
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      data-cursor="disable"
                    />
                    <label htmlFor="contact-message">
                      Tell me about your project...
                    </label>
                    <span className="field-focus-line" />
                  </div>

                  {status === "error" && (
                    <div className="form-error-banner" role="alert">
                      <MdErrorOutline />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`form-submit-btn ${
                      status === "submitting" ? "is-loading" : ""
                    }`}
                    disabled={status === "submitting"}
                    data-cursor="disable"
                  >
                    <span className="submit-btn-glow" aria-hidden="true" />
                    {status === "submitting" ? (
                      <>
                        <span className="btn-spinner" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <MdSend className="submit-btn-icon" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="footer-grid">
          {/* Brand & Info */}
          <div className="footer-col footer-brand-col">
            <div className="footer-logo">
              MA<span>.</span>
            </div>
            <p className="footer-bio">
              Full Stack Developer &amp; UI/UX Specialist crafting modern,
              scalable web and mobile experiences with clean architecture and
              sharp visual polish.
            </p>
            <div className="footer-meta-list">
              <div className="footer-meta-item">
                <span className="footer-meta-icon">
                  <MdEmail />
                </span>
                <div>
                  <span className="footer-meta-label">Direct Email</span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="footer-meta-value footer-meta-link"
                    data-cursor="disable"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="footer-col footer-nav-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-nav-list">
              <li>
                <a
                  href="#landingDiv"
                  onClick={(e) => handleScrollTo(e, "#landingDiv")}
                  data-cursor="disable"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleScrollTo(e, "#about")}
                  data-cursor="disable"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  onClick={(e) => handleScrollTo(e, "#work")}
                  data-cursor="disable"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, "#contact")}
                  data-cursor="disable"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="footer-col footer-social-col">
            <h4 className="footer-col-title">Connect</h4>
            <div className="footer-social-cards">
              <a
                href="https://www.instagram.com/aumifdev/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="footer-social-card instagram"
              >
                <span className="social-card-icon">
                  <FaInstagram />
                </span>
                <div className="social-card-text">
                  <span className="social-card-name">Instagram</span>
                  <span className="social-card-handle">@aumifdev</span>
                </div>
                <MdArrowOutward className="social-card-arrow" />
              </a>

              <a
                href="https://www.linkedin.com/in/abubakar-awan00/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="footer-social-card linkedin"
              >
                <span className="social-card-icon">
                  <FaLinkedinIn />
                </span>
                <div className="social-card-text">
                  <span className="social-card-name">LinkedIn</span>
                  <span className="social-card-handle">abubakar-awan00</span>
                </div>
                <MdArrowOutward className="social-card-arrow" />
              </a>

              <a
                href="https://github.com/MuhammadAbubakar9"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="footer-social-card github"
              >
                <span className="social-card-icon">
                  <FaGithub />
                </span>
                <div className="social-card-text">
                  <span className="social-card-name">GitHub</span>
                  <span className="social-card-handle">MuhammadAbubakar9</span>
                </div>
                <MdArrowOutward className="social-card-arrow" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="footer-bottom">
          <div className="footer-credit">
            Designed &amp; Developed by <span>Muhammad Abubakar</span>
          </div>

          <div className="footer-bottom-right">
            <span className="footer-copyright">
              <MdCopyright /> {new Date().getFullYear()} All Rights Reserved
            </span>
            <button
              type="button"
              className="footer-top-btn"
              onClick={handleBackToTop}
              data-cursor="disable"
              aria-label="Back to top"
            >
              <span>Top</span>
              <MdArrowUpward />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
