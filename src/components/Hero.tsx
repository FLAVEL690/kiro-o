import { motion } from 'motion/react';
import { ArrowRight, Coffee, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#FDFCFB]">
      {/* Background Decor */}
      <div className="absolute top-20 right-20 w-[600px] h-[600px] bg-orange-100 px-6 rounded-full blur-3xl opacity-50 -z-10"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
        >
          <span>●</span>
          <span>Ouvert à Damas, Yaoundé</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black leading-[1.1] text-slate-900 mb-6"
        >
          L'énergie Urbaine,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-600">
            Version Crêpe.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Votre nouveau repaire urbain face à Afriland Bank. Découvrez l'alliance parfaite entre un café d'exception et nos crêpes signature.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
        >
          <a
            href="#menu"
            className="w-full sm:w-auto bg-orange-500 text-white px-10 py-4 rounded-2xl text-lg font-bold shadow-lg shadow-orange-200 transition-all hover:-translate-y-1"
          >
            Breakfast Menu
          </a>
          <a
            href="#menu"
            className="w-full sm:w-auto border-2 border-slate-200 px-10 py-4 rounded-2xl text-lg font-bold hover:bg-slate-50 text-slate-800 transition-colors"
          >
            Voir la Carte
          </a>
        </motion.div>

        {/* Quick Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-12 max-w-4xl mx-auto mt-16 pt-10 border-t border-slate-100"
        >
          {[
            { title: "07:00", subtitle: "Ouverture Matin" },
            { title: "+50", subtitle: "Recettes Crêpes" },
            { title: "100%", subtitle: "Ingrédients Frais" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-4xl font-bold text-slate-900">{item.title}</span>
              <span className="text-xs uppercase tracking-widest text-slate-400 font-bold mt-1 max-w-[120px] text-center">{item.subtitle}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
