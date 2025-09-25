'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { X, Cookie } from 'lucide-react';

export function ConsentBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptEssential = () => {
    localStorage.setItem('cookie-consent', 'essential');
    setShowBanner(false);
  };

  const acceptAll = () => {
    localStorage.setItem('cookie-consent', 'all');
    setShowBanner(false);
    // Initialize analytics here
    if (typeof window !== 'undefined') {
      // Plausible or GA initialization would go here
      console.log('Analytics initialized');
    }
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <Card className="max-w-4xl mx-auto p-6 shadow-lg border-2">
        <div className="flex items-start gap-4">
          <Cookie className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">Cookie-instellingen</h3>
            <p className="text-sm text-gray-600 mb-4">
              We gebruiken cookies om onze website optimaal te laten functioneren en om uw ervaring te verbeteren. 
              Essentiële cookies zijn nodig voor de basisfunctionaliteit. Marketing cookies helpen ons de website te verbeteren.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button onClick={acceptEssential} variant="outline" size="sm">
                Alleen essentieel
              </Button>
              <Button onClick={acceptAll} size="sm">
                Accepteer alle cookies
              </Button>
            </div>
          </div>
          <Button
            onClick={acceptEssential}
            variant="ghost"
            size="sm"
            className="flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </div>
  );
}