import { ArrowDown, ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
export default function Hero() { return <section className="hero shell" id="home">
  <div className="hero-copy"><div className="hero-kicker"><span className="pulse-dot"/> COMPUTER ENGINEERING · DIPLOMA STUDENT</div>
    <h1>Curious by<br/>nature. <span>Careful</span><br/>by design<span className="green-period">.</span></h1>
    <p className="hero-intro">I’m Aayush Phadke, an Explorer learning the world of Software Development and Testing with curiousity.</p>
    <div className="hero-actions"><a className="button button-primary" href="#projects"><span>Explore my work</span><ArrowDownRight size={18}/></a><a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16}/></a></div>
    <div className="hero-footnote"><Sparkles size={15}/><span>Learning through making, refining through testing.</span></div>
  </div>
  <div className="hero-art" aria-label="Abstract illustration of a digital portfolio" role="img">
    <div className="art-grid"/><div className="art-caption mono">A STUDY IN<br/>BUILDING WELL</div>
    <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-slab"><div className="slab-top"><span className="slab-dot"/><span className="slab-dot"/><span className="slab-dot"/><span className="mono">QUALITY</span></div><div className="slab-line line-a"/><div className="slab-line line-b"/><div className="slab-block"><span className="mono">BUILD</span><span className="slab-arrow">↗</span></div><div className="slab-line line-c"/><div className="slab-bottom"><span>IDEA</span><span className="slab-progress"><i/></span><span>DETAIL</span></div></div>
    <div className="art-sticker"><span>MAKE</span><span>IT</span><b>MATTER</b></div><div className="art-index mono"><br/>PORTFOLIO</div>
  </div>
  <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
</section>; }
