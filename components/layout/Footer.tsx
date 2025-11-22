import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#005DAB] to-[#00C4FF] flex items-center justify-center">
                <span className="text-white font-bold text-xl">SL</span>
              </div>
              <span className="text-xl font-bold text-white">SmartLab</span>
            </div>
            <p className="text-sm mb-4">
              Solutions intégrales pour laboratoires au Maroc. Étude, conception, aménagement, équipements & consommables.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#00C4FF] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-[#00C4FF] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-[#00C4FF] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#00C4FF] transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/entreprise" className="hover:text-[#00C4FF] transition-colors">
                  Entreprise
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#00C4FF] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projets" className="hover:text-[#00C4FF] transition-colors">
                  Projets
                </Link>
              </li>
              <li>
                <Link href="/catalogue" className="hover:text-[#00C4FF] transition-colors">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#00C4FF] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-[#00C4FF] transition-colors">
                  Aménagement laboratoires
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#00C4FF] transition-colors">
                  Mobilier scientifique
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#00C4FF] transition-colors">
                  Équipements médicaux
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#00C4FF] transition-colors">
                  Consommables
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#00C4FF] transition-colors">
                  Conseil & études
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 text-[#00C4FF] flex-shrink-0" />
                <span>Casablanca, Maroc</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#00C4FF] flex-shrink-0" />
                <a href="tel:+212612345678" className="hover:text-[#00C4FF] transition-colors">
                  +212 6 12 34 56 78
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#00C4FF] flex-shrink-0" />
                <a href="mailto:contact@smartlab.ma" className="hover:text-[#00C4FF] transition-colors">
                  contact@smartlab.ma
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} SmartLab. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

