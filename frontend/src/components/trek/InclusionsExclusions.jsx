import React from 'react';
import { Check, X } from 'lucide-react';

const InclusionsExclusions = ({ inclusions = [], exclusions = [] }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Inclusions */}
      <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-200">
        <h4 className="font-display font-bold text-lg text-emerald-950 flex items-center space-x-2 mb-4">
          <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
            ✓
          </span>
          <span>What's Included</span>
        </h4>
        <ul className="space-y-3">
          {inclusions.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-emerald-900 leading-snug">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Exclusions */}
      <div className="bg-rose-50/50 p-6 rounded-2xl border border-rose-200">
        <h4 className="font-display font-bold text-lg text-rose-950 flex items-center space-x-2 mb-4">
          <span className="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs">
            ✕
          </span>
          <span>What's Not Included</span>
        </h4>
        <ul className="space-y-3">
          {exclusions.map((item, idx) => (
            <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-rose-900 leading-snug">
              <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default InclusionsExclusions;
