import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import Link from 'next/link';
import { CircleCheck as CheckCircle, Star } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Prijzen - Onderhoudscontracten.com',
  description: 'Transparante prijzen voor het automatiseren van uw onderhoudscontracten. Starter vanaf €79/maand, Pro €149/maand. 14 dagen geld-terug-garantie.',
};

const plans = [
  {
    name: 'Starter',
    price: 79,
    description: 'Perfect voor kleinere bedrijven die willen beginnen met automatisering',
    features: [
      'Tot 25 actieve contracten',
      'Contracttemplates (installateurs, ICT, beveiliging)',
      'E-mail herinneringen (30, 60, 90 dagen)',
      'Basis contractbeheer',
      'CSV export',
      'ROI calculator toegang',
      'E-mail support'
    ],
    cta: 'Start met Starter',
    popular: false
  },
  {
    name: 'Pro',
    price: 149,
    description: 'Voor groeiende ondernemingen die volledig willen automatiseren',
    features: [
      'Onbeperkt aantal contracten',
      'Alle Starter functies',
      'Automatische periodieke facturatie',
      'Stripe & Mollie integratie (stub)',
      'MRR & Churn dashboards',
      'WhatsApp herinneringen (optioneel)',
      'White-label light (logo & kleuren)',
      'Webhooks & API export',
      'Prioriteit e-mail support'
    ],
    cta: 'Start met Pro',
    popular: true
  },
  {
    name: 'Premium',
    price: 299,
    description: 'Voor professionele organisaties met specifieke behoeften',
    features: [
      'Alle Pro functies',
      'Custom SLA monitoring & alerts',
      'Volledig custom branding',
      'API integraties op maat',
      'Geavanceerde rapportages',
      'Multi-user accounts',
      'Telefoon support',
      'Dedicated account manager',
      'Maandelijkse strategiesessie'
    ],
    cta: 'Start met Premium',
    popular: false
  }
];

export default function PrijzenPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Transparante prijzen,
            <span className="text-blue-600"> geen verrassingen</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Kies het pakket dat perfect past bij uw onderneming. 
            Alle pakketten bevatten een 14-dagen geld-terug-garantie en kunnen maandelijks worden opgezegd.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              14 dagen geld-terug-garantie
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              Maandelijks opzegbaar
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              Gratis onboarding
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              AVG-compliant
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card 
              key={plan.name}
              className={`p-8 relative ${
                plan.popular 
                  ? 'border-blue-500 border-2 shadow-xl scale-105' 
                  : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-600 text-white px-4 py-1">
                    <Star className="w-4 h-4 mr-1" />
                    Meest gekozen
                  </Badge>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">€{plan.price}</span>
                  <span className="text-gray-600">/maand</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/intake" className="block">
                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : ''
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Veelgestelde vragen</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">Kan ik op elk moment opzeggen?</h3>
              <p className="text-gray-600 mb-6">
                Ja, alle abonnementen zijn maandelijks opzegbaar. Er zijn geen langetermijncontracten of verborgen kosten.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Wat gebeurt er na de gratis trial?</h3>
              <p className="text-gray-600 mb-6">
                Na 14 dagen wordt automatisch het gekozen abonnement geactiveerd. U kunt binnen deze periode kosteloos annuleren.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Zijn er extra kosten voor integraties?</h3>
              <p className="text-gray-600 mb-6">
                Nee, alle vermelde functionaliteiten zijn inbegrepen. Alleen externe services (zoals Stripe transactiekosten) kunnen kosten met zich meebrengen.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Kan ik later upgraden naar een hoger pakket?</h3>
              <p className="text-gray-600 mb-6">
                Absoluut! U kunt op elk moment upgraden. De kosten worden naar verhouding berekend vanaf de upgradedatum.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Wordt mijn data veilig opgeslagen?</h3>
              <p className="text-gray-600 mb-6">
                Ja, we zijn volledig AVG-compliant en gebruiken enterprise-grade beveiliging. Uw data wordt versleuteld opgeslagen in Nederland.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Krijg ik hulp bij het instellen?</h3>
              <p className="text-gray-600 mb-6">
                Ja, we bieden gratis onboarding aan. Ons team helpt u bij het importeren van bestaande contracten en het configureren van het systeem.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">Nog vragen over de prijzen?</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Plan een vrijblijvende demo en laat ons uw specifieke situatie doornemen. 
              We helpen u graag bij het kiezen van het juiste pakket.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/demo">
                <Button variant="outline" size="lg">
                  Plan een demo
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  Stel een vraag
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}