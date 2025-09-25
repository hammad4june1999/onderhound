import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Settings, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">Onderhoudscontracten.com</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-md">
              Automatiseer je onderhoudscontracten en voorkom gemiste verlengingen. 
              Zorgeloos terugkerende omzet voor installateurs, ICT-bedrijven en beveiligingsbedrijven.
            </p>
            
            {/* Newsletter */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Blijf op de hoogte</h4>
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Uw e-mailadres" 
                  className="bg-gray-800 border-gray-700"
                />
                <Button>Aanmelden</Button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4">Navigatie</h4>
            <nav className="space-y-2">
              <Link href="/oplossing" className="block text-gray-400 hover:text-white transition-colors">
                Oplossing
              </Link>
              <Link href="/prijzen" className="block text-gray-400 hover:text-white transition-colors">
                Prijzen
              </Link>
              <Link href="/cases" className="block text-gray-400 hover:text-white transition-colors">
                Cases
              </Link>
              <Link href="/resources" className="block text-gray-400 hover:text-white transition-colors">
                Resources
              </Link>
              <Link href="/demo" className="block text-gray-400 hover:text-white transition-colors">
                Demo plannen
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@onderhoudscontracten.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+31 20 123 4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Amsterdam, Nederland</span>
              </div>
            </div>
            
            <div className="mt-6">
              <p className="text-sm text-gray-400">
                KvK: 12345678<br />
                BTW: NL123456789B01
              </p>
            </div>
          </div>
        </div>

        <hr className="border-gray-800 my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2024 Onderhoudscontracten.com. Alle rechten voorbehouden.
          </p>
          <nav className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/voorwaarden" className="text-gray-400 hover:text-white transition-colors">
              Voorwaarden
            </Link>
            <Link href="/verwerkersovereenkomst" className="text-gray-400 hover:text-white transition-colors">
              AVG/DPA
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}