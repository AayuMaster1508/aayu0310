
import {
  CheckCheck,
  Terminal,
  Lightbulb,
  Zap,
  Presentation,
} from 'lucide-react';

import SectionHeading from '../components/SectionHeading.jsx';
import {
  technicalSkills,
  nonTechnicalSkills,
} from '../data/skills.js';

const technicalIcons = {
  check: CheckCheck,
  terminal: Terminal,
};

const nonTechnicalIcons = {
  creative: Lightbulb,
  fast: Zap,
  presenting: Presentation,
};

function TechnicalSkillCard({ group, index }) {
  const Icon = technicalIcons[group.icon];

  return (
    <article className="skill-card">
      <div className="skill-card-head">
        <span className="skill-icon">
          <Icon size={19} />
        </span>

        <span className="skill-number mono">
          0{index + 1}
        </span>
      </div>

      <h3>{group.title}</h3>

      <p className="skill-note">{group.note}</p>

      <div className="skill-tags">
        {group.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  );
}

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="shell">

        <div className="skills-top">
          <SectionHeading
            eyebrow="[The toolkit]"
            title={
              <>
                Things I’m
                <br />
                <em>working with.</em>
              </>
            }
          >
            Skills grow through practice. This is a snapshot of my
            technical and non-technical capabilities and the strengths I bring to
            collaborative work.
          </SectionHeading>

          <span className="section-index mono">
            SKILLS 
          </span>
        </div>

        {/* Technical Skills */}
        <div className="skills-subsection">
          <div className="skills-subsection-heading">
            <h3>Technical Skills</h3>
          </div>

          <div className="skills-grid technical-skills-grid">
            {technicalSkills.map((group, index) => (
              <TechnicalSkillCard
                group={group}
                index={index}
                key={group.title}
              />
            ))}
          </div>
        </div>

        {/* Non-Technical Skills */}
        <div className="skills-subsection non-technical-section">
          <div className="skills-subsection-heading">
            <h3>Non-Technical Skills</h3>
          </div>

          <div className="non-technical-grid">
            {nonTechnicalSkills.map((skill, index) => {
              const Icon = nonTechnicalIcons[skill.icon];

              return (
                <article
                  className="soft-skill-card"
                  key={skill.title}
                >
                  <span className="soft-skill-icon">
                    <Icon size={17} />
                  </span>

                  <span>{skill.title}</span>

                  <span className="soft-skill-number mono">
                    0{index + 3}
                  </span>
                </article>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
