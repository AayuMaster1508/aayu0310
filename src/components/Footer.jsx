
import { ArrowUpRight, ArrowUp, FileDown } from 'lucide-react';
import { profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">A.</span>
          <span>Aayush<span className="brand-dot">.</span></span>
        </a>

        <p>Building thoughtfully. Testing carefully.</p>

        <div className="footer-links">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} />
            </a>
          )}

          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} />
            </a>
          )}

          <a
            href="/resume/Aayush_Phadke_Resume.pdf"
            download="Aayush_Phadke_Resume.pdf"
          >
            Resume <FileDown size={14} />
          </a>

          <a href="#contact">
            Contact <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aayush Phadke</span>
          <a href="#home">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
