'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        toast.success('Bericht verzonden! We nemen binnen 24 uur contact op.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Send failed');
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
            Contact
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Heeft u vragen over onze software of wilt u advies over het automatiseren van uw onderhoudscontracten? 
            Neem gerust contact met ons op.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-semibold">Stel uw vraag</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Naam *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">E-mailadres *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="subject">Onderwerp</Label>
                <Input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  placeholder="Waar kunnen we u mee helpen?"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="message">Bericht *</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows={5}
                  placeholder="Beschrijf uw vraag of situatie..."
                  className="mt-1"
                />
              </div>
              
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Bezig...' : 'Verstuur bericht'}
              </Button>
            </form>
            
            <p className="text-sm text-gray-600 mt-4">
              * Verplichte velden. We behandelen uw gegevens vertrouwelijk conform ons{' '}
              <a href="/privacy" className="text-blue-600 hover:underline">privacybeleid</a>.
            </p>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-6">Contactgegevens</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">E-mail</h4>
                    <p className="text-gray-600">support@onderhoudscontracten.com</p>
                    <p className="text-sm text-gray-500">Voor support en algemene vragen</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Telefoon</h4>
                    <p className="text-gray-600">+31 20 123 4567</p>
                    <p className="text-sm text-gray-500">Maandag t/m vrijdag, 09:00 - 17:00</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Adres</h4>
                    <p className="text-gray-600">
                      Keizersgracht 123<br />
                      1015 CJ Amsterdam<br />
                      Nederland
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">Kantooruren</h4>
                    <p className="text-gray-600">
                      Maandag - Vrijdag: 09:00 - 17:00<br />
                      Weekend: Gesloten
                    </p>
                    <p className="text-sm text-gray-500">Support reactie binnen 4 uur</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Company Details */}
            <Card className="p-8">
              <h3 className="text-xl font-semibold mb-6">Bedrijfsgegevens</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Bedrijfsnaam:</span>
                  <span className="font-medium">Onderhoudscontracten.com B.V.</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">KvK nummer:</span>
                  <span className="font-medium">12345678</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">BTW nummer:</span>
                  <span className="font-medium">NL123456789B01</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">IBAN:</span>
                  <span className="font-medium">NL12 ABCD 0123 4567 89</span>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" asChild>
                <a href="/demo">Plan demo</a>
              </Button>
              <Button asChild>
                <a href="/intake">Start direct</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}