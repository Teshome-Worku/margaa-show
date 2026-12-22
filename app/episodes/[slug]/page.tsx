import Site from '../../../components/site';
import { episodes } from '../../../lib/episodes';
export function generateStaticParams(){return episodes.map(e=>({slug:e.slug}))}
export default async function Watch({params}:{params:Promise<{slug:string}>}){const{slug}=await params;const e=episodes.find(x=>x.slug===slug)||episodes[0];return <Site><section className="page"><a href="/episodes">â† Back to Episodes</a><p>{e.kind.toUpperCase()}</p><div className="player">â–¶</div><small>{e.kind}</small><h1>{e.title}</h1><p>Gaaffii fi deebii addaa {e.title} fi Margaa Angaasuu waliin sagantaa Imala Gootaa irratti seenaa jireenyaa, muuxannoo fi yaada hawaasummaa irratti taasifame.</p><a className="btn" href="https://www.youtube.com/" target="_blank">â–¶ Watch on YouTube</a><h2>Up Next</h2></section></Site>}

