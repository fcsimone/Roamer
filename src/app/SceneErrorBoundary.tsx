import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}
interface State {
  failed: boolean;
}

export class SceneErrorBoundary extends Component<Props, State> {
  public state: State = { failed: false };

  public static getDerivedStateFromError(): State {
    return { failed: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Falha ao iniciar a cena 3D.', error, info.componentStack);
  }

  public render() {
    if (this.state.failed) {
      return (
        <main className="fallback" role="alert">
          <p className="eyebrow">Falha de renderização</p>
          <h1>Não foi possível abrir o escritório.</h1>
          <p>Atualize o navegador e confirme que a aceleração gráfica está habilitada.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Tentar novamente
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
