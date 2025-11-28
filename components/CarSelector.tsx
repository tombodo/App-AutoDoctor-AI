import React, { useState, useEffect } from 'react';
import { CarSelection } from '../types';
import { CAR_MAKES, CAR_YEARS, POPULAR_MODELS } from '../constants';
import { Search, ChevronDown, Check } from 'lucide-react';

interface CarSelectorProps {
  value: CarSelection;
  onChange: (selection: CarSelection) => void;
}

const CarSelector: React.FC<CarSelectorProps> = ({ value, onChange }) => {
  const [modelSuggestions, setModelSuggestions] = useState<string[]>([]);

  useEffect(() => {
    if (value.make && POPULAR_MODELS[value.make]) {
      setModelSuggestions(POPULAR_MODELS[value.make]);
    } else {
      setModelSuggestions([]);
    }
  }, [value.make]);

  const handleMakeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...value, make: e.target.value, model: '' });
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...value, year: e.target.value });
  };

  const handleModelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...value, model: e.target.value });
  };

  const selectModelSuggestion = (model: string) => {
    onChange({ ...value, model });
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-xl">
      <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-xs">1</span>
        Identifiez votre véhicule
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Make Selector */}
        <div className="relative">
          <label className="block text-sm font-medium text-slate-400 mb-1">Marque</label>
          <div className="relative">
            <select
              value={value.make}
              onChange={handleMakeChange}
              className="w-full bg-slate-900 text-white border border-slate-600 rounded-lg py-2.5 px-3 appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">Sélectionner</option>
              {CAR_MAKES.map((make) => (
                <option key={make} value={make}>{make}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Year Selector */}
        <div className="relative">
          <label className="block text-sm font-medium text-slate-400 mb-1">Année</label>
          <div className="relative">
            <select
              value={value.year}
              onChange={handleYearChange}
              className="w-full bg-slate-900 text-white border border-slate-600 rounded-lg py-2.5 px-3 appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="">Sélectionner</option>
              {CAR_YEARS.map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
          </div>
        </div>

        {/* Model Selector / Input */}
        <div className="relative">
          <label className="block text-sm font-medium text-slate-400 mb-1">Modèle</label>
          <div className="relative">
            <input
              type="text"
              value={value.model}
              onChange={handleModelChange}
              placeholder="Ex: Clio, Golf..."
              className="w-full bg-slate-900 text-white border border-slate-600 rounded-lg py-2.5 px-3 pl-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              list="model-suggestions"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
            
            {/* Custom Suggestions UI (Optional, if we want more control than datalist) */}
            {value.make && modelSuggestions.length > 0 && !modelSuggestions.includes(value.model) && value.model.length < 1 && (
               <div className="absolute top-full left-0 right-0 mt-1 bg-slate-800 border border-slate-600 rounded-lg shadow-lg z-10 max-h-40 overflow-y-auto hidden md:block">
                 {modelSuggestions.map(model => (
                   <button
                    key={model}
                    onClick={() => selectModelSuggestion(model)}
                    className="w-full text-left px-4 py-2 hover:bg-slate-700 text-sm text-slate-300"
                   >
                     {model}
                   </button>
                 ))}
               </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Visual Confirmation */}
      <div className="mt-4 p-3 bg-slate-900/50 rounded-lg border border-slate-700/50 flex items-center justify-center min-h-[50px]">
        {value.make && value.year && value.model ? (
           <div className="flex items-center text-green-400 animate-fade-in">
             <Check className="h-5 w-5 mr-2" />
             <span className="font-medium">{value.make} {value.model} ({value.year}) sélectionnée</span>
           </div>
        ) : (
          <span className="text-slate-500 text-sm italic">Veuillez renseigner les détails du véhicule</span>
        )}
      </div>
    </div>
  );
};

export default CarSelector;