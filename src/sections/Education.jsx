
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { profile } from '../data/profile.js';

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="shell education-layout">

        <SectionHeading
          eyebrow="[The foundation]"
          title={
            <>
              In the
              <br />
              <em>making.</em>
            </>
          }
        />

        <a
          className="education-card"
          href="https://ves.ac.in/polytechnic/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit college website"
        >
          <div className="education-icon">
            <GraduationCap size={22} />
          </div>

          <div className="education-main">
            <span className="education-kicker mono">
              CURRENT STUDIES
            </span>

            <h3>
              Diploma in
              <br />
              Computer Engineering
            </h3>

            <p className="education-school">
              {profile.institution || 'Institution name to be added'}
            </p>

            <div className="education-details">
              <span>{profile.board || 'Board details to be added'}</span>
              <span>{profile.educationPeriod || 'Academic period to be added'}</span>
            </div>
          </div>

          <ArrowUpRight className="education-arrow" size={18} />
        </a>

        <div className="education-caption">
          <span className="caption-bar" />
          <p>
            A foundation in computing, with room to keep
            <br />
            asking better questions.
          </p>
        </div>

      </div>
    </section>
  );
}
