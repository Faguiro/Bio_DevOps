// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
          <div className="text-center p-6">
            <h1 className="text-2xl font-bold text-red-500 mb-4">Algo deu errado</h1>
            <p className="text-slate-400 mb-4">Desculpe, ocorreu um erro inesperado.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn btn-primary"
            >
              Recarregar Página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    return (
      <div className="flex flex-col min-h-screen" data-name="app" data-file="app.js">
        <Header />
        <main className="flex-grow">
            <Hero />
            <Skills />
            <Services />
            <Projects />
            <Contact />
        </main>
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);