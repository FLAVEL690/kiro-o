import { motion } from 'motion/react';
import { Coffee, Utensils, ShoppingBag } from 'lucide-react';

export default function Features() {
  const features = [
    {
      title: "Breakfast To Go",
      description: "Pour les citadins pressés. Récupérez votre petit-déjeuner équilibré et votre café chaud sur le chemin du bureau, sans perdre une minute.",
      icon: ShoppingBag,
      image: "https://images.unsplash.com/photo-1550980595-adbc7f92debf?auto=format&fit=crop&q=80&w=800",
      color: "bg-orange-50 text-orange-600"
    },
    {
      title: "L'Art de la Crêpe",
      description: "Salées pour une pause de midi rassasiante, sucrées pour un moment de douceur. Nos crêpes sont préparées à la commande avec des ingrédients frais.",
      icon: Utensils,
      image: "https://images.unsplash.com/photo-1519671615705-3edadc908eee?auto=format&fit=crop&q=80&w=800",
      color: "bg-green-50 text-green-600"
    },
    {
      title: "Coffee Corner",
      description: "Des grains soigneusement sélectionnés, torréfiés à la perfection. De l'espresso intense au cappuccino onctueux, réveillez vos sens.",
      icon: Coffee,
      image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800",
      color: "bg-amber-50 text-amber-600"
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Notre Concept</h2>
          <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
            Bien plus qu'un bistrot, <br />une expérience urbaine.
          </h3>
          <p className="text-lg text-slate-500">
            Situé au cœur de Damas, Bistrot Kiro'o Tchop est pensé pour s'adapter à votre rythme de vie. Sur place pour un moment convivial, ou à emporter pour ne jamais ralentir.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col group"
            >
              <div className="h-48 overflow-hidden relative rounded-2xl mb-6">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="relative flex-1 flex flex-col">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 bg-slate-50 text-orange-500 border border-slate-100`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-xl text-slate-900 mb-2">{feature.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
