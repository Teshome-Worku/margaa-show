import Site from '../../components/site';
import { episodes } from '../../lib/episodes';
export default function Episodes(){return <Site><section className="page"><small>MARGAA SHOW Â· ARCHIVE</small><h1>Sagantaalee Guutuu</h1><p>Marii fi qophiiwwan Imala Gootaa hunda maqaa keessummaa ykn gosa sagantaatiin barbaadii daaw'adhu.</p><div className="grid">{episodes.map(e=><a className="card" href={'/episodes/'+e.slug} key={e.slug}><div className="thumb">â–¶ <i>{e.time}</i></div><small>{e.kind}</small><h3>{e.title}</h3>Watch Episode â†’</a>)}</div></section></Site>}

