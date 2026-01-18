function Services() {
    const services = [
        {
            title: "Desenvolvimento de APIs",
            desc: "Criação de APIs robustas, seguras e documentadas (FastAPI, Flask, Express) para alimentar suas aplicações.",
            icon: "icon-database-zap"
        },
        {
            title: "Automação de Processos",
            desc: "Scripts inteligentes para automatizar tarefas repetitivas, extração de dados (scraping) e integração de sistemas.",
            icon: "icon-workflow"
        },
        {
            title: "Pipelines DevOps",
            desc: "Implementação de cultura CI/CD, containerização com Docker e orquestração para deploys sem dor de cabeça.",
            icon: "icon-container"
        }
    ];

    return (
        <section id="services" className="section-padding" data-name="services" data-file="components/Services.js">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <div key={index} className="relative p-8 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700 hover:border-sky-500/50 transition-all group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <div className={`${service.icon} text-8xl text-sky-500`}></div>
                        </div>
                        <div className="w-14 h-14 rounded-full bg-sky-500 flex items-center justify-center mb-6 shadow-lg shadow-sky-500/20">
                            <div className={`${service.icon} text-2xl text-white`}></div>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                        <p className="text-slate-400 leading-relaxed">
                            {service.desc}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}