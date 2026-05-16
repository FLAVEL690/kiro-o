export default function Footer() {
  return (
    <footer className="bg-white text-slate-500 py-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-start mb-12">
          <div>
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white bg-orange-500 shadow-sm">
                K
              </div>
              <span className="font-black text-xl tracking-tighter text-slate-900">
                KIROO TCHOP<span className="text-orange-500">.</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              Votre bistrot de référence à Damas, Yaoundé. Spécialistes du Breakfast to go, des crêpes et du bon café pour rythmer vos journées.
            </p>
          </div>
          
          <div className="md:ml-auto">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Liens Rapides</h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li><a href="#home" className="hover:text-orange-500 transition-colors">Accueil</a></li>
              <li><a href="#features" className="hover:text-orange-500 transition-colors">Le Concept</a></li>
              <li><a href="#menu" className="hover:text-orange-500 transition-colors">La Carte</a></li>
              <li><a href="#gallery" className="hover:text-orange-500 transition-colors">Galerie</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="md:ml-auto">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Contact</h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li>Damas, face Afriland Bank</li>
              <li>Yaoundé, Cameroun</li>
              <li className="mt-2"><a href="tel:+237692022124" className="hover:text-orange-500 transition-colors">+237 6 92 02 21 24</a></li>
              <li><a href="mailto:contact@kirootchop.com" className="hover:text-orange-500 transition-colors">contact@kirootchop.com</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold text-slate-400">
          <p>&copy; {new Date().getFullYear()} Bistrot Kiroot Chop. Modern Urban Dining.</p>
          <div className="flex gap-6 uppercase tracking-widest">
            <a href="#" className="hover:text-orange-500 transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
