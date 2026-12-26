import { ArrowDownRight, Blocks, ScanSearch } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { profile } from '../data/profile.js';
export default function About() { return <section className="section about-section" id="about"><div className="shell about-layout">
    <SectionHeading eyebrow="[A little context]" title={<>Learning by<br/><em>building.</em></>}/>
  <div className="about-body"><p className="about-lead">{profile.intro}</p><p>{profile.about}</p>
    <div className="about-principles"><article><span className="principle-icon"><Blocks size={18}/></span><div><h3>Build with purpose</h3><p>Start from a real need and shape a clear, useful experience.</p></div></article><article><span className="principle-icon"><ScanSearch size={18}/></span><div><h3>Check the details</h3><p>Think through expected behavior, edge cases, and the user’s path.</p></div></article></div>
    <a className="inline-link" href="#skills">A bit about how I work <ArrowDownRight size={16}/></a>
  </div></div></section>; }
