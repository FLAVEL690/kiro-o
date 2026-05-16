/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] font-sans selection:bg-orange-500 selection:text-white text-slate-800 flex flex-col">
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <About />
        <Menu />
        <Gallery />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
