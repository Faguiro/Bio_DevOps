function Header() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    const navItems = [
        { label: 'Sobre', id: 'hero' },
        { label: 'Habilidades', id: 'skills' },
        { label: 'Serviços', id: 'services' },
        { label: 'Projetos', id: 'projects' },
        { label: 'Contato', id: 'contact' },
    ];

    return (
        <header className="fixed top-0 w-full z-50 bg-[var(--secondary-color)]/90 backdrop-blur-md border-b border-slate-800" data-name="header" data-file="components/Header.js">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
                        <div className="icon-terminal text-2xl text-[var(--primary-color)] mr-2"></div>
                        <span className="font-bold text-xl tracking-wider">DEV<span className="text-[var(--primary-color)]">OPS</span></span>
                    </div>
                    
                    {/* Desktop Menu */}
                    <nav className="hidden md:flex space-x-8">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="text-[var(--text-muted)] hover:text-[var(--primary-color)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                {item.label}
                            </button>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-[var(--text-muted)] hover:text-white focus:outline-none"
                        >
                            <div className={isMenuOpen ? "icon-x text-2xl" : "icon-menu text-2xl"}></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-[var(--secondary-color)] border-b border-slate-800">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className="text-[var(--text-muted)] hover:text-[var(--primary-color)] block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}