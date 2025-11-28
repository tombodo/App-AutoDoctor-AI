import React from 'react';
import { DiagnosisResult as DiagnosisResultType } from '../types';
import { AlertTriangle, Wrench, DollarSign, Clock, CheckCircle2, AlertOctagon } from 'lucide-react';

interface Props {
  data: DiagnosisResultType;
  index: number;
}

const DiagnosisResult: React.FC<Props> = ({ data, index }) => {
  const urgencyColors = {
    'Faible': 'text-green-400 bg-green-400/10 border-green-400/20',
    'Moyenne': 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    'Haute': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
    'Critique': 'text-red-400 bg-red-400/10 border-red-400/20',
  };

  const difficultyColors = {
    'Facile': 'text-green-300',
    'Moyen': 'text-blue-300',
    'Difficile': 'text-orange-300',
    'Expert': 'text-red-300',
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden shadow-lg transition-all hover:border-slate-600 mb-6">
      {/* Header */}
      <div className="p-5 border-b border-slate-700 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              Probabilité #{index + 1}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full border ${urgencyColors[data.urgency]}`}>
              Urgence: {data.urgency}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white">{data.problemName}</h3>
        </div>
        <div className={`flex items-center gap-2 text-sm font-medium ${difficultyColors[data.difficulty]}`}>
          <AlertOctagon className="h-4 w-4" />
          Difficulté: {data.difficulty}
        </div>
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Description & Cost */}
        <div className="space-y-6">
          <div>
            <h4 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-2">Analyse</h4>
            <p className="text-slate-300 leading-relaxed">{data.description}</p>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700/50">
            <h4 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-3 flex items-center">
              <DollarSign className="h-4 w-4 mr-1" /> Estimation Coûts
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-800 rounded border border-slate-700">
                <div className="text-slate-400 text-xs mb-1">Faire soi-même</div>
                <div className="text-lg font-bold text-green-400">{data.diyCostEstimate}</div>
                <div className="text-xs text-slate-500 mt-1">Pièces uniquement</div>
              </div>
              <div className="p-3 bg-slate-800 rounded border border-slate-700">
                <div className="text-slate-400 text-xs mb-1">Chez le garagiste</div>
                <div className="text-lg font-bold text-blue-400">{data.mechanicCostEstimate}</div>
                <div className="text-xs text-slate-500 mt-1">Pièces + Main d'œuvre</div>
              </div>
            </div>
          </div>
          
           <div>
            <h4 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-2">Pièces requises</h4>
            <div className="flex flex-wrap gap-2">
              {data.partsNeeded.map((part, idx) => (
                <span key={idx} className="bg-slate-700 text-slate-200 px-2 py-1 rounded text-sm border border-slate-600">
                  {part}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Steps */}
        <div className="space-y-4">
           <h4 className="text-sm uppercase tracking-wider text-slate-500 font-semibold flex items-center">
              <Wrench className="h-4 w-4 mr-2" /> Guide de Réparation (DIY)
            </h4>
            <div className="space-y-3">
              {data.fixSteps.map((step, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-700 text-slate-300 flex items-center justify-center text-xs border border-slate-600">
                    {idx + 1}
                  </div>
                  <p className="text-slate-300 text-sm pt-0.5">{step}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-700">
               <h4 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-2 flex items-center">
                 <AlertTriangle className="h-4 w-4 mr-2 text-yellow-500" /> Symptômes associés
               </h4>
               <ul className="list-disc list-inside text-sm text-slate-400">
                 {data.symptomsMatched.map((sym, idx) => (
                   <li key={idx}>{sym}</li>
                 ))}
               </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisResult;