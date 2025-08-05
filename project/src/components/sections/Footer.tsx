import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Clock } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 max-w-7xl mx-auto">
          {/* Company Info */}
          <div className="space-y-4 sm:space-y-6 sm:col-span-2 lg:col-span-1">
            <div className="text-2xl sm:text-3xl font-bold">
              ICE PRO <span className="text-teal-400">DETAILING</span>
            </div>
            <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
              Servicii profesionale de auto detailing în București. 
              Redăm strălucirea originală mașinii tale cu pasiune și profesionalism.
            </p>
            <div className="flex space-x-4 sm:space-x-6">
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-teal-400">Navigare</h3>
            <nav className="space-y-2 sm:space-y-3">
              <button 
                onClick={() => scrollToSection('about')}
                className="block text-gray-300 hover:text-white transition-colors text-base sm:text-lg"
              >
                Despre Noi
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="block text-gray-300 hover:text-white transition-colors text-base sm:text-lg"
              >
                Servicii
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="block text-gray-300 hover:text-white transition-colors text-base sm:text-lg"
              >
                Galerie
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="block text-gray-300 hover:text-white transition-colors text-base sm:text-lg"
              >
                Testimoniale
              </button>
              <button 
                onClick={() => scrollToSection('faq')}
                className="block text-gray-300 hover:text-white transition-colors text-base sm:text-lg"
              >
                FAQ
              </button>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-teal-400">Servicii</h3>
            <div className="space-y-2 sm:space-y-3 text-gray-300">
              <div className="text-base sm:text-lg">Exterior Detailing</div>
              <div className="text-base sm:text-lg">Interior Detailing</div>
              <div className="text-base sm:text-lg">Protecție Ceramică</div>
              <div className="text-base sm:text-lg">Paint Correction</div>
              <div className="text-base sm:text-lg">Servicii Mobile</div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-teal-400">Contact</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <Phone size={18} className="text-teal-400 flex-shrink-0" />
                <span className="text-gray-300 text-base sm:text-lg">+40 721 234 567</span>
              </div>
              <div className="flex items-center space-x-3 sm:space-x-4">
                <Mail size={18} className="text-teal-400 flex-shrink-0" />
                <span className="text-gray-300 text-base sm:text-lg break-all">contact@iceprodetailing.ro</span>
              </div>
              <div className="flex items-center space-x-3 sm:space-x-4">
                <MapPin size={18} className="text-teal-400 flex-shrink-0" />
                <span className="text-gray-300 text-base sm:text-lg">București, România</span>
              </div>
              <div className="flex items-start space-x-3 sm:space-x-4">
                <Clock size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <div className="text-gray-300 text-base sm:text-lg">
                  <div>Lun-Vin: 08:00 - 19:00</div>
                  <div>Sâm: 09:00 - 17:00</div>
                  <div>Dum: Închis</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 sm:mt-12 lg:mt-16 pt-6 sm:pt-8 lg:pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm sm:text-base mb-4 md:mb-0 text-center md:text-left">
              © 2024 Ice Pro Detailing. Toate drepturile rezervate.
            </div>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 lg:space-x-8 text-sm sm:text-base text-gray-400 text-center">
              <a href="#" className="hover:text-white transition-colors">
                Politica de Confidențialitate
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Termeni și Condiții
              </a>
              <a href="#" className="hover:text-white transition-colors">
                GDPR
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;