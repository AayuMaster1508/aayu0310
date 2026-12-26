import { ArrowUpRight, Image } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { projects } from '../data/projects.js';
function ProjectArt({ type, number }) { return <div className={`project-art art-${type}`} aria-label="Decorative project preview placeholder" role="img"><div className="preview-paper"><div className="preview-top"><span className="preview-brand">{number === '02' ? 'SS' : number === '03' ? 'ET' : number === '04' ? 'HM' : 'AG'}</span><span className="preview-navlines"><i/><i/><i/></span></div>{type === 'onion' ? <><div className="onion-graphic"><div/><div/><div/></div><span className="preview-label mono">QUALITY / INSPECTION</span></> : <><div className="preview-headline">{type === 'building' ? <>Spaces<br/>to <i>grow.</i></> : type === 'education' ? <>Learn.<br/><i>Explore.</i></> : <>Manage<br/><i>better.</i></>}</div><div className="preview-lines"><i/><i/></div><div className="preview-cta"/></>}</div><span className="preview-chip"><Image size={12}/> CONCEPT PREVIEW</span></div>; }

function ProjectCard({ project }) {
  const ongoing = project.status === 'Ongoing';
  const projectUrl = project.linkURL?.trim();

  const cardContent = (
    <>
      <ProjectArt type={project.visual} number={project.number} />

      <div className="project-info">
        <div className="project-meta">
          <span className={`status ${ongoing ? 'status-ongoing' : 'status-complete'}`}>
            <i />
            {project.status}
          </span>
          <span className="project-type">{project.type}</span>
        </div>

        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-footer">
          <div className="project-tags">
            {project.tags.map(tag => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <span className="project-arrow" aria-hidden="true">
            <ArrowUpRight size={17} />
          </span>
        </div>
      </div>
    </>
  );

  if (projectUrl) {
    return (
      <a
        className="project-card"
        href={projectUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title}`}
      >
        {cardContent}
      </a>
    );
  }

  return (
    <article className="project-card">
      {cardContent}
    </article>
  );
}

export default function Projects() { return <section className="section projects-section" id="projects"><div className="shell"><div className="projects-top"><SectionHeading eyebrow="[Selected work]" title={<>Made with<br/><em>curiosity.</em></>}><span>Four projects, each serving/preparing to serve it's purpose.</span></SectionHeading><span className="section-index mono">PROJECTS</span></div><div className="projects-grid">{projects.map(project => <ProjectCard key={project.number} project={project}/>)}</div><div className="projects-note"><span className="note-line"/><p>Good work starts with a question.<br/><span>Then comes the iteration.</span></p><span className="note-mark">↗</span></div></div></section>; }
