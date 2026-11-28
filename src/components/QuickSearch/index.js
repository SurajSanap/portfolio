import { useRef, useState } from 'react';
import { Dialog, useMediaQuery } from '@mui/material';
import { FiCornerDownLeft, FiGrid, FiHash, FiSearch, FiX } from 'react-icons/fi';
import { projects } from '../../data/constants';
import { sections } from '../navigation';
import './QuickSearch.css';

const entries = [
  ...sections.map(({ id, label }) => ({ id, label, kind: 'Section', keywords: '' })),
  ...projects.map((project) => ({
    id: project.id,
    label: project.title,
    kind: 'Project',
    keywords: [...project.categories, ...project.tags].join(' '),
    project,
  })),
];

function QuickSearch({ open, onClose, onProject, motionEnabled = true }) {
  const [query, setQuery] = useState('');
  const input = useRef(null);
  const resultsList = useRef(null);
  const selection = useRef(null);
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = entries.filter(({ label, kind, keywords }) => {
    const searchable = `${label} ${kind} ${keywords}`.toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  const select = (entry) => {
    if (!entry) return;
    selection.current = entry;
    onClose();
  };

  const completeSelection = () => {
    const entry = selection.current;
    selection.current = null;
    setQuery('');
    if (!entry) return;
    if (entry.project) {
      onProject(entry.project);
      return;
    }

    const destination = document.getElementById(entry.id);
    if (!destination) return;
    const hash = `#${entry.id}`;
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    destination.tabIndex = -1;
    destination.focus({ preventScroll: true });
    destination.scrollIntoView();
  };

  const handleResultKeys = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const items = Array.from(resultsList.current.querySelectorAll('button'));
    if (!items.length) return;
    event.preventDefault();

    const index = items.indexOf(document.activeElement);
    if (event.key === 'ArrowDown') {
      (items[index + 1] ?? input.current).focus();
    } else {
      (index < 0 ? items[items.length - 1] : (items[index - 1] ?? input.current)).focus();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="quick-search-title"
      PaperProps={{ className: 'quick-search' }}
      TransitionProps={{ onExited: completeSelection }}
      transitionDuration={motionEnabled && !reduceMotion ? { enter: 180, exit: 120 } : 0}
      onKeyDown={handleResultKeys}
    >
      <div className="quick-search__header">
        <h2 id="quick-search-title">Quick search</h2>
        <button type="button" className="quick-search__close" aria-label="Close search" onClick={onClose}>
          <FiX aria-hidden="true" />
        </button>
      </div>
      <form
        role="search"
        className="quick-search__input"
        onSubmit={(event) => {
          event.preventDefault();
          select(results[0]);
        }}
      >
        <FiSearch aria-hidden="true" />
        <input
          autoFocus
          ref={input}
          type="search"
          aria-label="Search projects or sections"
          placeholder="Search projects or sections"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </form>
      <ul className="quick-search__results" ref={resultsList} aria-label="Search results">
        {results.map((entry) => (
          <li key={entry.id}>
            <button type="button" onClick={() => select(entry)}>
              {entry.project ? <FiGrid aria-hidden="true" /> : <FiHash aria-hidden="true" />}
              <span>{entry.label}</span>
              <span className="quick-search__kind">{entry.kind}</span>
            </button>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="quick-search__empty" role="status">No matching projects or sections.</p>}
      <div className="quick-search__hint">
        <FiCornerDownLeft aria-hidden="true" /> Enter to open
        <span><kbd>Esc</kbd> to close</span>
      </div>
    </Dialog>
  );
}

export default QuickSearch;
