import Site from '../components/site';
import { episodes } from '../lib/episodes';
export default function Home() {
    return <Site>
        <section className="hero">
            <div><small>MARGAA SHOW</small>
                <h1>Seenaa, Yaada fi<br />Imala Jireenyaa</h1>
                <p>Sagantaa marii fi gaaffii fi deebii Afaan Oromootiin seenaa namaa, muuxannoo, aadaa, hawaasummaa fi dhimmoota yeroo qulqullinaan dhiyeessu.</p>
                <a className="btn" href="/episodes">Sagantaa Ilaali</a>ã€€<a href="/about">Waa'ee Keenya</a></div>
            <div className="hero-image">MARGAA SHOW<br />STUDIO BROADCAST</div>
        </section><section className="section"><small>SAGANTAA FILATAMAA Â· FEATURED EPISODE</small><div className="feature"><div className="video">â–¶</div><div><small>STUDIO BROADCAST Â· AFAAN OROMOO</small><h2>Marii Addaa Istuudiyoo Margaa Show</h2><p>Marii bal'aa seenaa jireenyaa, aadaa, muuxannoo fi dhimmoota hawaasaa irratti keessummoota waliin taasifame.</p>
            <a href="/episodes/studio-special">â–¶ Watch on YouTube</a></div></div></section><section className="section"><small>SAGANTAawwan HAARAA</small><h2>Latest Episodes</h2><div className="grid">{episodes.slice(0, 4).map(e => <a className="card" href={'/episodes/' + e.slug} key={e.slug}><div className="thumb">â–¶ <i>{e.time}</i></div><small>{e.kind}</small><h3>{e.title}</h3>Watch Episode â†’</a>)}</div></section><section className="band"><small>SAGANTAA ADDAA Â· SERIES</small><h2>Imala Gootaa</h2>
            <p>Sagantaa seenaa goototaa, hayyootaa fi namoota dhiibbaa gaarii hawaasa keessatti uumanii dhaloota har'aa fi boruuf galmee seenaa ta'u qopheessu.</p>
            <a className="btn" href="/imala-gootaa">Sagantaawwan Ilaali</a>
        </section><section className="section"><small>QOPHEESSAA FI DHIYEESSAA</small>
            <h2>Margaa Angaasuu</h2>
            <p>Gaazexeessaa, uumaa qabiyyee dijitaalaa fi qopheessaa sagantaa Margaa Show.</p>
            <a href="/about">Waa'ee Margaa Angaasuu Dabalata Dubbisi â†’</a>
        </section>
    </Site>
}

