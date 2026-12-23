import Link from 'next/link';
import Site from '../components/site';
import { episodes } from '../lib/episodes';

export default function Home() {
  const featured = episodes[0]; // Marii Addaa Istuudiyoo Margaa Show
  const latest = episodes.slice(1, 5); // Dr. Dhaabasaa, Enj. Esaayyaas, Obsee Hawaas, Maatii Haaji Adam

  return (
    <Site>
      {/* A. Full-Bleed Editorial Hero Section (Stitch Homepage Parity) */}
      <section className="hero-banner">
        <div className="hero-banner-media" aria-hidden="true">
          <picture className="hero-banner-picture">
            <source media="(max-width: 980px)" srcSet="/images/hero-margaa.jpg" />
            <img
              src="/images/hero-margaa-full.jpg"
              alt=""
              className="hero-banner-img"
            />
          </picture>
          <div className="hero-banner-scrim" />
        </div>

        <div className="container hero-banner-inner reveal">
          <div className="hero-banner-copy">
            <div className="eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="label-sm">MARGAA SHOW</span>
            </div>

            <h1 className="hero-banner-title">
              Seenaa, Yaada fi<br />Imala Jireenyaa
            </h1>

            <p className="hero-banner-desc">
              Sagantaa marii fi gaaffii fi deebii Afaan Oromootiin seenaa namaa,
              muuxannoo, aadaa, hawaasummaa fi dhimmoota yeroo qulqullinaan dhiyeessu.
            </p>

            <div className="hero-banner-actions">
              <Link href="/episodes" className="btn-primary hero-btn-play">
                <span className="material-symbols-outlined ms-fill" style={{ fontSize: 18 }} aria-hidden="true">
                  play_arrow
                </span>
                <span>Sagantaa Ilaali</span>
              </Link>

              <Link href="/about" className="btn-secondary hero-btn-outline">
                <span>Waa&apos;ee Keenya</span>
              </Link>

              <a
                href="https://www.youtube.com/@margaaangaasuuofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-yt-link"
              >
                <span className="hero-yt-ring" aria-hidden="true">
                  <span className="material-symbols-outlined ms-fill" style={{ fontSize: 18 }}>
                    play_arrow
                  </span>
                </span>
                <span className="hero-yt-label">YOUTUBE • PLAY</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* B. Featured Episode */}
      <section className="section-block section-block-low">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 24 }}>
            <span className="eyebrow-rule" aria-hidden="true" />
            <span className="label-sm">SAGANTAA FILATAMAA · FEATURED EPISODE</span>
          </div>

          <div className="featured-grid">
            <div className="featured-media-col">
              <Link href={`/episodes/${featured.slug}`} className="media-player-card" aria-label={`Watch ${featured.title}`}>
                <img src={featured.image} alt={featured.alt} />
                <div className="media-overlay">
                  <span className="play-medallion" aria-hidden="true">
                    <span className="material-symbols-outlined ms-fill" style={{ fontSize: 30 }}>
                      play_arrow
                    </span>
                  </span>
                </div>
                <span className="duration-badge mono-sm">{featured.time}</span>
              </Link>
            </div>

            <div className="featured-copy-col">
              <span className="label-sm">STUDIO BROADCAST · AFAAN OROMOO</span>
              <h2 className="headline-lg">{featured.title}</h2>
              <p className="body-md">{featured.description}</p>
              <div style={{ paddingTop: 8 }}>
                <Link href={`/episodes/${featured.slug}`} className="btn-primary">
                  <span className="material-symbols-outlined ms-fill" style={{ fontSize: 18 }} aria-hidden="true">
                    play_circle
                  </span>
                  <span>Watch on YouTube</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Latest Episodes */}
      <section className="section-block">
        <div className="container">
          <div className="section-heading-row">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="label-sm">SAGANTAAWWAN HAARAA</span>
              <h2 className="headline-lg">Latest Episodes</h2>
            </div>
            <Link href="/episodes" className="text-link-gold">
              <span>Sagantaalee Hunda Ilaali</span>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="episodes-grid episodes-grid-2">
            {latest.map((ep) => (
              <article key={ep.slug} className="episode-card">
                <Link href={`/episodes/${ep.slug}`} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div className={`episode-thumb ${ep.aspect === 'video' ? 'aspect-video' : 'aspect-4-3'}`}>
                    <img src={ep.image} alt={ep.alt} />
                    <span className="duration-badge mono-sm">{ep.time}</span>
                  </div>
                  <div className="episode-body">
                    <span className="label-sm">{ep.kind}</span>
                    <h3 className="title-lg episode-title-link">{ep.title}</h3>
                    <span className="episode-meta-footer">
                      <span>Watch Episode</span>
                      <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Imala Gootaa Deep Navy Band */}
      <section className="navy-band">
        <div className="container navy-grid">
          <div className="navy-copy">
            <div className="eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="label-sm">SAGANTAA ADDAA · SERIES</span>
            </div>
            <h2 className="display-lg">Imala Gootaa</h2>
            <p className="body-lg">
              Sagantaa seenaa goototaa, hayyootaa fi namoota dhiibbaa gaarii hawaasa keessatti uumanii dhaloota har&apos;aa fi boruuf galmee seenaa ta&apos;u qopheessu.
            </p>
            <div style={{ paddingTop: 8 }}>
              <Link href="/imala-gootaa" className="btn-primary">
                <span>Sagantaawwan Ilaali</span>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>

          <div className="navy-media">
            <Link href="/episodes/dr-dhaabasaa-moosisaa" className="navy-card" style={{ display: 'block' }}>
              <div className="episode-thumb aspect-4-3">
                <img src="/images/dr-dhaabasaa-moosisaa.png" alt="Dr. Dhaabasaa Moosisaa — Imala Gootaa" />
                <span className="duration-badge mono-sm">48:20</span>
              </div>
              <div className="episode-body">
                <span className="label-sm">Imala Gootaa · Sambata Xiqqaa</span>
                <h3 className="title-lg">Dr. Dhaabasaa Moosisaa</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* E. About the Host */}
      <section className="section-block section-block-low">
        <div className="container host-grid">
          <div className="host-media">
            <figure className="host-portrait-frame">
              <div className="host-portrait-wrap">
                <img src="/images/margaa-angaasuu.png" alt="Margaa Angaasuu — Host & Journalist" />
              </div>
              <figcaption className="studio-figure-caption">
                <span className="mono-sm" style={{ color: 'var(--primary)' }}>MARGAA ANGAASUU</span>
                <span className="mono-sm" style={{ color: 'var(--muted)' }}>HOST</span>
              </figcaption>
            </figure>
          </div>

          <div className="host-copy">
            <div className="eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="label-sm">QOPHEESSAA FI DHIYEESSAA</span>
            </div>
            <h2 className="display-lg">Margaa Angaasuu</h2>
            <p className="body-lg">
              Gaazexeessaa, uumaa qabiyyee dijitaalaa fi qopheessaa sagantaa Margaa Show kan seenaa namaa, aadaa fi dhimmoota hawaasummaa marii bilchaataadhaan dhiyeessu.
            </p>
            <div style={{ paddingTop: 8 }}>
              <Link href="/about" className="text-link-gold">
                <span>Waa&apos;ee Margaa Angaasuu Dabalata Dubbisi</span>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* F. Social Channels */}
      <section id="social" className="section-block">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 24 }}>
            <span className="eyebrow-rule" aria-hidden="true" />
            <span className="label-sm">OFFICIAL CHANNELS</span>
          </div>

          <div className="channels-grid">
            <article className="channel-card">
              <div className="channel-card-head">
                <span className="label-sm">YouTube Channel</span>
                <h3 className="headline-md">Margaa Show Official</h3>
              </div>
              <p className="body-md">
                Long-form interviews, documentary conversations, and full Imala Gootaa episodes.
              </p>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-gold"
              >
                <span>Subscribe on YouTube</span>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </article>

            <article className="channel-card">
              <div className="channel-card-head">
                <span className="label-sm">Facebook Page</span>
                <h3 className="headline-md">Margaa Show Community</h3>
              </div>
              <p className="body-md">
                Broadcast schedules, episode announcements, and audience conversations in Afaan Oromoo.
              </p>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-gold"
              >
                <span>Follow on Facebook</span>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </article>
          </div>
        </div>
      </section>
    </Site>
  );
}
