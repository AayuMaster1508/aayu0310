import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
const links = [['about','About'],['skills','Skills'],['projects','Projects'],['education','Education'],['contact','Contact']];
export default function Navbar() {
  const [open, setOpen] = useState(false); const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const close = () => setOpen(false);
  return <header className="site-header"><nav className="nav shell" aria-label="Main navigation">
    <a className="brand" href="#home" onClick={close} aria-label="Aayush, home"><span className="brand-mark">A.</span><span>Aayush<span className="brand-dot">.</span></span></a>
    <button className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <div id="nav-links" className={`nav-links${open ? ' nav-open' : ''}`}>
      <a className={active === 'home' ? 'active' : ''} href="#home" onClick={close}>Home</a>
      {links.map(([id,label]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={close}>{label}</a>)}
    </div>
    <a className="nav-note" href="#contact"><span className="availability-dot" /> Let’s connect</a>
  </nav></header>;
}
