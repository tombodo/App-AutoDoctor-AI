import React from 'react';
import { Car, Wrench } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Car className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-blue-200 bg-clip-text text-transparent">
            AutoDoctor AI
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center text-slate-400 text-sm gap-1">
            <Wrench className="h-4 w-4" />
            <span>Diagnostic Intelligent</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;