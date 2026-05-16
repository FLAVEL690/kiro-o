import { MapPin, Phone, Mail, Instagram, Twitter, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Info Side */}
          <div>
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Nous Trouver</h2>
            <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-8">
              Passez nous voir à <span className="text-orange-500">Damas</span>
            </h3>
            
            <p className="text-slate-500 text-lg mb-10 max-w-lg leading-relaxed">
              Que ce soit pour emporter votre petit-déjeuner sur la route ou pour vous poser devant un bon café et une crêpe. Nous vous attendons.
            </p>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 rounded-3xl bg-slate-50 border border-slate-100">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 text-orange-500 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Adresse</h4>
                  <p className="text-sm text-slate-500 mt-1">Damas, face Afriland Bank<br />Yaoundé, Cameroun</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 rounded-3xl bg-slate-50 border border-slate-100">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 text-orange-500 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Horaires d'ouverture</h4>
                  <p className="text-sm text-slate-500 mt-1">Lundi - Samedi : 07h00 - 22h00<br />Dimanche : 08h00 - 20h00</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 rounded-3xl bg-slate-50 border border-slate-100 flex-wrap">
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 text-emerald-600 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Commande & Info</h4>
                  <a href="tel:+237692022124" className="text-sm text-slate-500 mt-1 hover:text-emerald-600 transition-colors block font-mono">
                    +237 6 92 02 21 24
                  </a>
                  <a href="mailto:contact@kirootchop.com" className="text-sm text-slate-500 mt-1 hover:text-emerald-600 transition-colors block">
                    contact@kirootchop.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mr-2">Suivez-nous :</h4>
              <a href="#" className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-slate-500 hover:text-orange-500 transition-colors shadow-sm">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-slate-500 hover:text-orange-500 transition-colors shadow-sm">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Map / Image Side */}
          <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-100 h-[500px]">
             {/* Using a high quality image of a map or storefront as placeholder for real map */}
            <img 
              src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1200" 
              alt="Localisation Bistrot Kiroo Tchop"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/40 mix-blend-multiply"></div>
            
            {/* Map UI Overlay Simulation */}
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-gray-900 to-transparent">
              <div className="bg-white text-slate-900 rounded-3xl p-6 shadow-xl flex items-center gap-4">
                <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-2xl shrink-0">
                  <MapPin className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Bistrot Kiro'o Tchop</h5>
                  <p className="text-sm text-slate-500">Damas face Afriland Bank, Yaoundé</p>
                </div>
                <button className="ml-auto bg-slate-900 text-white px-5 py-3 rounded-2xl text-sm font-bold hover:bg-orange-600 transition-colors shrink-0">
                  Y aller
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
