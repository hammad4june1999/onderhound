'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Calculator, TrendingUp, Clock, Euro } from 'lucide-react';
import Link from 'next/link';

export function ROICalculator() {
  const [contracten, setContracten] = useState(50);
  const [arpc, setArpc] = useState(150);
  const [gemistPercentage, setGemistPercentage] = useState(15);
  const [uurtarief, setUurtarief] = useState(65);
  const [urenPerMaand, setUrenPerMaand] = useState(8);

  const gemisteMaand = (contracten * arpc * gemistPercentage) / 100;
  const bespaardGeld = urenPerMaand * uurtarief;
  const totaleBesparing = gemisteMaand + bespaardGeld;
  const pakketKosten = 149;
  const nettoRoi = totaleBesparing - pakketKosten;
  const roiPercentage = ((totaleBesparing - pakketKosten) / pakketKosten) * 100;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Calculator className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold mb-4">ROI Calculator</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Bereken hoeveel u kunt besparen door het automatiseren van uw onderhoudscontracten.
          Vul uw gegevens in voor een persoonlijke berekening.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-6">Uw situatie</h3>
          <div className="space-y-6">
            <div>
              <Label htmlFor="contracten">Aantal actieve onderhoudscontracten</Label>
              <Input
                id="contracten"
                type="number"
                value={contracten}
                onChange={(e) => setContracten(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="arpc">Gemiddelde omzet per contract per maand (€)</Label>
              <Input
                id="arpc"
                type="number"
                value={arpc}
                onChange={(e) => setArpc(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="gemist">% contracten dat niet wordt verlengd (%)</Label>
              <Input
                id="gemist"
                type="number"
                value={gemistPercentage}
                onChange={(e) => setGemistPercentage(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="uurtarief">Uw uurtarief voor administratie (€)</Label>
              <Input
                id="uurtarief"
                type="number"
                value={uurtarief}
                onChange={(e) => setUurtarief(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="uren">Uren per maand aan contractbeheer</Label>
              <Input
                id="uren"
                type="number"
                value={urenPerMaand}
                onChange={(e) => setUrenPerMaand(Number(e.target.value))}
                className="mt-1"
              />
            </div>
          </div>
        </Card>

        {/* Results */}
        <Card className="p-6 bg-gradient-to-br from-blue-50 to-green-50">
          <h3 className="text-xl font-semibold mb-6">Uw potentiële besparing</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-white rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium">Gemiste omzet per maand</p>
                  <p className="text-sm text-gray-600">Door niet-verlengde contracten</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-red-600">€{gemisteMaand.toLocaleString('nl-NL')}</span>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-white rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">Tijdbesparing</p>
                  <p className="text-sm text-gray-600">Geautomatiseerde processen</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-blue-600">€{bespaardGeld.toLocaleString('nl-NL')}</span>
            </div>
            
            <hr />
            
            <div className="flex items-center justify-between p-4 bg-green-100 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <Euro className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold">Netto ROI per maand</p>
                  <p className="text-sm text-gray-600">Na aftrek Pro-pakket (€149)</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">€{nettoRoi.toLocaleString('nl-NL')}</div>
                <div className="text-sm text-green-600 font-medium">{roiPercentage.toFixed(0)}% ROI</div>
              </div>
            </div>
            
            <div className="text-center pt-4">
              <p className="text-sm text-gray-600 mb-4">
                Met het Pro-pakket kunt u maandelijks <strong>€{nettoRoi.toLocaleString('nl-NL')}</strong> extra verdienen.
              </p>
              <Link href="/intake">
                <Button size="lg" className="w-full">
                  Start met Pro - €149/maand
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}