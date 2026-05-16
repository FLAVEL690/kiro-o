import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';

const MENU_CATEGORIES = ['Tous', 'Breakfast', 'Crêpes Salées', 'Crêpes Sucrées', 'Café & Boissons'];

const MENU_ITEMS = [
  { id: 1, name: 'Kiro\'o Morning Pack', category: 'Breakfast', price: '3 500 FCFA', desc: 'Croissant riche, œuf brouillé, jus d\'orange et grand café noir. Idéal To Go.', img: 'https://images.unsplash.com/photo-1626202450373-c6cd86b62fc7?auto=format&fit=crop&q=80&w=500' },
  { id: 2, name: 'Pancakes Maison', category: 'Breakfast', price: '2 500 FCFA', desc: '3 pancakes dorés, sirop d\'érable, fruits de saison.', img: 'https://images.unsplash.com/photo-1528207776546-32248a4f4dc1?auto=format&fit=crop&q=80&w=500' },
  { id: 3, name: 'La Complète', category: 'Crêpes Salées', price: '3 000 FCFA', desc: 'Jambon, fromage fondant, œuf miroir, petite salade. Un classique indémodable.', img: 'https://images.unsplash.com/photo-1519671615705-3edadc908eee?auto=format&fit=crop&q=80&w=500' },
  { id: 4, name: 'Damas Chicken', category: 'Crêpes Salées', price: '3 500 FCFA', desc: 'Poulet mariné épicé, poivrons sautés, sauce crémeuse à l\'ail.', img: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=500' },
  { id: 5, name: 'Choco-Banane', category: 'Crêpes Sucrées', price: '2 000 FCFA', desc: 'Pâte à tartiner noisette, rondelles de banane, éclats de sésame.', img: 'https://images.unsplash.com/photo-1594950290806-0373df9bd808?auto=format&fit=crop&q=80&w=500' },
  { id: 6, name: 'Caramel Beurre Salé', category: 'Crêpes Sucrées', price: '2 500 FCFA', desc: 'Caramel fait maison, boule de glace vanille, amandes effilées.', img: 'https://images.unsplash.com/photo-1579954115545-a95210bd3a06?auto=format&fit=crop&q=80&w=500' },
  { id: 7, name: 'Cappuccino Signature', category: 'Café & Boissons', price: '1 500 FCFA', desc: 'Un équilibre parfait entre espresso corsé et mousse de lait onctueuse.', img: 'https://images.unsplash.com/photo-1534044563854-8e3d0ee3e8e2?auto=format&fit=crop&q=80&w=500' },
  { id: 8, name: 'Frappuccino Kiro\'o', category: 'Café & Boissons', price: '2 500 FCFA', desc: 'Café glacé mixé, chantilly, coulis de chocolat. La pause rafraichissante.', img: 'https://images.unsplash.com/photo-1461023058943-07cb1cefacd5?auto=format&fit=crop&q=80&w=500' },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState('Tous');

  const filteredItems = activeTab === 'Tous' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">La Carte</h2>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900">
              Découvrez nos spécialités
            </h3>
          </div>
          <p className="text-slate-500 max-w-sm md:text-right">
            Tout est préparé avec amour, pour être dégusté sur place ou en format "To Go".
          </p>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-12 pb-2">
          {MENU_CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-3 rounded-2xl whitespace-nowrap text-xs font-bold uppercase tracking-widest transition-colors ${
                activeTab === category 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group flex flex-col bg-white rounded-3xl p-4 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="h-40 overflow-hidden relative rounded-2xl mb-4 text-center">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm border border-slate-100">
                    {item.category}
                  </div>
                </div>
                <div className="flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-1 gap-4">
                    <h4 className="font-bold text-lg text-slate-900 leading-tight">{item.name}</h4>
                    <span className="font-bold text-orange-600 whitespace-nowrap">{item.price}</span>
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4 flex-1">
                    {item.desc}
                  </p>
                  <button className="w-full py-3 bg-emerald-600 text-white rounded-2xl text-sm font-bold shadow-md hover:bg-emerald-700 transition-colors">
                    Commander To Go
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
