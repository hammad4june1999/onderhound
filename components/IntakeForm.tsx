'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, ArrowLeft, CircleCheck as CheckCircle, Building, Users, Settings, CreditCard, FileCheck } from 'lucide-react';
import { toast } from 'sonner';

const schema = z.object({
  // Step 1: Company Info
  companyName: z.string().min(2, 'Bedrijfsnaam is verplicht'),
  email: z.string().email('Ongeldig e-mailadres'),
  phone: z.string().min(10, 'Telefoonnummer is verplicht'),
  contactPerson: z.string().min(2, 'Contactpersoon is verplicht'),
  
  // Step 2: Industry
  industry: z.enum(['installateur', 'ict-msp', 'beveiliging', 'anders']),
  industryOther: z.string().optional(),
  
  // Step 3: Contract Info
  contractCount: z.number().min(1, 'Minimaal 1 contract'),
  averageValue: z.number().min(1, 'Minimaal €1'),
  currentChurn: z.number().min(0).max(100),
  
  // Step 4: Current Tools
  accounting: z.string().optional(),
  paymentProvider: z.string().optional(),
  currentTools: z.array(z.string()).optional(),
  
  // Step 5: Package
  package: z.enum(['starter', 'pro', 'premium']),
  
  // Step 6: Agreement
  termsAccepted: z.boolean().refine((val) => val === true, 'Akkoord met voorwaarden is verplicht'),
  privacyAccepted: z.boolean().refine((val) => val === true, 'Akkoord met privacy is verplicht'),
  marketingConsent: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

const steps = [
  { id: 1, title: 'Bedrijfsgegevens', icon: Building },
  { id: 2, title: 'Branche', icon: Users },
  { id: 3, title: 'Contracten', icon: Settings },
  { id: 4, title: 'Huidige tools', icon: CreditCard },
  { id: 5, title: 'Pakket', icon: CheckCircle },
  { id: 6, title: 'Bevestiging', icon: FileCheck },
];

export function IntakeForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      package: 'pro',
      currentChurn: 15,
      termsAccepted: false,
      privacyAccepted: false,
      marketingConsent: false,
    },
  });

  const watchedValues = watch();
  const progress = (currentStep / steps.length) * 100;

  const nextStep = async () => {
    let fieldsToValidate: (keyof FormData)[] = [];
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ['companyName', 'email', 'phone', 'contactPerson'];
        break;
      case 2:
        fieldsToValidate = ['industry'];
        if (watchedValues.industry === 'anders') {
          fieldsToValidate.push('industryOther');
        }
        break;
      case 3:
        fieldsToValidate = ['contractCount', 'averageValue', 'currentChurn'];
        break;
      case 5:
        fieldsToValidate = ['package'];
        break;
      case 6:
        fieldsToValidate = ['termsAccepted', 'privacyAccepted'];
        break;
    }

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success('Intake succesvol verzonden!');
        window.location.href = '/dank-u';
      } else {
        throw new Error('Er is een fout opgetreden');
      }
    } catch (error) {
      toast.error('Er is een fout opgetreden. Probeer het opnieuw.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const packages = [
    { id: 'starter', name: 'Starter', price: 79, features: ['Tot 25 contracten', 'E-mail herinneringen', 'CSV export'] },
    { id: 'pro', name: 'Pro', price: 149, features: ['Onbeperkt contracten', 'Automatische facturatie', 'MRR dashboard'], recommended: true },
    { id: 'premium', name: 'Premium', price: 299, features: ['Custom branding', 'API integraties', 'Prioriteit support'] },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          {steps.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = step.id === currentStep;
            const isCompleted = step.id < currentStep;
            
            return (
              <div key={step.id} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    isCompleted
                      ? 'bg-green-600 text-white'
                      : isActive
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <StepIcon className="w-5 h-5" />
                  )}
                </div>
                <span className={`text-sm font-medium ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step 1: Company Info */}
        {currentStep === 1 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Bedrijfsgegevens</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="companyName">Bedrijfsnaam *</Label>
                <Input
                  id="companyName"
                  {...register('companyName')}
                  placeholder="Uw bedrijfsnaam"
                  className="mt-1"
                />
                {errors.companyName && (
                  <p className="text-red-600 text-sm mt-1">{errors.companyName.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="contactPerson">Contactpersoon *</Label>
                <Input
                  id="contactPerson"
                  {...register('contactPerson')}
                  placeholder="Uw naam"
                  className="mt-1"
                />
                {errors.contactPerson && (
                  <p className="text-red-600 text-sm mt-1">{errors.contactPerson.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="email">E-mailadres *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="naam@bedrijf.nl"
                  className="mt-1"
                />
                {errors.email && (
                  <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="phone">Telefoonnummer *</Label>
                <Input
                  id="phone"
                  {...register('phone')}
                  placeholder="06-12345678"
                  className="mt-1"
                />
                {errors.phone && (
                  <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>
            </div>
          </Card>
        )}

        {/* Step 2: Industry */}
        {currentStep === 2 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">In welke branche bent u actief?</h2>
            <RadioGroup
              value={watchedValues.industry}
              onValueChange={(value) => setValue('industry', value as any)}
              className="space-y-4"
            >
              <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="installateur" id="installateur" />
                <Label htmlFor="installateur" className="flex-1 cursor-pointer">
                  <div className="font-medium">Installateur</div>
                  <div className="text-sm text-gray-600">CV, sanitair, elektra, etc.</div>
                </Label>
              </div>
              
              <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="ict-msp" id="ict-msp" />
                <Label htmlFor="ict-msp" className="flex-1 cursor-pointer">
                  <div className="font-medium">ICT / MSP</div>
                  <div className="text-sm text-gray-600">IT-support, managed services, systeembeheer</div>
                </Label>
              </div>
              
              <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="beveiliging" id="beveiliging" />
                <Label htmlFor="beveiliging" className="flex-1 cursor-pointer">
                  <div className="font-medium">Beveiliging</div>
                  <div className="text-sm text-gray-600">Alarmsystemen, camerasystemen, toegangscontrole</div>
                </Label>
              </div>
              
              <div className="flex items-center space-x-2 p-4 border rounded-lg hover:bg-gray-50">
                <RadioGroupItem value="anders" id="anders" />
                <Label htmlFor="anders" className="flex-1 cursor-pointer">
                  <div className="font-medium">Anders</div>
                  <div className="text-sm text-gray-600">Andere branche</div>
                </Label>
              </div>
            </RadioGroup>
            
            {watchedValues.industry === 'anders' && (
              <div className="mt-4">
                <Label htmlFor="industryOther">Welke branche?</Label>
                <Input
                  id="industryOther"
                  {...register('industryOther')}
                  placeholder="Beschrijf uw branche"
                  className="mt-1"
                />
              </div>
            )}
          </Card>
        )}

        {/* Step 3: Contract Info */}
        {currentStep === 3 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Uw huidige contractsituatie</h2>
            <div className="space-y-6">
              <div>
                <Label htmlFor="contractCount">Hoeveel actieve onderhoudscontracten heeft u?</Label>
                <Input
                  id="contractCount"
                  type="number"
                  {...register('contractCount', { valueAsNumber: true })}
                  placeholder="50"
                  className="mt-1"
                />
                {errors.contractCount && (
                  <p className="text-red-600 text-sm mt-1">{errors.contractCount.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="averageValue">Gemiddelde waarde per contract per maand (€)</Label>
                <Input
                  id="averageValue"
                  type="number"
                  {...register('averageValue', { valueAsNumber: true })}
                  placeholder="150"
                  className="mt-1"
                />
                {errors.averageValue && (
                  <p className="text-red-600 text-sm mt-1">{errors.averageValue.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="currentChurn">Hoeveel % van uw contracten wordt NIET verlengd? (%)</Label>
                <Input
                  id="currentChurn"
                  type="number"
                  min="0"
                  max="100"
                  {...register('currentChurn', { valueAsNumber: true })}
                  placeholder="15"
                  className="mt-1"
                />
                <p className="text-sm text-gray-600 mt-1">Gemiddelde: 15-25%</p>
              </div>
            </div>
          </Card>
        )}

        {/* Step 4: Current Tools */}
        {currentStep === 4 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Huidige tools en systemen</h2>
            <div className="space-y-6">
              <div>
                <Label htmlFor="accounting">Welk boekhoudpakket gebruikt u?</Label>
                <Select onValueChange={(value) => setValue('accounting', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Selecteer uw boekhoudpakket" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="exact">Exact Online</SelectItem>
                    <SelectItem value="snelstart">SnelStart</SelectItem>
                    <SelectItem value="twinfield">Twinfield</SelectItem>
                    <SelectItem value="moneybird">Moneybird</SelectItem>
                    <SelectItem value="anders">Anders</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="paymentProvider">Welke betaalprovider gebruikt u?</Label>
                <Select onValueChange={(value) => setValue('paymentProvider', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Selecteer uw betaalprovider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mollie">Mollie</SelectItem>
                    <SelectItem value="stripe">Stripe</SelectItem>
                    <SelectItem value="multisafepay">MultiSafepay</SelectItem>
                    <SelectItem value="adyen">Adyen</SelectItem>
                    <SelectItem value="geen">Geen/Anders</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label>Welke tools gebruikt u momenteel voor contractbeheer? (optioneel)</Label>
                <div className="mt-2 space-y-2">
                  {['Excel/Google Sheets', 'Word documenten', 'CRM systeem', 'Eigen software', 'Papieren administratie'].map((tool) => (
                    <div key={tool} className="flex items-center space-x-2">
                      <Checkbox
                        id={tool}
                        onCheckedChange={(checked) => {
                          const currentTools = watchedValues.currentTools || [];
                          if (checked) {
                            setValue('currentTools', [...currentTools, tool]);
                          } else {
                            setValue('currentTools', currentTools.filter(t => t !== tool));
                          }
                        }}
                      />
                      <Label htmlFor={tool} className="cursor-pointer">{tool}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Step 5: Package Selection */}
        {currentStep === 5 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Kies uw pakket</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`relative p-6 border rounded-lg cursor-pointer transition-all ${
                    watchedValues.package === pkg.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setValue('package', pkg.id as any)}
                >
                  {pkg.recommended && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Aanbevolen
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-4">
                    <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                    <div className="text-3xl font-bold mb-2">
                      €{pkg.price}<span className="text-lg text-gray-600">/mnd</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="absolute top-4 right-4">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        watchedValues.package === pkg.id
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {watchedValues.package === pkg.id && (
                        <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Step 6: Confirmation */}
        {currentStep === 6 && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Bevestiging en voorwaarden</h2>
            
            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold mb-4">Samenvatting van uw gegevens:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Bedrijf:</strong> {watchedValues.companyName}<br />
                  <strong>Contact:</strong> {watchedValues.contactPerson}<br />
                  <strong>E-mail:</strong> {watchedValues.email}<br />
                  <strong>Telefoon:</strong> {watchedValues.phone}
                </div>
                <div>
                  <strong>Branche:</strong> {watchedValues.industry}<br />
                  <strong>Contracten:</strong> {watchedValues.contractCount}<br />
                  <strong>Gem. waarde:</strong> €{watchedValues.averageValue}/mnd<br />
                  <strong>Gekozen pakket:</strong> {packages.find(p => p.id === watchedValues.package)?.name}
                </div>
              </div>
            </div>
            
            {/* Terms */}
            <div className="space-y-4">
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="terms"
                  checked={watchedValues.termsAccepted}
                  onCheckedChange={(checked) => setValue('termsAccepted', !!checked)}
                />
                <Label htmlFor="terms" className="cursor-pointer text-sm leading-relaxed">
                  Ik ga akkoord met de{' '}
                  <a href="/voorwaarden" target="_blank" className="text-blue-600 hover:underline">
                    algemene voorwaarden
                  </a>{' '}
                  van Onderhoudscontracten.com *
                </Label>
              </div>
              {errors.termsAccepted && (
                <p className="text-red-600 text-sm">{errors.termsAccepted.message}</p>
              )}
              
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="privacy"
                  checked={watchedValues.privacyAccepted}
                  onCheckedChange={(checked) => setValue('privacyAccepted', !!checked)}
                />
                <Label htmlFor="privacy" className="cursor-pointer text-sm leading-relaxed">
                  Ik ga akkoord met het{' '}
                  <a href="/privacy" target="_blank" className="text-blue-600 hover:underline">
                    privacybeleid
                  </a>{' '}
                  en geef toestemming voor het verwerken van mijn gegevens *
                </Label>
              </div>
              {errors.privacyAccepted && (
                <p className="text-red-600 text-sm">{errors.privacyAccepted.message}</p>
              )}
              
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="marketing"
                  checked={watchedValues.marketingConsent}
                  onCheckedChange={(checked) => setValue('marketingConsent', !!checked)}
                />
                <Label htmlFor="marketing" className="cursor-pointer text-sm leading-relaxed">
                  Ja, ik wil graag tips en updates ontvangen over contractautomatisering (optioneel)
                </Label>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Let op:</strong> Na het verzenden van dit formulier ontvangt u binnen 24 uur toegang tot uw account. 
                De eerste 14 dagen zijn gratis. Daarna wordt automatisch het gekozen abonnement geactiveerd.
              </p>
            </div>
          </Card>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          {currentStep > 1 && (
            <Button type="button" variant="outline" onClick={prevStep}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Vorige
            </Button>
          )}
          
          <div className="ml-auto">
            {currentStep < steps.length ? (
              <Button type="button" onClick={nextStep}>
                Volgende
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Bezig...' : 'Start Pro-abonnement'}
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}