# Onderhoudscontracten.com

Een moderne, conversiegerichte Next.js website voor het automatiseren van onderhoudscontracten. Speciaal ontwikkeld voor installateurs, ICT-bedrijven en beveiligingsbedrijven.

## Features

- **Modern Tech Stack**: Next.js 13+ (App Router), TypeScript, TailwindCSS, shadcn/ui
- **Conversion Focused**: Multi-step intake form, ROI calculator, demo scheduling
- **SEO Optimized**: Schema.org markup, sitemap, meta tags, Open Graph
- **Privacy Compliant**: GDPR consent banner, privacy policy
- **Responsive Design**: Mobile-first approach met breakpoints
- **API Integration Ready**: Dummy endpoints voor Airtable, SMTP, betalingen

## Installatie

1. **Clone en install**
   ```bash
   git clone <repository-url>
   cd onderhoudscontracten
   npm install
   ```

2. **Environment variabelen**
   ```bash
   cp .env.example .env.local
   ```
   
   Vul de volgende variabelen in:
   ```env
   # Database & Storage
   AIRTABLE_API_KEY=your_airtable_api_key
   AIRTABLE_BASE_ID=your_base_id
   
   # Email
   SMTP_HOST=smtp.gmail.com
   SMTP_USER=your_email@domain.com
   SMTP_PASS=your_app_password
   
   # Analytics
   PLAUSIBLE_DOMAIN=onderhoudscontracten.com
   # OF: GA_ID=G-XXXXXXXXXX
   
   # Integrations
   CALENDLY_URL=https://calendly.com/your-username/demo
   STRIPE_KEY=sk_test_your_stripe_key
   # OF: MOLLIE_KEY=test_your_mollie_key
   
   # App
   NEXT_PUBLIC_SITE_URL=https://onderhoudscontracten.com
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build voor productie**
   ```bash
   npm run build
   npm run start
   ```

## API Endpoints

De volgende dummy API endpoints zijn beschikbaar:

- `POST /api/intake` - Intake formulier verwerking
- `POST /api/contact` - Contactformulier
- `POST /api/resources/template` - Template downloads
- `POST /api/checkout/session` - Checkout sessie (stub)

Alle endpoints loggen data naar console. In productie koppel je deze aan:
- **Airtable**: Voor lead storage en CRM
- **SMTP**: Voor e-mail notificaties
- **Stripe/Mollie**: Voor betalingen
- **Webhooks**: Make.com/Zapier voor automatisering

## Integraties instellen

### Airtable Setup
1. Maak een nieuwe base in Airtable
2. Creëer tabellen voor: Leads, Intakes, Contacten, Downloads
3. Voeg API key en Base ID toe aan `.env.local`

### E-mail Setup
1. Voor Gmail: Genereer app password in Google Account settings
2. Voor andere providers: Krijg SMTP credentials
3. Update SMTP instellingen in `.env.local`

### Analytics
- **Plausible**: Voeg domain toe aan PLAUSIBLE_DOMAIN
- **Google Analytics**: Gebruik GA_ID voor Google Analytics 4

### Webhooks (Make/Zapier)
1. Maak webhook endpoints in Make.com of Zapier
2. Configureer triggers voor nieuwe leads/intakes
3. Koppel aan je CRM, e-mail marketing, etc.

## Deployment

Deze app is geoptimaliseerd voor static export en kan gedeployed worden op:
- **Vercel** (aanbevolen)
- **Netlify** 
- **Traditional hosting** (via static export)

```bash
npm run build
# Voor static sites: output in 'out' folder
```

## Performance

Lighthouse scores doelstellingen:
- Performance: ≥ 90
- SEO: 100
- Accessibility: ≥ 95
- Best Practices: ≥ 95

## File Structure

```
app/
├── (pages)/
├── api/          # API routes
├── globals.css   # Global styles
├── layout.tsx    # Root layout
└── page.tsx      # Homepage

components/
├── ui/          # shadcn/ui components
├── Navigation.tsx
├── Footer.tsx
├── ConsentBanner.tsx
├── IntakeForm.tsx
└── ROICalculator.tsx
```

## Customization

### Kleuren wijzigen
Update de CSS custom properties in `app/globals.css`:
```css
:root {
  --primary: 220 90% 50%;  /* Blue */
  --secondary: 160 60% 45%; /* Teal */
  /* etc... */
}
```

### Content aanpassen
- **Copy**: Pas teksten aan in de component bestanden
- **Images**: Vervang Pexels URLs met eigen assets
- **Branding**: Update logo en bedrijfsgegevens in Footer

### Formulieren
Het IntakeForm component gebruikt React Hook Form + Zod validatie. Pas de schema en stappen aan naar wensen.

## Monitoring & Analytics

1. **Console Logs**: Alle form submissions worden gelogd
2. **Error Tracking**: Implementeer Sentry voor productie
3. **Analytics**: Plausible of GA4 via consent banner
4. **Performance**: Vercel Analytics of Core Web Vitals

## Support

Voor vragen over implementatie:
- Check de code comments voor context
- Alle forms hebben loading/success/error states
- SEO is volledig geconfigureerd
- Responsive design is getest op alle breakpoints

## License

Proprietary - Alle rechten voorbehouden door Onderhoudscontracten.com