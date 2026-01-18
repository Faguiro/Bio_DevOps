function Projects() {
    const projects = [
        {
            title: "Plataforma de Automação de Infra",
            desc: "Sistema centralizado para provisionamento de recursos AWS usando Terraform e Python Boto3.",
            tags: ["Python", "AWS", "Terraform", "React"],
            icon: "icon-server-cog",
            stats: "Redução de 40% no tempo de deploy"
        },
        {
            title: "API Gateway de Microserviços",
            desc: "Gateway de alta performance para roteamento e autenticação de microserviços em cluster Kubernetes.",
            tags: ["Go", "Kubernetes", "gRPC", "Docker"],
            icon: "icon-network",
            stats: "1M+ requisições/dia"
        },
        {
            title: "Bot de Monitoramento & Alertas",
            desc: "Bot inteligente integrado ao Slack/Discord para monitoramento em tempo real de falhas em servidores.",
            tags: ["Node.js", "WebSockets", "Prometheus", "Slack API"],
            icon: "icon-bot-message-square",
            stats: "Detecção de falhas < 2s"
        }
    ];

    return (
        <section id="projects" className="section-padding bg-slate-800/30" data-name="projects" data-file="components/Projects.js">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Projetos em Destaque</h2>
                    <p className="text-[var(--text-muted)]">Alguns dos desafios técnicos que resolvi recentemente.</p>
                </div>
                <a href="https://github.com/Faguiro" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center text-sky-400 hover:text-sky-300 font-medium mt-4 md:mt-0">
                    Ver GitHub
                    <div className="icon-external-link ml-2"></div>
                </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <div key={index} className="flex flex-col bg-slate-900 border border-slate-700 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-sky-900/10 transition-shadow">
                        <div className="p-6 flex-1">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 bg-slate-800 rounded-lg">
                                    <div className={`${project.icon} text-2xl text-sky-400`}></div>
                                </div>
                                <div className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                                    Concluído
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                {project.desc}
                            </p>
                            
                            <div className="mb-6">
                                <div className="text-xs text-slate-500 uppercase font-semibold tracking-wider mb-2">Impacto</div>
                                <div className="flex items-center text-sky-300 text-sm font-medium">
                                    <div className="icon-trending-up mr-2"></div>
                                    {project.stats}
                                </div>
                            </div>
                        </div>
                        
                        <div className="px-6 py-4 bg-slate-950/50 border-t border-slate-800">
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="text-xs font-medium text-slate-400 bg-slate-800 px-2 py-1 rounded">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-8 text-center md:hidden">
                <a href="https://github.com/Faguiro" target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full flex items-center justify-center">
                    Ver GitHub
                </a>
            </div>
        </section>
    );
}