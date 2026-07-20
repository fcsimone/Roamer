import { useCallback, useState } from 'react';
import { Experience } from '../scene/Experience';
import { supportsWebGL } from './webgl';

const controls = [
  { keys: 'W A S D', action: 'Caminhar' },
  { keys: 'Mouse', action: 'Olhar ao redor' },
  { keys: 'Esc', action: 'Liberar o cursor' },
] as const;

export function App() {
  const [entered, setEntered] = useState(false);
  const [locked, setLocked] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [webglAvailable] = useState(supportsWebGL);

  const handleLockChange = useCallback((nextLocked: boolean) => {
    setLocked(nextLocked);
  }, []);

  const restart = () => {
    if (document.pointerLockElement) document.exitPointerLock();
    setLocked(false);
    setEntered(false);
    setResetSignal((value) => value + 1);
  };

  if (!webglAvailable) {
    return (
      <main className="fallback" role="alert">
        <p className="eyebrow">WebGL 2 necessário</p>
        <h1>Seu navegador não conseguiu iniciar a cena 3D.</h1>
        <p>Atualize o Chrome ou Edge e habilite a aceleração gráfica para visitar o Roamer.</p>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <div className="scene" aria-hidden={!entered}>
        <Experience active={entered} resetSignal={resetSignal} onLockChange={handleLockChange} />
      </div>

      <header className="topbar">
        <div className="wordmark" aria-label="Roamer">
          <span className="wordmark-mark" aria-hidden="true">R</span>
          <span>Roamer</span>
        </div>
        {entered && (
          <button className="restart" type="button" onClick={restart}>
            Recomeçar
          </button>
        )}
      </header>

      {!entered && (
        <section className="welcome" aria-labelledby="welcome-title">
          <div className="welcome-card">
            <p className="eyebrow">V0 · Ambiente navegável</p>
            <h1 id="welcome-title" aria-label="Escritório 1996">
              Escritório 1996
            </h1>
            <p className="intro">
              V0 escritório
            </p>
            <dl className="controls-list">
              {controls.map(({ keys, action }) => (
                <div key={keys}>
                  <dt>{keys}</dt>
                  <dd>{action}</dd>
                </div>
              ))}
            </dl>
            <button className="enter" type="button" onClick={() => setEntered(true)}>
              Entrar no escritório <span aria-hidden="true">→</span>
            </button>
            <p className="fine-print">Depois de entrar, clique na cena para capturar o mouse.</p>
          </div>
        </section>
      )}

      {entered && (
        <aside className={`hint ${locked ? 'hint--locked' : ''}`} aria-live="polite">
          <span className="status-dot" aria-hidden="true" />
          {locked ? 'Explorando · Esc libera o cursor' : 'Clique na cena para olhar ao redor'}
        </aside>
      )}

      {entered && locked && <div className="crosshair" aria-hidden="true" />}
    </main>
  );
}
