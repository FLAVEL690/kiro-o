import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=600", // Coffee shop vibe
    "https://images.unsplash.com/photo-1519671615705-3edadc908eee?auto=format&fit=crop&q=80&w=600", // Crepes
    "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=600", // Barista
    "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&q=80&w=600", // Juice/ Breakfast
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600", // Interior Restaurant
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600", // Coffee cup To Go
  ];

  return (
    <section id="gallery" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">#KirooTchop</h2>
          <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            L'ambiance en images
          </h3>
          <p className="text-slate-500">
            Plongez dans l'univers urbain de Kiro'o Tchop et préparez vos papilles. Suivez-nous sur Instagram pour en voir plus.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-3xl aspect-square md:aspect-[4/3] border border-slate-100 shadow-sm"
            >
              <img 
                src={src} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Ambiance Kiroo Tchop"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/40 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 text-white font-medium translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Voir
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
