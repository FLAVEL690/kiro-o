import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#FDFCFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1 relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-sm border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=1000" 
                alt="Notre histoire - Bistrot Kiro'o Tchop"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-3xl shadow-sm border border-slate-100 hidden md:block">
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
                <span className="block text-4xl font-black text-orange-500 mb-1">100%</span>
                <span className="text-xs uppercase tracking-widest font-black text-slate-400">Passion & Authenticité</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Notre Histoire</h2>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              L'esprit Bistrot,<br/>la touche Kiro'o.
            </h3>
            
            <div className="space-y-6 text-slate-500 text-lg leading-relaxed">
              <p>
                Bistrot Kiro'o Tchop est né d'une envie simple : offrir aux habitants de Yaoundé un espace chaleureux où la culture du bon café rencontre la gourmandise de crêpes généreuses.
              </p>
              <p>
                Situé stratégiquement à Damas, nous avons pensé chaque détail pour s'adapter à votre quotidien urbain. Que vous ayez 5 minutes ou 2 heures devant vous, notre équipe vous accueille avec la même énergie et le même sourire.
              </p>
              <p className="font-bold text-slate-900 border-l-4 border-orange-500 pl-6 py-2 bg-orange-50/50 rounded-r-2xl">
                "Notre philosophie ? Des ingrédients simples, sublimés juste ce qu'il faut, dans une ambiance qui donne envie de revenir tous les jours."
              </p>
            </div>
            
            <div className="mt-10">
                <h4 className="font-black text-xl text-slate-900">L'équipe Kiro'o Tchop</h4>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
