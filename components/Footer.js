function Footer() {
    const currentYear = new Date().getFullYear();
    
    return (
        <footer className="bg-slate-950 border-t border-slate-800 py-12" data-name="footer" data-file="components/Footer.js">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center mb-4 md:mb-0">
                        <div className="icon-terminal text-2xl text-[var(--primary-color)] mr-2"></div>
                        <span className="font-bold text-xl tracking-wider text-white">DEV<span className="text-[var(--primary-color)]">OPS</span></span>
                    </div>
                    
                    <div className="text-slate-500 text-sm text-center md:text-right">
                        <p>&copy; {currentYear} Todos os direitos reservados.</p>
                        <p className="mt-1">Feito com React, Tailwind & <span className="text-red-500">❤</span></p>
                    </div>
                </div>
            </div>
        </footer>
    );
}