import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { createPortal } from "react-dom";
import { FaPhone, FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import SectionHeader from "../common/SectionHeader";

const initialFormData = {
  name: "",
  email: "",
  company: "",
  phone: "",
  details: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const notificationRef = useRef(null);

  useEffect(() => {
    if (submissionStatus && notificationRef.current && !notificationRef.current.open) {
      notificationRef.current.showModal();
    }
  }, [submissionStatus]);

  const handleChange = (e) => {
    setFormData((currentData) => ({
      ...currentData,
      [e.target.name]: e.target.value,
    }));
    setSubmissionStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const emailConfig = {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    };
    const missingConfig = Object.entries(emailConfig)
      .filter(([, value]) => !value?.trim())
      .map(([key]) => key);

    if (missingConfig.length > 0) {
      console.error(`Missing EmailJS configuration: ${missingConfig.join(", ")}`);
      setSubmissionStatus({
        type: "error",
        message: "The message service is not configured yet. Please email me directly.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);

    try {
      await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          name: formData.name,
          email: formData.email,
          from_name: formData.name,
          reply_to: formData.email,
          company: formData.company || "Not provided",
          phone: formData.phone || "Not provided",
          message: formData.details,
        },
        { publicKey: emailConfig.publicKey },
      );

      setFormData(initialFormData);
      setSubmissionStatus({
        type: "success",
        message: "Your message has been sent. I'll get back to you soon.",
      });
    } catch (error) {
      console.error("EmailJS send failed:", {
        status: error?.status,
        response: error?.text ?? error?.message ?? String(error),
      });
      setSubmissionStatus({
        type: "error",
        message: "Your message could not be sent. Please try again or email me directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <SectionHeader
        index={6}
        label="Let's Connect"
        title="Let's Work Together"
        sub="I'm actively seeking new opportunities and would love to connect. Whether you're looking to hire, collaborate, or just explore — feel free to reach out and I'll respond within 24 hours."
      />

      <div className="contact-body">
        {/* Left Side */}
        <div className="contact-left">
          <div className="video-wrapper">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/8cJO_3WKDjg"
              title="Quick Intro Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          
          <ul className="contact-list">
            <li>
              <FaPhone className="contact-icon" />
              <a href="tel:+959972282919">+959 972 282 919</a>
            </li>
            <li>
              <FaEnvelope className="contact-icon" />
              <a href="mailto:thuzarmyint795@gmail.com">thuzarmyint795@gmail.com</a>
            </li>
            <li>
              <FaLinkedin className="contact-icon" />
              <a
                href="https://www.linkedin.com/in/thuzar-myint-a2a706258"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <FaGithub className="contact-icon" />
              <a
                href="https://github.com/ThuzarMyint10"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>

          <p className="contact-note">
            I'm actively looking for my next opportunity and available for interviews — 
            remote or on-site, any timezone. Whether it's a quick screening call or a 
            full technical interview, I'm ready. Fill out the form with your preferred 
            time and I'll confirm within 24 hours. Looking forward to showing you what 
            I can bring to your team.
          </p>
        </div>

        {/* Right Side — Card style like image 2 */}
        <div className="contact-card">
          <h3 className="contact-card-title">Send a Message</h3>
          <p className="contact-card-sub">
            I read every message and reply personally.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">What's your name?</label>
                <input
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  disabled={isSubmitting}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Best email to reach you</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  disabled={isSubmitting}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-company">Your company (if any)</label>
                <input
                  id="contact-company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-phone">Phone number (optional)</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-details">Tell me about the role or project</label>
              <textarea
                id="contact-details"
                name="details"
                value={formData.details}
                onChange={handleChange}
                disabled={isSubmitting}
                required
              />
            </div>

            <button type="submit" className="contact-submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message — I'll Reply Within 24hrs →"}
            </button>
          </form>
        </div>
      </div>

      {submissionStatus && createPortal(
        <dialog
          ref={notificationRef}
          className={`contact-modal ${submissionStatus.type}`}
          aria-labelledby="contact-modal-title"
          aria-describedby="contact-modal-message"
          onClose={() => setSubmissionStatus(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <span className="contact-modal-icon" aria-hidden="true">
            {submissionStatus.type === "success" ? "✓" : "!"}
          </span>
          <div className="contact-modal-content">
            <strong id="contact-modal-title">
              {submissionStatus.type === "success" ? "Message sent" : "Message not sent"}
            </strong>
            <p id="contact-modal-message">{submissionStatus.message}</p>
          </div>
          <button
            type="button"
            className="contact-modal-close"
            aria-label="Close notification"
            onClick={() => notificationRef.current?.close()}
          >
            ×
          </button>
        </dialog>,
        document.body,
      )}
    </section>
  );
}
