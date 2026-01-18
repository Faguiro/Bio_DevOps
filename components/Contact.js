function Contact() {
    const [formData, setFormData] = React.useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would typically handle the form submission
        const text = `Olá Fabiano, meu nome é ${formData.name} (${formData.email}). \n\n${formData.message}`;
        const whatsappUrl = `https://wa.me/5521966797054?text=${encodeURIComponent(text)}`;
        window.open(whatsappUrl, '_blank');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="section-padding relative overflow-hidden" data-name="contact" data-file="components/Contact.js">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-3xl -z-10"></div>

            <div className="max-w-4xl mx-auto bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 md:p-12">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-white mb-4">Vamos Automatizar o Futuro?</h2>
                    <p className="text-[var(--text-muted)]">
                        Estou disponível para novos projetos e consultorias. Entre em contato!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <a href="https://wa.me/5521966797054" target="_blank" rel="noopener noreferrer" className="flex items-start group transition-opacity hover:opacity-80">
                            <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-sky-500/20">
                                <div className="icon-phone text-sky-500"></div>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-white font-medium">WhatsApp / Telefone</h3>
                                <p className="text-slate-400">+55 21 9 6679-7054</p>
                            </div>
                        </a>
                        
                        <a href="https://www.linkedin.com/in/faguiro" target="_blank" rel="noopener noreferrer" className="flex items-start group transition-opacity hover:opacity-80">
                            <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-sky-500/20">
                                <div className="icon-linkedin text-sky-500"></div>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-white font-medium">LinkedIn</h3>
                                <p className="text-slate-400">in/faguiro</p>
                            </div>
                        </a>

                        <a href="https://github.com/Faguiro" target="_blank" rel="noopener noreferrer" className="flex items-start group transition-opacity hover:opacity-80">
                            <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-sky-500/20">
                                <div className="icon-github text-sky-500"></div>
                            </div>
                            <div className="ml-4">
                                <h3 className="text-white font-medium">GitHub</h3>
                                <p className="text-slate-400">@Faguiro</p>
                            </div>
                        </a>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Nome</label>
                            <input 
                                type="text" 
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-white placeholder-slate-500 transition-colors"
                                placeholder="Seu nome"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
                            <input 
                                type="email" 
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-white placeholder-slate-500 transition-colors"
                                placeholder="seu@email.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Mensagem</label>
                            <textarea 
                                rows="4" 
                                required
                                value={formData.message}
                                onChange={(e) => setFormData({...formData, message: e.target.value})}
                                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-white placeholder-slate-500 transition-colors resize-none"
                                placeholder="Como posso ajudar no seu projeto?"
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary w-full">
                            Enviar via WhatsApp
                            <div className="icon-message-circle ml-2 text-sm"></div>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}