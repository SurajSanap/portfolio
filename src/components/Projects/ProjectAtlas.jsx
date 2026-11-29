import { useState } from 'react';
import ProjectThumbnail from './ProjectThumbnail';
import './ProjectAtlas.css';

// Keep the layout's coordinate space in sync with the chart's CSS aspect ratio.
const chartWidth = 100;
const chartHeight = 78;
const center = { x: 50, y: 39 };

function locateProjects(projects) {
  return projects.map((project, position) => {
    const angle = (position / projects.length) * Math.PI * 2 - Math.PI / 2;
    return {
      project,
      x: center.x + Math.cos(angle) * 32,
      y: center.y + Math.sin(angle) * 27,
    };
  });
}

function connectionStyle(from, to) {
  const x = to.x - from.x;
  const y = to.y - from.y;
  return {
    left: `${from.x}%`,
    top: `${from.y / chartHeight * 100}%`,
    width: `${Math.hypot(x, y) / chartWidth * 100}%`,
    rotate: `${Math.atan2(y, x)}rad`,
  };
}

function sharesFocus(first, second) {
  return first.categories?.some((category) => category !== 'web app' && second.categories?.includes(category));
}

function ProjectAtlas({ projects, onOpen }) {
  const [selection, setSelection] = useState({ id: null, pulse: 0 });
  const nodes = locateProjects(projects);
  const selected = nodes.find(({ project }) => project.id === selection.id) ?? nodes[0];
  if (!selected) return <p>No projects match this filter.</p>;

  const { project: activeProject } = selected;
  const relatedNodes = nodes.filter(({ project }) => project.id !== activeProject.id && sharesFocus(activeProject, project));

  return (
    <div className="project-atlas">
      <div className="project-atlas__map">
        <div className="project-atlas__instructions">
          <h3>Project atlas</h3>
          <p>Select a project to trace its connections.</p>
        </div>

        <div
          className="project-atlas__chart"
          role="group"
          aria-label="Projects on the atlas"
          style={{ '--active-x': `${selected.x}%`, '--active-y': `${selected.y / chartHeight * 100}%` }}
        >
          <div className="project-atlas__highlight" aria-hidden="true" />
          <div className="project-atlas__wires" aria-hidden="true">
            {nodes.map((node, index) => (
              <span
                key={node.project.id}
                className="project-atlas__wire"
                style={{
                  ...connectionStyle(center, node),
                  '--wire-delay': `${index * 45}ms`,
                }}
              />
            ))}
            <div className="project-atlas__hub" />
            {relatedNodes.map((node, index) => (
              <span
                key={`${activeProject.id}-${node.project.id}-${selection.pulse}`}
                className="project-atlas__wire project-atlas__wire--active"
                style={{
                  ...connectionStyle(selected, node),
                  '--wire-delay': `${index * 70}ms`,
                }}
              />
            ))}
          </div>

          <div
            key={`${activeProject.id}-${selection.pulse}`}
            className="project-atlas__ripple"
            aria-hidden="true"
          />

          {nodes.map(({ project, x, y }) => (
            <button
              key={project.id}
              className="project-atlas__node"
              type="button"
              aria-controls="project-atlas-preview"
              aria-pressed={project.id === activeProject.id}
              data-related={relatedNodes.some((node) => node.project.id === project.id) || undefined}
              style={{ left: `${x}%`, top: `${y / chartHeight * 100}%` }}
              onClick={() => setSelection(({ pulse }) => ({ id: project.id, pulse: pulse + 1 }))}
            >
              <span className="project-atlas__node-marker" aria-hidden="true" />
              <span>{project.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="project-atlas__preview" id="project-atlas-preview">
        <div key={activeProject.id} className="project-atlas__artwork">
          <ProjectThumbnail project={activeProject} />
        </div>
        <div className="project-atlas__description">
          <div aria-live="polite">
            <p className="project-atlas__category">{activeProject.categories?.join(' / ')}</p>
            <h3>{activeProject.title}</h3>
          </div>
          <p className="project-atlas__summary">{activeProject.description}</p>
        </div>
        <button
          type="button"
          className="project-atlas__open"
          aria-label={`View ${activeProject.title} project details`}
          onClick={() => onOpen(activeProject)}
        >
          View project
        </button>
      </div>
    </div>
  );
}

export default ProjectAtlas;
