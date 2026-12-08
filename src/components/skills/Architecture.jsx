import { useCallback, useEffect, useRef, useState } from 'react';
import { Cloud, Upload, Layers3 } from 'lucide-react';
import { layers, logoFor, modules, supportingSkills } from './architectureData';
import './architecture.css';

function Skill({ name }) {
  const logo = logoFor(name);
  const Icon = name === 'Cloud' ? Cloud : Upload;
  return <span className="arch-skill">
    {logo ? <img src={logo} data-mono={['Three.js', 'Express.js', 'GitHub', 'Framer Motion', 'Socket.IO'].includes(name)} width="14" height="14" alt="" /> : <Icon size={14} aria-hidden="true" />}
    {name}
  </span>;
}

function ModuleList() {
  return <div className="arch-services">
    <h3>Connected modules</h3>
    <ul>{modules.map(m => <li key={m.icon}>{
      ({ signal: 'Real-time communication', cloud: 'Cloud infrastructure', bell: 'Notification system', code: 'C / Java runtime' })[m.icon] || m.name
    }</li>)}</ul>
  </div>;
}

export default function Architecture({ progressRef, transitionRef, active = false, staticView = false, onUnavailable }) {
  const host = useRef(null);
  const selected = useRef(-1);
  const [selection, setSelection] = useState(-1);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const unavailableRef = useRef(onUnavailable);
  useEffect(() => { unavailableRef.current = onUnavailable; }, [onUnavailable]);
  const activate = useCallback(index => {
    selected.current = selected.current === index ? -1 : index;
    setSelection(selected.current);
  }, []);

  useEffect(() => {
    if (staticView || !active || failed) return;
    let dispose;
    let cancelled = false;
    const target = host.current;
    import('./renderArchitecture').then(({ mountArchitecture }) => {
      if (cancelled) return;
      dispose = mountArchitecture(target, progressRef, selected, activate, () => setFailed(true), transitionRef);
      setReady(true);
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => {
      cancelled = true;
      dispose?.();
      setReady(false);
    };
  }, [active, staticView, failed, progressRef, activate, transitionRef]);

  useEffect(() => {
    if (failed) unavailableRef.current?.();
  }, [failed]);

  return <div className={`architecture ${staticView ? 'arch-static' : ''}`}>
    <div className="arch-layout">
      <div className="arch-index">
        <p className="arch-kicker"><i />Skills &amp; technologies</p>
        <h2>Full-stack<br /><em>architecture.</em></h2>
        <ol className="arch-layers">
          {layers.map((layer, i) => {
            const content = <>
              <span className="arch-number">0{i + 1}</span>
              <span className="arch-layer-body"><strong>{layer.name}</strong>
                <span className="arch-skills">{layer.skills.map(name => <Skill key={name} name={name} />)}</span>
              </span>
              {!staticView && ready && <span aria-hidden="true" className="arch-light" />}
            </>;
            return <li key={layer.name} style={{ '--accent': layer.color }}>
              {!staticView && ready
                ? <button type="button" aria-label={`Highlight ${layer.name} layer`} aria-description={layer.skills.join(', ')} aria-pressed={selection === i} onClick={() => activate(i)}>{content}</button>
                : <div>{content}</div>}
            </li>;
          })}
        </ol>
      </div>
      <div className="arch-figure">
        <div className="arch-stage">
          <div className="arch-canvas" ref={host} aria-hidden="true" />
          <div className={ready && !failed ? 'sr-only' : 'arch-module-panel'}><ModuleList /></div>
        </div>
        <div className="arch-tools">
          <h3><Layers3 size={14} aria-hidden="true" /> Supporting tools</h3>
          <div>{supportingSkills.map(name => <Skill key={name} name={name} />)}</div>
        </div>
      </div>
    </div>
  </div>;
}
