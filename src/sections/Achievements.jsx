import { Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { profile } from '../data/profile.js';
export default function Achievements() { return <section className="achievements-section"><div className="shell achievements-layout"><SectionHeading eyebrow="[Milestones]" title="Still unfolding."/><div className="achievement-empty"><span className="achievement-icon"><Award size={20}/></span><div><h3>Achievements & certifications</h3><p>{profile.achievements.length ? profile.achievements.join(' · ') : 'This space is ready for verified certifications, workshops, and milestones.'}</p></div><span className="empty-dash">—</span></div></div></section>; }
