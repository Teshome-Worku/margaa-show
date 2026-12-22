import Link from 'next/link';
import Site from '../../components/site';
import { episodes } from '../../lib/episodes';

export default function ImalaGootaaPage() {
  const seriesEpisodes = episodes.filter((ep) => ep.category === 'Imala Gootaa');

  return (
    <Site>
      <section className="editorial-header">
        <div className="container reveal" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            <span className="label-sm">SIGNATURE SERIES · MARGAA SHOW</span>
          </div>
          <h1 className="display-xl">Imala Gootaa</h1>
          <h2 className="headline-md" style={{ color: 'var(--primary)' }}>
            Seenaa Cichoominaa, Hogganummaa fi Gumaacha Dhalootaa
          </h2>
          <p className="body-lg">
            “Imala Gootaa” mata duree addaa eenyummaa Margaa Show waliin walqabatu kan seenaa namoota jabina, beekumsaa fi tajaajila hawaasaa keessatti fakkeenya ta’anii dhalootaaf galmeessudha.
          </p>
          <div>
            <Link href="/episodes" className="btn-primary">
              <span>Sagantaa Ilaali</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="navy-band">
        <div className="container navy-grid">
          <div className="navy-copy">
            <span className="label-sm">THE IDENTITY</span>
            <h2 className="headline-lg">Maaliif Imala Gootaa?</h2>
            <p className="body-lg">
              Imalli gootaa injifannoo qofa miti—qormaata keessa darbuu, kaayyoof dhaabbachuu fi seenaa dhugaa dhaloota itti aanuuf dabarsuudha.
            </p>
          </div>

          <div className="navy-media">
            <figure className="studio-figure" style={{ borderColor: 'var(--outline-gold)' }}>
              <div className="studio-figure-media">
                <img src="/images/uraaga.png" alt="Angafti Lafaa Uraaga cultural history episode" />
              </div>
              <figcaption className="studio-figure-caption">
                <span className="mono-sm" style={{ color: 'var(--primary)' }}>SEENAA FI AADAA</span>
                <span className="mono-sm" style={{ color: 'var(--muted)' }}>IMALA GOOTAA</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading-row">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="label-sm">DOCUMENTARY ARCHIVE</span>
              <h2 className="headline-lg">Sagantaalee Imala Gootaa</h2>
            </div>
            <Link href="/episodes" className="text-link-gold">
              <span>All Episodes</span>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="episodes-grid episodes-grid-2">
            {seriesEpisodes.map((ep) => (
              <article key={ep.slug} className="episode-card">
                <Link href={`/episodes/${ep.slug}`} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div className="episode-thumb aspect-4-3">
                    <img src={ep.image} alt={ep.alt} />
                    <span className="duration-badge mono-sm">{ep.time}</span>
                  </div>
                  <div className="episode-body">
                    <span className="label-sm">{ep.kind}</span>
                    <h3 className="title-lg episode-title-link">{ep.title}</h3>
                    <p className="body-md">{ep.description}</p>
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
