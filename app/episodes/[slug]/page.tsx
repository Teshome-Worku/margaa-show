import Link from 'next/link';
import Site from '../../../components/site';
import EpisodePlayer from '../../../components/episode-player';
import { episodes } from '../../../lib/episodes';

export function generateStaticParams() {
  return episodes.map((e) => ({ slug: e.slug }));
}

export default async function WatchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const episode = episodes.find((x) => x.slug === slug) || episodes[0];
  const upNext = episodes.filter((x) => x.slug !== episode.slug).slice(0, 3);

  return (
    <Site>
      <div className="watch-topbar">
        <div className="container watch-topbar-inner">
          <Link href="/episodes" className="text-link-gold" style={{ color: 'var(--muted)' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
              arrow_back
            </span>
            <span>Episodes</span>
          </Link>
          <span className="mono-sm" style={{ color: 'var(--primary)', textTransform: 'uppercase' }}>
            {episode.category}
          </span>
        </div>
      </div>

      <section className="section-block">
        <div className="container watch-layout reveal">
          <div className="watch-primary">
            <EpisodePlayer episode={episode} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <span className="label-sm">{episode.kind}</span>
              <h1 className="display-lg">{episode.title}</h1>
              <p className="body-lg">{episode.description}</p>

              <div style={{ paddingTop: 4 }}>
                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span className="material-symbols-outlined ms-fill" style={{ fontSize: 18 }} aria-hidden="true">
                    play_circle
                  </span>
                  <span>Watch on YouTube</span>
                </a>
              </div>
            </div>

            <Link href="/about" className="host-credit-card">
              <div className="host-avatar">
                <img src="/images/margaa-angaasuu.png" alt="Margaa Angaasuu" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span className="label-sm">Host</span>
                <span className="title-md">Margaa Angaasuu</span>
              </div>
            </Link>
          </div>

          <aside className="watch-sidebar">
            <h2 className="headline-md">Up Next</h2>
            <div className="up-next-list">
              {upNext.map((item) => (
                <Link key={item.slug} href={`/episodes/${item.slug}`} className="up-next-card">
                  <div className="up-next-thumb">
                    <img src={item.image} alt={item.alt} />
                    <span className="up-next-duration mono-sm">{item.time}</span>
                  </div>
                  <div className="up-next-info">
                    <span className="label-sm" style={{ fontSize: 11 }}>{item.category}</span>
                    <h3 className="title-md">{item.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </Site>
  );
}
