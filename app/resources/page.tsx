'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ROICalculator } from '@/components/ROICalculator';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Download, FileText, Calculator, BookOpen, Video } from 'lucide-react';
import { toast } from 'sonner';

export default function ResourcesPage() {
  const [downloadForm, setDownloadForm] = useState({
    name: '',
    email: '',
    company: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/resources/template', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(downloadForm)
      });

      if (response.ok) {
        toast.success('Download link verzonden naar uw e-mail!');
        setDownloadForm({ name: '', email: '', company: '' });
      } else {
        throw new Error('Download failed');
      }
    } catch (error) {
      toast.error('Er is een fout opgetreden. Probeer het opnieuw.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Resources & Tools
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Gratis templates, tools en kennis om uw onderhoudscontracten te professionaliseren 
            en meer omzet te genereren.
          </p>
        </div>

        {/* Resource Categories */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Template Download */}
          <Card className="p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Contracttemplates</h3>
              <p className="text-gray-600">
                Professionele Word en PDF templates voor installateurs, ICT en beveiligingsbedrijven.
              </p>
            </div>
            
            <form onSubmit={handleDownload} className="space-y-4">
              <div>
                <Label htmlFor="name">Naam *</Label>
                <Input
                  id="name"
                  type="text"
                  value={downloadForm.name}
                  onChange={(e) => setDownloadForm({...downloadForm, name: e.target.value})}
                  required
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="email">E-mailadres *</Label>
                <Input
                  id="email"
                  type="email"
                  value={downloadForm.email}
                  onChange={(e) => setDownloadForm({...downloadForm, email: e.target.value})}
                  required
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="company">Bedrijfsnaam *</Label>
                <Input
                  id="company"
                  type="text"
                  value={downloadForm.company}
                  onChange={(e) => setDownloadForm({...downloadForm, company: e.target.value})}
                  required
                  className="mt-1"
                />
              </div>
              
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                <Download className="w-4 h-4 mr-2" />
                {isSubmitting ? 'Bezig...' : 'Download Templates'}
              </Button>
            </form>
            
            <p className="text-xs text-gray-500 mt-4">
              Na invulling ontvangt u een e-mail met de downloadlink naar 3 professionele contracttemplates.
            </p>
          </Card>

          {/* Knowledge Base */}
          <Card className="p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Kennisbank</h3>
              <p className="text-gray-600">
                Artikelen en gidsen over contractautomatisering en omzetoptimalisatie.
              </p>
            </div>
            
            <div className="space-y-3">
              <a href="#" className="block p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <h4 className="font-medium text-sm">7 tips voor hogere verlengingsratio's</h4>
                <p className="text-xs text-gray-600">Bewezen strategieën uit de praktijk</p>
              </a>
              
              <a href="#" className="block p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <h4 className="font-medium text-sm">Automatisering vs. handmatig werk</h4>
                <p className="text-xs text-gray-600">ROI berekening en voordelen</p>
              </a>
              
              <a href="#" className="block p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                <h4 className="font-medium text-sm">Juridische aspecten onderhoudscontracten</h4>
                <p className="text-xs text-gray-600">Wat u moet weten over AVG en opzegging</p>
              </a>
            </div>
            
            <Button variant="outline" className="w-full mt-4">
              Bekijk alle artikelen
            </Button>
          </Card>

          {/* Video Tutorials */}
          <Card className="p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Video className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Video Tutorials</h3>
              <p className="text-gray-600">
                Praktische video's om meer uit uw onderhoudscontracten te halen.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="p-3 border rounded-lg">
                <h4 className="font-medium text-sm">Perfecte herinneringsflow instellen</h4>
                <p className="text-xs text-gray-600 mb-2">8 minuten • Basis</p>
                <div className="w-full bg-gray-200 rounded-full h-1">
                  <div className="bg-purple-600 h-1 rounded-full w-3/4"></div>
                </div>
              </div>
              
              <div className="p-3 border rounded-lg">
                <h4 className="font-medium text-sm">Facturatie automatiseren</h4>
                <p className="text-xs text-gray-600 mb-2">12 minuten • Gevorderd</p>
                <div className="w-full bg-gray-200 rounded-full h-1">
                  <div className="bg-purple-600 h-1 rounded-full w-1/2"></div>
                </div>
              </div>
              
              <div className="p-3 border rounded-lg">
                <h4 className="font-medium text-sm">Dashboard & rapportages</h4>
                <p className="text-xs text-gray-600 mb-2">6 minuten • Basis</p>
                <div className="w-full bg-gray-200 rounded-full h-1">
                  <div className="bg-purple-600 h-1 rounded-full w-full"></div>
                </div>
              </div>
            </div>
            
            <Button variant="outline" className="w-full mt-4">
              Bekijk alle video's
            </Button>
          </Card>
        </div>

        {/* ROI Calculator */}
        <div id="roi-calculator" className="mb-16">
          <ROICalculator />
        </div>

        {/* Case Studies Preview */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Succesverhalen</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Ontdek hoe andere ondernemers hun contractbeheer hebben geautomatiseerd.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              company: 'Installatiebedrijf Van der Berg',
              industry: 'CV & Sanitair',
              result: '+28% verlengingsratio in 3 maanden',
              quote: 'Het heeft ons letterlijk duizenden euro\'s extra opgeleverd.',
              savings: '€2.400/maand extra omzet'
            },
            {
              company: 'IT-Support Keizer',
              industry: 'Managed Services',
              result: '8 uur per week tijdsbesparing',
              quote: 'Eindelijk overzicht over al onze service contracten.',
              savings: '€2.080/maand bespaarde tijd'
            },
            {
              company: 'Beveiligingstechniek Smits',
              industry: 'Beveiliging',
              result: '95% verlengingsratio bereikt',
              quote: 'Geen enkele verlenging meer gemist sinds implementatie.',
              savings: '€1.800/maand extra omzet'
            }
          ].map((caseStudy, index) => (
            <Card key={index} className="p-6">
              <div className="mb-4">
                <h3 className="font-semibold">{caseStudy.company}</h3>
                <p className="text-sm text-gray-600">{caseStudy.industry}</p>
              </div>
              
              <div className="text-green-600 font-semibold text-lg mb-2">
                {caseStudy.result}
              </div>
              
              <blockquote className="text-gray-600 text-sm mb-4 italic">
                "{caseStudy.quote}"
              </blockquote>
              
              <div className="text-sm font-medium text-blue-600">
                {caseStudy.savings}
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg">
            <a href="/cases">Lees alle succesverhalen</a>
          </Button>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}