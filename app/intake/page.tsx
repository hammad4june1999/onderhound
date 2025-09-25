import { IntakeForm } from '@/components/IntakeForm';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Start uw intake - Onderhoudscontracten.com',
  description: 'Start uw onderhoudscontracten automatisering in 6 eenvoudige stappen. Begin vandaag nog met het Pro pakket.',
  robots: { index: false, follow: false }, // Don't index intake form
};

export default function IntakePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Start uw onderhoudscontracten automatisering
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            In 6 eenvoudige stappen naar zorgeloos contractbeheer. 
            Het invullen duurt slechts 3 minuten en u krijgt direct toegang.
          </p>
        </div>
        
        <IntakeForm />
      </div>
      
      <Footer />
    </div>
  );
}