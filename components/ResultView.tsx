import React from 'react';
import { ExperimentData } from '../types';

interface ResultViewProps {
  data: ExperimentData;
  onHome: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ data, onHome }) => {
  return (
    <div className="p-6 space-y-8 fade-in">
      {/* Success Header */}
      <div className="text-center py-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">实验成功!</h2>
        <p className="text-gray-500">你已经掌握了 {data.title} 的基本操作。</p>
      </div>

      {/* Main Equation */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">核心反应方程</h3>
        <div className="overflow-x-auto">
          <p className="text-2xl sm:text-3xl font-serif font-medium text-gray-900 whitespace-nowrap">
            {data.result.mainEquation}
          </p>
        </div>
        <p className="mt-4 text-gray-600 leading-relaxed text-sm">
          {data.result.description}
        </p>
      </div>

      {/* Related Equations */}
      <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
        <h3 className="text-sm font-semibold text-gray-500 mb-4 flex items-center">
          <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
          举一反三
        </h3>
        <ul className="space-y-4">
          {data.result.relatedEquations.map((eq, idx) => (
            <li key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100/50">
              <p className="font-serif text-lg text-gray-800">{eq}</p>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={onHome}
        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-4 rounded-2xl transition-colors duration-200"
      >
        返回主页
      </button>
    </div>
  );
};

export default ResultView;