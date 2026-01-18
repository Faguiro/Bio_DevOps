function Hero() {
    return (
        <section id="hero" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex items-center" data-name="hero" data-file="components/Hero.js">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-sm font-medium">
                        <span className="flex h-2 w-2 rounded-full bg-sky-400 mr-2"></span>
                        Disponível para Projetos
                    </div>
                    
                    <div>
                        <h2 className="text-xl md:text-2xl font-medium text-[var(--text-muted)] mb-2">Olá, eu sou <span className="text-white font-bold">Fabiano Guimarães da Rocha</span></h2>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                            Automação Inteligente & <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
                                Infraestrutura Escalável
                            </span>
                        </h1>
                    </div>

                    <p className="text-xl text-[var(--text-muted)] max-w-2xl">
                        Desenvolvedor Sênior especializado em Python, JavaScript e DevOps. 
                        Transformo processos complexos em pipelines automatizados e construo APIs de alta performance.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-2">
                        <button onClick={() => document.getElementById('projects').scrollIntoView({behavior: 'smooth'})} className="btn btn-primary">
                            Ver Projetos
                            <div className="icon-arrow-right ml-2 text-lg"></div>
                        </button>
                        <button onClick={() => window.open('https://www.linkedin.com/in/faguiro', '_blank')} className="btn btn-outline">
                            LinkedIn
                            <div className="icon-linkedin ml-2 text-lg"></div>
                        </button>
                    </div>
                    
                    <div className="pt-8 flex items-center gap-6 text-[var(--text-muted)]">
                        <div className="flex items-center gap-2">
                            <div className="icon-code text-sky-500"></div>
                            <span>Clean Code</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="icon-infinity text-sky-500"></div>
                            <span>CI/CD</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="icon-cloud text-sky-500"></div>
                            <span>Cloud Native</span>
                        </div>
                    </div>
                </div>
                
                <div className="relative hidden lg:block">
                    <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-cyan-400 rounded-2xl blur opacity-30 animate-pulse"></div>
                    <div className="relative bg-slate-900 rounded-2xl border border-slate-800 p-6 overflow-hidden">
                        <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="ml-2 text-xs text-slate-500 font-mono">deploy-pipeline.yml</span>
                        </div>
                        <pre className="font-mono text-sm text-slate-300 overflow-x-auto">
                            <code>
<span className="text-purple-400">name:</span> Production Build
<span className="text-purple-400">on:</span>
  <span className="text-blue-400">push:</span>
    <span className="text-blue-400">branches:</span> [ "main" ]

<span className="text-purple-400">jobs:</span>
  <span className="text-blue-400">deploy:</span>
    <span className="text-blue-400">runs-on:</span> ubuntu-latest
    <span className="text-blue-400">steps:</span>
    - <span className="text-green-400">name:</span> Checkout code
      <span className="text-blue-400">uses:</span> actions/checkout@v3
    
    - <span className="text-green-400">name:</span> Setup Python
      <span className="text-blue-400">uses:</span> actions/setup-python@v4
      <span className="text-blue-400">with:</span>
        <span className="text-blue-400">python-version:</span> '3.10'

    - <span className="text-green-400">name:</span> Run Automation Script
      <span className="text-blue-400">run:</span> |
        python scripts/automate_deploy.py
        echo "Deployment Successful! 🚀"
                            </code>
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
}