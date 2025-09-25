import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import Link from 'next/link';
import { CircleCheck as CheckCircle, Calendar, Download, ChartBar as BarChart3 } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bedankt voor uw aanmelding - Onderhoudscontracten.com',
  description: 'Bedankt voor uw interesse. Binnen 24 uur ontvangt u uw login gegevens.',
  robots: { index: false, follow: false },
};

export default function DankUPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Bedankt voor uw aanmelding!
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Uw aanmelding is succesvol ontvangen. Binnen 24 uur ontvangt u uw login gegevens 
            en kunt u direct starten met het automatiseren van uw onderhoudscontracten.
          </p>
        </div>

        {/* Next Steps */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Wat gebeurt er nu?</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-semibold text-sm">1</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Accountactivatie (binnen 24 uur)</h3>
                <p className="text-gray-600">
                  U ontvangt een e-mail met uw login gegevens en een persoonlijke welkomstlink 
                  om direct te kunnen starten.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-semibold text-sm">2</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">Gratis onboarding sessie</h3>
                <p className="text-gray-600">
                  Ons team plant een korte video-call in om u te helpen bij het instellen 
                  en importeren van uw bestaande contracten.
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-semibold text-sm">3</span>
              </div>
              <div>
                <h3 className="font-semibold mb-1">14 dagen gratis uitproberen</h3>
                <p className="text-gray-600">
                  Gebruik alle Pro-functies 14 dagen gratis. Na deze periode wordt automatisch 
                  het gekozen abonnement geactiveerd.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 text-center">
            <Calendar className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Plan een demo</h3>
            <p className="text-gray-600 text-sm mb-4">
              Wilt u liever eerst het systeem zien werken? Plan een persoonlijke demo.
            </p>
            <Link href="/demo">
              <Button variant="outline" size="sm">Demo plannen</Button>
            </Link>
          </Card>
          
          <Card className="p-6 text-center">
            <Download className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Contracttemplates</h3>
            <p className="text-gray-600 text-sm mb-4">
              Download alvast onze professionele contracttemplates.
            </p>
            <Link href="/resources">
              <Button variant="outline" size="sm">Naar resources</Button>
            </Link>
          </Card>
          
          <Card className="p-6 text-center">
            <BarChart3 className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">ROI berekenen</h3>
            <p className="text-gray-600 text-sm mb-4">
              Bereken uw potentiële besparing met onze ROI calculator.
            </p>
            <Link href="/resources#roi-calculator">
              <Button variant="outline" size="sm">ROI berekenen</Button>
            </Link>
          </Card>
        </div>

        {/* Support Contact */}
        <Card className="p-6 bg-blue-50 border-blue-200">
          <div className="text-center">
            <h3 className="font-semibold mb-2">Heeft u nog vragen?</h3>
            <p className="text-gray-600 mb-4">
              Ons team staat klaar om u te helpen. Neem gerust contact met ons op.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="outline">
                E-mail: support@onderhoudscontracten.com
              </Button>
              <Button variant="outline">
                Telefoon: +31 20 123 4567
              </Button>
            </div>
          </div>
        </Card>
      </div>
      
      <Footer />
    </div>
  );
}