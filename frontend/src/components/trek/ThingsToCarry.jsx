import React, { useState } from 'react';
import { Backpack, CheckSquare, Square } from 'lucide-react';

const ThingsToCarry = ({ thingsToCarry = [] }) => {
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-forest-100 text-forest-800 flex items-center justify-center">
          <Backpack className="w-5 h-5 text-forest-800" />
        </div>
        <div>
          <h3 className="font-display font-bold text-xl text-forest-950">
            Things to Carry Packing Checklist
          </h3>
          <p className="text-xs text-stone-500">
            Interactive packing list. Tap any item to check it off as you pack your rucksack.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {thingsToCarry.map((category, catIdx) => (
          <div key={catIdx} className="bg-stone-50 p-4 rounded-xl border border-stone-200">
            <h4 className="font-bold text-sm text-forest-900 border-b border-stone-200 pb-2 mb-3">
              {category.category}
            </h4>
            <ul className="space-y-2">
              {category.items?.map((item, itemIdx) => {
                const key = `${catIdx}-${itemIdx}`;
                const isChecked = checkedItems[key];
                return (
                  <li
                    key={itemIdx}
                    onClick={() => toggleCheck(key)}
                    className="flex items-start space-x-2 text-xs text-stone-700 cursor-pointer select-none hover:text-forest-900"
                  >
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-stone-400 shrink-0 mt-0.5" />
                    )}
                    <span className={isChecked ? 'line-through text-stone-400' : ''}>
                      {item}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThingsToCarry;
