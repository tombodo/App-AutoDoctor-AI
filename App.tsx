import React, { useState, useRef } from 'react';
import Header from './components/Header';
import CarSelector from './components/CarSelector';
import DiagnosisResult from './components/DiagnosisResult';
import { CarSelection, DiagnosisResponse } from './types';
import { diagnoseCarProblem } from './services/geminiService';
import { Search, PenTool, AlertCircle, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [car, setCar] = useState<CarSelection>({ make: '', year: '', model: '' });
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<DiagnosisResponse | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleDiagnose = async () => {
    if (!car.make || !car.model || !car.year) {
      setError("Veuillez sélectionner les détails complets du véhicule.");
      return;
    }
    if (!symptoms.trim() || symptoms.length < 5) {
      setError("Veuillez décrire les symptômes plus en détail.");
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const data = await diagnoseCarProblem(car, symptoms);
      setResults(data);
      // Wait for render then scroll
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue lors du diagnostic.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 pb-20">
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Diagnostiquez votre <span className="text-blue-500">voiture</span> en quelques secondes
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Utilisez notre IA pour identifier les problèmes mécaniques, estimer les coûts de réparation et obtenir des guides étape par étape.
          </p>
        </div>

        <div className="space-y-8">
          
          {/* Step 1: Car Selector */}
          <CarSelector value={car} onChange={setCar} />

          {/* Step 2: Symptoms Input */}
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-xs">2</span>
              Décrivez le problème
            </h2>
            
            <div className="relative">
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Ex: Fumée blanche au démarrage, bruit de claquement quand je tourne à gauche, voyant moteur allumé..."
                className="w-full h-32 bg-slate-900 text-white border border-slate-600 rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-base"
              ></textarea>
              <PenTool className="absolute top-4 right-4 h-5 w-5 text-slate-500" />
            </div>
            
            <p className="text-slate-500 text-sm mt-2">
              Plus vous êtes précis, plus le diagnostic sera fiable.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg flex items-center gap-3 animate-pulse">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={handleDiagnose}
            disabled={loading}
            className={`w-full py-4 px-6 rounded-xl font-bold text-lg text-white shadow-lg transition-all transform hover:-translate-y-1 ${
              loading 
                ? 'bg-slate-700 cursor-not-allowed opacity-75' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-900/20'
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="h-6 w-6 animate-spin" />
                Analyse en cours...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Search className="h-6 w-6" />
                Lancer le Diagnostic
              </div>
            )}
          </button>
        </div>

        {/* Results Section */}
        {results && (
          <div ref={resultsRef} className="mt-16 animate-fade-in-up">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-white">Résultats du Diagnostic</h2>
              <span className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded-full text-xs">
                Généré par IA
              </span>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-200 p-4 rounded-lg mb-8 text-sm flex gap-3">
               <AlertCircle className="h-5 w-5 flex-shrink-0 text-yellow-500" />
               <p>{results.disclaimer || "Attention : Ce diagnostic est généré par une intelligence artificielle à titre informatif. Consultez toujours un professionnel pour confirmer le problème avant d'entreprendre des réparations coûteuses ou dangereuses."}</p>
            </div>
            
            <div className="space-y-6">
              {results.diagnoses.map((diagnosis, index) => (
                <DiagnosisResult key={index} data={diagnosis} index={index} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-500 mb-4">Le diagnostic ne semble pas correspondre ?</p>
              <button 
                onClick={() => setResults(null)}
                className="text-blue-400 hover:text-blue-300 underline underline-offset-4"
              >
                Affiner la description des symptômes
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;