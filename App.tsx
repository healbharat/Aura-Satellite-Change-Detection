
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { MapPanel } from './components/MapPanel';
import { ControlPanel } from './components/ControlPanel';
import { AlertsDashboard } from './components/AlertsDashboard';
import { AnalysisResult } from './components/AnalysisResult';
import { Footer } from './components/Footer';
import { AOI, AnalysisData } from './types';
import { analyzeChangeWithAI } from './services/geminiService';

const App: React.FC = () => {
  const [aoi, setAoi] = useState<AOI | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!aoi || aoi.length < 3) {
      setError("Please define a valid Area of Interest (AOI) with at least 3 points.");
      return;
    }
    setError(null);
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      // In a real app, you would fetch or generate base64 representations
      // of the before and after satellite imagery for the selected AOI.
      const mockBeforeImageBase64 = "base64_placeholder_before_image";
      const mockAfterImageBase64 = "base64_placeholder_after_image";
      
      const summary = await analyzeChangeWithAI(mockBeforeImageBase64, mockAfterImageBase64, aoi);
      
      // Simulate other analysis data
      const mockAnalysisData: AnalysisData = {
        areaChanged: Math.random() * 30 + 5, // 5% to 35%
        changeType: "Urban Expansion",
        confidence: Math.random() * 0.2 + 0.75, // 75% to 95%
        aiSummary: summary,
        geoJson: {
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              properties: {},
              geometry: {
                type: "Polygon",
                coordinates: [[...aoi, aoi[0]]],
              },
            },
          ],
        },
      };

      setAnalysisResult(mockAnalysisData);
    } catch (err) {
      console.error("Analysis failed:", err);
      setError("Failed to analyze changes. Please ensure your API key is configured correctly and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  }, [aoi]);
  
  const handleAoiUpdate = (newAoi: AOI) => {
    setAoi(newAoi);
    setAnalysisResult(null); // Clear previous results when AOI changes
    setError(null);
  }

  const handleClearAoi = () => {
    setAoi(null);
    setAnalysisResult(null);
    setError(null);
  }

  return (
    <div className="min-h-screen bg-primary font-sans flex flex-col">
      <Header />
      <main className="p-4 lg:p-6 grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6 flex-grow">
        <div className="xl:col-span-2 flex flex-col gap-4 lg:gap-6">
          <MapPanel aoi={aoi} onAoiUpdate={handleAoiUpdate} isAnalyzing={isAnalyzing} />
          {error && <div className="bg-red-900/50 border border-red-500 text-red-300 p-3 rounded-lg text-center animate-fade-in">{error}</div>}
          {analysisResult && <AnalysisResult data={analysisResult} />}
        </div>
        <div className="xl:col-span-1 flex flex-col gap-4 lg:gap-6">
          <ControlPanel
            onAnalyze={handleAnalyze}
            onClearAoi={handleClearAoi}
            isAnalyzing={isAnalyzing}
            isAoiDefined={!!aoi && aoi.length > 2}
          />
          <AlertsDashboard />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
