import Link from 'next/link';
import Site from '../../components/site';
import { episodes } from '../../lib/episodes';

export default function AboutPage() {
  const featured = episodes.slice(0, 3);

  return (
    <Site>
      <section className="editorial-header">
        <div className="container host-grid reveal">
          <div className="host-copy">
            <div className="eyebrow">
              <span className="eyebrow-rule" aria-hidden="true" />
              <span className="label-sm">HOST &amp; JOURNALIST · MARGAA SHOW</span>
            </div>
            <h1 className="display-lg">Margaa Angaasuu</h1>
            <h2 className="headline-md" style={{ color: 'var(--primary)' }}>
              Gaazexeessaa, Qopheessaa Sagantaa fi Uumaa Qabiyyee Dijitaalaa
            </h2>
            <p className="body-lg">
              Margaa Angaasuu gaazexeessaa fi qopheessaa sagantaa Afaan Oromoo kan seenaa namaa, muuxannoo jireenyaa, aadaa fi dhimmoota hawaasummaa marii bilchaataa fi gaaffii fi deebii gadi fageenya qabuun dhiyeessudha.
            </p>
            <p className="body-md">
              Kaayyoon Margaa Show oduu ariifataa bira darbee, yaada gadi fagoo, seenaa dhugaa fi muuxannoo jireenyaa kabajaan dhiyeessuudha.
            </p>
          </div>

          <div className="host-media">
            <figure className="host-portrait-frame">
              <div className="host-portrait-wrap">
                <img src="/images/margaa-angaasuu.png" alt="Margaa Angaasuu portrait" />
              </div>
              <figcaption className="studio-figure-caption">
                <span className="mono-sm" style={{ color: 'var(--primary)' }}>MARGAA ANGAASUU</span>
                <span className="mono-sm" style={{ color: 'var(--muted)' }}>FINFINNEE</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="navy-band">
        <div className="container navy-grid">
          <div className="navy-copy">
            <span className="label-sm">SIGNATURE SERIES</span>
            <h2 className="headline-lg">Imala Gootaa</h2>
            <p className="body-lg">
              Seenaa namoota cichoomina, hogganummaa fi gumaacha olaanaa taasisan galmeessina.
            </p>
            <div>
              <Link href="/imala-gootaa" className="btn-primary">
                <span>Imala Gootaa</span>
              </Link>
            </div>
          </div>

          <div className="navy-media">
            <figure className="studio-figure" style={{ borderColor: 'var(--outline-gold)' }}>
              <div className="studio-figure-media">
                <img src="/images/studio-set.png" alt="Margaa Show studio set" />
              </div>
              <figcaption className="studio-figure-caption">
                <span className="mono-sm" style={{ color: 'var(--primary)' }}>MARGAA SHOW STUDIO</span>
                <span className="mono-sm" style={{ color: 'var(--muted)' }}>AFAAN OROMOO</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading-row">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="label-sm">FEATURED CONVERSATIONS</span>
              <h2 className="headline-lg">Mariiwwan Filatamoo</h2>
            </div>
            <Link href="/episodes" className="text-link-gold">
              <span>Sagantaalee Hunda Ilaali</span>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="episodes-grid">
            {featured.map((ep) => (
              <article key={ep.slug} className="episode-card">
                <Link href={`/episodes/${ep.slug}`} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div className={`episode-thumb ${ep.aspect === 'video' ? 'aspect-video' : 'aspect-4-3'}`}>
                    <img src={ep.image} alt={ep.alt} />
                    <span className="duration-badge mono-sm">{ep.time}</span>
                  </div>
                  <div className="episode-body">
                    <span className="label-sm">{ep.kind}</span>
                    <h3 className="title-lg episode-title-link">{ep.title}</h3>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Site>
  );
}
