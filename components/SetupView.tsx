import React, { useState } from 'react';
import { ExperimentData, Item } from '../types';
import { ICONS } from '../constants';

interface SetupViewProps {
  data: ExperimentData;
  onStart: () => void;
}

const ItemCard: React.FC<{ item: Item }> = ({ item }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div 
      className="relative group cursor-help"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={() => setShowTooltip(!showTooltip)}
    >
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center aspect-square transition-all duration-300 hover:shadow-md hover:scale-[1.02]">
        <div className="text-4xl mb-3">{item.icon || '⚗️'}</div>
        <div className="text-sm font-medium text-gray-900 text-center leading-tight">{item.name}</div>
        <div className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">{item.type === 'chemical' ? '原料' : '器材'}</div>
      </div>

      {/* iOS Style Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 bg-gray-800/90 backdrop-blur-md text-white text-xs p-3 rounded-xl shadow-xl z-50 fade-in pointer-events-none">
          <div className="font-semibold mb-1 text-gray-200">{item.name}</div>
          <div className="leading-relaxed opacity-90">{item.description}</div>
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800/90 rotate-45"></div>
        </div>
      )}
    </div>
  );
};

const SetupView: React.FC<SetupViewProps> = ({ data, onStart }) => {
  const chemicals = data.items.filter(i => i.type === 'chemical');
  const equipment = data.items.filter(i => i.type === 'equipment');

  return (
    <div className="p-6 space-y-8 pb-24">
      <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
        <h2 className="text-blue-800 font-semibold mb-1 text-lg">实验预习</h2>
        <p className="text-blue-600/80 text-sm">正式实验前，请先熟悉以下必需的器材和原料。点击图标查看用途。</p>
      </div>

      <section>
        <h3 className="text-gray-500 font-semibold text-xs uppercase tracking-wider mb-4 px-2">必需化学原料</h3>
        <div className="grid grid-cols-3 gap-4">
          {chemicals.map(item => <ItemCard key={item.id} item={item} />)}
        </div>
      </section>

      <section>
        <h3 className="text-gray-500 font-semibold text-xs uppercase tracking-wider mb-4 px-2">必需实验器材</h3>
        <div className="grid grid-cols-3 gap-4">
          {equipment.map(item => <ItemCard key={item.id} item={item} />)}
        </div>
      </section>

      {/* Sticky Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white to-transparent z-40 flex justify-center pointer-events-none">
        <div className="max-w-3xl w-full pointer-events-auto flex justify-center">
             <button
            onClick={onStart}
            className="w-full sm:w-auto sm:px-12 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-4 rounded-full shadow-lg shadow-blue-500/30 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <span>进入实验室</span>
            {ICONS.BackArrow && <span className="rotate-180 block">{ICONS.BackArrow}</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SetupView;