function Skills() {
    const skills = [
        {
            category: "Backend & Linguagens",
            icon: "icon-server",
            items: ["Python (Expert)", "JavaScript/Node.js", "Go", "SQL (PostgreSQL)", "NoSQL (MongoDB)"]
        },
        {
            category: "DevOps & Cloud",
            icon: "icon-cloud-fog", // cloud-fog works well for cloud infra
            items: ["AWS & Azure", "Docker & Kubernetes", "Terraform", "Jenkins/GitLab CI", "Linux Admin"]
        },
        {
            category: "Automação & APIs",
            icon: "icon-bot",
            items: ["Ansible", "Selenium/Puppeteer", "RESTful APIs", "GraphQL", "Microservices"]
        },
        {
            category: "Ferramentas",
            icon: "icon-wrench",
            items: ["Git & GitHub", "Jira", "Prometheus/Grafana", "ELK Stack", "Redis"]
        }
    ];

    return (
        <section id="skills" className="section-padding bg-slate-900/50" data-name="skills" data-file="components/Skills.js">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Stack Tecnológico</h2>
                <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
                    Ferramentas e tecnologias que utilizo para construir soluções escaláveis e resilientes.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {skills.map((skill, index) => (
                    <div key={index} className="card group hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-12 h-12 rounded-lg bg-sky-500/10 flex items-center justify-center mb-6 group-hover:bg-sky-500/20 transition-colors">
                            <div className={`${skill.icon} text-2xl text-sky-400`}></div>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-4">{skill.category}</h3>
                        <ul className="space-y-3">
                            {skill.items.map((item, idx) => (
                                <li key={idx} className="flex items-center text-slate-400 text-sm">
                                    <div className="icon-check text-emerald-500 text-sm mr-2"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}