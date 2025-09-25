'use client';

import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CircleCheck as CheckCircle, Clock, Users, ChartBar as BarChart3, Calendar } from 'lucide-react';
import { useEffect } from 'react';

export default function DemoPage() {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/onderhoudscontracten/demo';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Plan een persoonlijke demo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ontdek in 20 minuten hoe u uw onderhoudscontracten kunt automatiseren en 
            uw verlengingsratio kunt verhogen met 25%+.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Demo Info */}
          <div>
            <Card className="p-8 mb-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl font-semibold">Wat behandelen we in de demo?</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Uw huidige situatie</h3>
                    <p className="text-gray-600 text-sm">We bespreken uw uitdagingen en doelen</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Live walkthrough</h3>
                    <p className="text-gray-600 text-sm">Zie het systeem in actie met uw branche-specifieke voorbeelden</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium">ROI berekening</h3>
                    <p className="text-gray-600 text-sm">Persoonlijke berekening van uw potentiële besparing</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Implementatie planning</h3>
                    <p className="text-gray-600 text-sm">Hoe we u kunnen helpen bij de overstap</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium">Vragen & antwoorden</h3>
                    <p className="text-gray-600 text-sm">Al uw technische en commerciële vragen beantwoord</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Testimonial */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <blockquote className="text-gray-700 mb-4">
                "De demo heeft me direct overtuigd. Binnen 30 minuten zag ik precies 
                hoe het systeem onze administratie zou vereenvoudigen."
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-medium">Marco van der Berg</div>
                  <div className="text-sm text-gray-600">Installatiebedrijf Van der Berg</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Calendly Widget */}
          <div>
            <Card className="p-2">
              {typeof window !== 'undefined' && (
                <div
                  className="calendly-inline-widget"
                  data-url={calendlyUrl}
                  style={{ minWidth: '320px', height: '700px' }}
                />
              )}
              {typeof window === 'undefined' && (
                <div className="p-8 text-center">
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-4">Plan uw demo</h3>
                  <p className="text-gray-600 mb-6">
                    Klik op de knop hieronder om direct een afspraak in te plannen.
                  </p>
                  <Button asChild size="lg">
                    <a 
                      href={calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open agenda
                    </a>
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16">
          <Card className="p-8 bg-gradient-to-r from-green-50 to-blue-50">
            <div className="text-center">
              <BarChart3 className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-4">Na de demo krijgt u:</h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-medium mb-2">Persoonlijke ROI berekening</h4>
                  <p className="text-sm text-gray-600">Op basis van uw specifieke situatie</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Implementatie roadmap</h4>
                  <p className="text-sm text-gray-600">Stap-voor-stap plan naar automatisering</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">14 dagen gratis toegang</h4>
                  <p className="text-sm text-gray-600">Direct na de demo kunt u starten</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}