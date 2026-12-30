import React from "react";
import { Link } from "react-router-dom";
import { FAQ } from "../../seo/faq.js";
import { BUSINESS } from "../../seo/site.js";
import "./LocalInfo.css";

// Home page: who we are, where the clinic is, and common questions
const LocalInfo = () => (
  <section className="local-section" id="clinic">
    <div className="local-inner">
      <header className="local-header" data-aos="fade-up">
        <h2>Anchan Ayurveda, Padubidri, Udupi</h2>
        <p>
          Anchan Ayurveda is the Ayurvedic clinic of Dr. N. T. Anchan and the
          home of Anchan Ayurvedic Industries, a GMP-certified maker of
          classical Ayurvedic medicines. Dr. Anchan has been practising since
          1980, and our manufacturing unit was established in 1991.
        </p>
      </header>

      <div className="local-grid">
        <div className="local-card" data-aos="fade-up">
          <h3>Anchan Clinic</h3>
          <address>
            Arjuna Complex, Dhanvantari Road, NH 66,
            <br />
            Padubidri, Udupi District,
            <br />
            Karnataka 574111
          </address>
          <p className="local-phone">
            <a href="tel:+919448445440">+91 94484 45440</a>
          </p>
          <div className="local-actions">
            <a className="local-btn" href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
            <a className="local-btn local-btn-line" href="https://wa.me/919448445440" target="_blank" rel="noopener noreferrer">
              WhatsApp us
            </a>
          </div>
          <iframe
            className="local-map"
            title="Map to Anchan Clinic, Padubidri"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.3306022592883!2d74.771067!3d13.141534299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbcb270653272bd%3A0xd37b75f5fc70f389!2sAnchan%20Ayurvedic%20Industries!5e0!3m2!1sen!2sin!4v1788274209507!5m2!1sen!2sin"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <Link className="local-more" to="/dr-anchan">
            More about Dr. N. T. Anchan
          </Link>
        </div>

        <div className="local-faq" data-aos="fade-up" data-aos-delay="100">
          <h3>Common questions</h3>
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
              {f.links && (
                <p className="local-faq-links">
                  {f.links.map((l) => (
                    <a key={l.href} href={l.href}>{l.label}</a>
                  ))}
                </p>
              )}
            </details>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default LocalInfo;
