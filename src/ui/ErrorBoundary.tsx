import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

export class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ADN Win — interface", error, info.componentStack);
  }
  render() {
    if (this.state.failed)
      return (
        <section role="alert" className="card interface-error" data-interface-error>
          <h2>Écran indisponible</h2>
          <p>
            Les données déjà enregistrées sont conservées. Réessaie après avoir
            sauvegardé tes éventuels brouillons ouverts.
          </p>
          <button className="act" type="button" onClick={() => location.reload()}>Recharger</button>
        </section>
      );
    return this.props.children;
  }
}
