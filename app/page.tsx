'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ROICalculator } from '@/components/ROICalculator';
import Link from 'next/link';
import { Settings, Bell, FileText, ChartBar as BarChart3, ArrowRight, CircleCheck as CheckCircle, Shield, Zap, Users, Star, Euro, Clock, TrendingUp } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center"
            initial="hidden"
            animate="visible"
            variants={staggerChildren}
          >
            <motion.div variants={fadeInUp} className="mb-8">
              <Badge variant="secondary" className="mb-4">
                <Zap className="w-4 h-4 mr-2" />
                AVG-compliant • iDEAL & SEPA ready
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Automatiseer je onderhoudscontracten.
                <br />
                <span className="text-blue-600">Zorgeloos terugkerende omzet.</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Voorkom gemiste verlengingen, automatiseer facturatie en krijg realtime inzicht 
                in je onderhoudscontracten. Speciaal ontwikkeld voor installateurs, ICT-bedrijven en beveiligingsbedrijven.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/intake">
                <Button size="lg" className="text-lg px-8 py-6">
                  Start met Pro (€149/mnd)
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  Plan een demo
                </Button>
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Installateurs
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                ICT & MSP
              </div>
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Beveiliging
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Problem → Solution */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Van chaos naar controle
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Herken je deze uitdagingen? Onze oplossing maakt het verschil.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Card className="p-8 text-center h-full border-red-100">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-red-600">Gemiste verlengingen</h3>
                <p className="text-gray-600 mb-6">
                  Contracten lopen stilletjes af zonder verlenging. 
                  U mist gemiddeld 15-25% van uw potentiële omzet.
                </p>
                <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="mt-6">
                  <h4 className="font-semibold text-green-600 mb-2">Automatische herinneringen</h4>
                  <p className="text-gray-600 text-sm">
                    E-mail en WhatsApp alerts 90, 60 en 30 dagen voor afloop. 
                    Verhoog uw verlengingsratio met 25%+.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-8 text-center h-full border-orange-100">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <FileText className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-orange-600">Handmatige facturen</h3>
                <p className="text-gray-600 mb-6">
                  Uren kwijt aan het handmatig opstellen van periodieke facturen. 
                  Fouten en vergissingen komen regelmatig voor.
                </p>
                <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="mt-6">
                  <h4 className="font-semibold text-green-600 mb-2">Periodieke facturatie</h4>
                  <p className="text-gray-600 text-sm">
                    Automatische factuurcreatie en export naar uw boekhouding. 
                    Bespaar 8+ uren per maand.
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-8 text-center h-full border-blue-100">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-blue-600">Versnipperde informatie</h3>
                <p className="text-gray-600 mb-6">
                  Contractgegevens verspreid over Excel, e-mail en notities. 
                  Geen overzicht van MRR en churn.
                </p>
                <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
                <div className="mt-6">
                  <h4 className="font-semibold text-green-600 mb-2">Centrale contracthub</h4>
                  <p className="text-gray-600 text-sm">
                    Alle contracten op één plek met realtime dashboards. 
                    Inzicht in MRR, churn en verlengingen.
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Alles wat u nodig heeft
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Professionele functionaliteiten speciaal ontwikkeld voor uw branche.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FileText,
                title: 'Contracttemplates',
                description: 'Voorgedefinieerde templates voor installateurs, ICT en beveiliging',
                color: 'blue'
              },
              {
                icon: Bell,
                title: 'Automatische herinneringen',
                description: 'E-mail en WhatsApp alerts 30, 60 en 90 dagen voor afloop',
                color: 'green'
              },
              {
                icon: Euro,
                title: 'Periodieke facturatie',
                description: 'Automatische facturen met Stripe/Mollie integratie + CSV export',
                color: 'purple'
              },
              {
                icon: BarChart3,
                title: 'MRR Dashboards',
                description: 'Realtime inzicht in omzet, churn en verlengingsratio',
                color: 'orange'
              },
              {
                icon: Zap,
                title: 'Webhooks & Export',
                description: 'Koppel met Make, Zapier of uw bestaande systemen',
                color: 'red'
              },
              {
                icon: Shield,
                title: 'White-label mogelijkheden',
                description: 'Uw logo en huisstijl in het Pro en Premium pakket',
                color: 'gray'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                  <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 text-${feature.color}-600`} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ROICalculator />
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Succesverhalen van onze klanten
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ontdek hoe ondernemers hun contractbeheer hebben geautomatiseerd.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                name: 'Marco van der Berg',
                company: 'Installatiebedrijf Van der Berg',
                quote: 'Sinds we onderhoudscontracten.com gebruiken zijn onze verlengingen met 28% gestegen. Het scheelt me zeker 6 uren per week.',
                rating: 5
              },
              {
                name: 'Linda Keizer',
                company: 'IT-Support Keizer',
                quote: 'De automatische facturatie heeft ons veel tijd bespaard. Alles wordt perfect geëxporteerd naar onze administratie.',
                rating: 5
              },
              {
                name: 'Jan Smits',
                company: 'Beveiligingstechniek Smits',
                quote: 'Het dashboard geeft eindelijk goed inzicht in onze contracten. We missen geen enkele verlenging meer.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.company}</div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Mini Case Study */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Card className="p-8 bg-gradient-to-r from-blue-50 to-green-50">
              <div className="text-center mb-6">
                <Badge variant="secondary" className="mb-2">Case Study</Badge>
                <h3 className="text-2xl font-bold mb-2">Installatiebedrijf verhoogt verlengingsratio met 18% in 90 dagen</h3>
                <p className="text-gray-600">
                  Een middelgroot installatiebedrijf met 120 onderhoudscontracten implementeerde onze oplossing
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-2">+18%</div>
                  <div className="text-sm text-gray-600">Verlengingsratio</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">8 uur</div>
                  <div className="text-sm text-gray-600">Minder admin per week</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">€2.400</div>
                  <div className="text-sm text-gray-600">Extra omzet per maand</div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="text-center"
          >
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl font-bold mb-4">
                Klaar om te starten?
              </h2>
              <p className="text-gray-300 max-w-2xl mx-auto mb-8">
                Kies het pakket dat bij uw onderneming past. Alle pakketten bevatten een 14-dagen geld-terug-garantie.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-8">
              <Card className="p-6 bg-white text-gray-900">
                <h3 className="text-xl font-semibold mb-2">Starter</h3>
                <div className="text-3xl font-bold mb-2">€79<span className="text-lg text-gray-600">/mnd</span></div>
                <p className="text-gray-600 text-sm mb-4">Perfect voor kleinere bedrijven</p>
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Tot 25 contracten
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    E-mail herinneringen
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-blue-600 text-white border-2 border-blue-400">
                <Badge className="mb-2 bg-yellow-500 text-yellow-900">Aanbevolen</Badge>
                <h3 className="text-xl font-semibold mb-2">Pro</h3>
                <div className="text-3xl font-bold mb-2">€149<span className="text-lg text-blue-200">/mnd</span></div>
                <p className="text-blue-200 text-sm mb-4">Voor groeiende ondernemingen</p>
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Onbeperkt contracten
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    Automatische facturatie
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    MRR Dashboard
                  </li>
                </ul>
              </Card>

              <Card className="p-6 bg-white text-gray-900">
                <h3 className="text-xl font-semibold mb-2">Premium</h3>
                <div className="text-3xl font-bold mb-2">€299<span className="text-lg text-gray-600">/mnd</span></div>
                <p className="text-gray-600 text-sm mb-4">Voor professionele organisaties</p>
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Custom branding
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    API integraties
                  </li>
                </ul>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/prijzen">
                <Button variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-gray-900">
                  Bekijk alle prijzen
                </Button>
              </Link>
              <Link href="/intake">
                <Button size="lg">
                  Start nu met Pro
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}