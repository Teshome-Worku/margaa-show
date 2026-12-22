'use client';

import { useState } from 'react';
import Site from '../../components/site';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <Site>
      {/* Editorial Header */}
      <section className="editorial-header">
        <div className="container editorial-header-inner reveal">
          <div className="eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span className="label-sm">CONTACT &amp; GUEST INQUIRY · MARGAA SHOW</span>
          </div>
          <h1 className="display-lg">Nu Qunnamaa</h1>
          <p className="body-lg">
            Keessummaa sagantaa ta’uuf, yaada marii dhiyeessuuf, yookiin tumsa miidiyaatiif ergaa keessan garee qophii Margaa Show’f ergaa.
          </p>
        </div>
      </section>

      {/* Inquiry Form & Studio Information */}
      <section className="section-block">
        <div className="container contact-grid">
          <div className="contact-form-panel">
            <form id="inquiry-form" onSubmit={handleSubmit} className="inquiry-form">
              <div className="form-heading">
                <span className="label-sm">INQUIRY FORM</span>
                <h2 className="headline-md">Ergaa fi Yaada Keessummummaa</h2>
              </div>

              <div className="field-group">
                <label htmlFor="inquiry-type" className="field-label">
                  Gosa Ergaa (Inquiry Type)
                </label>
                <select id="inquiry-type" name="inquiryType" className="field-control">
                  <option value="guest">Keessummaa Sagantaa (Guest Nomination)</option>
                  <option value="imala-gootaa">Imala Gootaa — Seenaa Eeruu</option>
                  <option value="press">Miidiyaa fi Gaaffii (Press &amp; Media)</option>
                  <option value="sponsorship">Tumsa fi Beeksisa (Partnership)</option>
                </select>
              </div>

              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="full-name" className="field-label">
                    Maqaa Guutuu
                  </label>
                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Fakkeenyaaf: Caalaa Tolasaa"
                    className="field-control"
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-info" className="field-label">
                    Imeelii ykn Bilbila
                  </label>
                  <input
                    id="contact-info"
                    name="contactInfo"
                    type="text"
                    required
                    placeholder="email@domain.com / +251..."
                    className="field-control"
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="story-summary" className="field-label">
                  Mata Duree ykn Seenaa Gabaabaa
                </label>
                <textarea
                  id="story-summary"
                  name="storySummary"
                  rows={5}
                  required
                  placeholder="Waa’ee keessummaa, seenaa ykn dhimmicha gabaabsaatii nuuf barreessaa..."
                  className="field-control"
                />
              </div>

              <div className="form-submit-row">
                <button type="submit" className="btn-primary">
                  <span>Ergaa Ergi</span>
                  <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
                    send
                  </span>
                </button>
                <span className="mono-sm" style={{ color: 'var(--muted)' }}>
                  FINFINNEE EDITORIAL DESK
                </span>
              </div>

              {submitted && (
                <div id="form-success" className="form-success-banner">
                  <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: 20 }} aria-hidden="true">
                    check_circle
                  </span>
                  <p className="body-md" style={{ color: 'var(--on-surface)' }}>
                    Galatoomaa! Ergaan keessan garee qophii Margaa Show bira gaheera.
                  </p>
                </div>
              )}
            </form>
          </div>

          <aside id="channels" className="contact-aside">
            <figure className="studio-figure">
              <div className="studio-figure-media">
                <img src="/images/studio-set.png" alt="Margaa Show studio set in Finfinnee" />
              </div>
              <figcaption className="studio-figure-caption">
                <span className="mono-sm" style={{ color: 'var(--primary)' }}>MARGAA SHOW STUDIO</span>
                <span className="mono-sm" style={{ color: 'var(--muted)' }}>FINFINNEE</span>
              </figcaption>
            </figure>

            <div className="studio-info-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="label-sm">STUDIO &amp; CHANNELS</span>
                <h2 className="title-lg">Teessoo fi Chaanalaawwan</h2>
              </div>

              <div className="info-list">
                <div className="info-item">
                  <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: 20 }} aria-hidden="true">
                    location_on
                  </span>
                  <div className="info-item-text">
                    <span className="label-sm label-sm-muted">Location</span>
                    <span className="body-md" style={{ color: 'var(--on-surface)' }}>Finfinnee / Addis Ababa</span>
                  </div>
                </div>

                <div className="info-item">
                  <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: 20 }} aria-hidden="true">
                    play_circle
                  </span>
                  <div className="info-item-text">
                    <span className="label-sm label-sm-muted">YouTube</span>
                    <a
                      href="https://www.youtube.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="body-md"
                      style={{ color: 'var(--on-surface)' }}
                    >
                      Margaa Show Official
                    </a>
                  </div>
                </div>

                <div className="info-item">
                  <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: 20 }} aria-hidden="true">
                    public
                  </span>
                  <div className="info-item-text">
                    <span className="label-sm label-sm-muted">Facebook</span>
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="body-md"
                      style={{ color: 'var(--on-surface)' }}
                    >
                      Margaa Show Page
                    </a>
                  </div>
                </div>
              </div>

              <p className="body-md info-note">
                Yaada keessummummaa fi gaaffii hunda gareen qophii Margaa Angaasuu qulqullinaan ilaalee deebii kenna.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </Site>
  );
}
