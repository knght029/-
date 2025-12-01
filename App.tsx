import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import Layout from './components/Layout';
import SetupView from './components/SetupView';
import GuideView from './components/GuideView';
import ResultView from './components/ResultView';
import { fetchExperimentData } from './services/geminiService';
import { EXPERIMENT_OPTIONS, ICONS } from './constants';
import { AppView, ExperimentData } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LIST);
  const [selectedExperiment, setSelectedExperiment] = useState<ExperimentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectExperiment = async (title: string) => {
    setLoading(true);
    setError(null);
    setCurrentView(AppView.LOADING);
    
    try {
      const data = await fetchExperimentData(title);
      setSelectedExperiment(data);
      setCurrentView(AppView.SETUP);
    } catch (err) {
      setError("无法加载实验数据，请稍后重试。");
      setCurrentView(AppView.LIST);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.LOADING:
        return (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center fade-in">
            <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-6"></div>
            <h3 className="text-lg font-semibold text-gray-900">正在生成实验方案...</h3>
            <p className="text-gray-500 mt-2 text-sm">AI 正在准备器材和计算反应数据</p>
          </div>
        );

      case AppView.SETUP:
        return selectedExperiment ? (
          <SetupView 
            data={selectedExperiment} 
            onStart={() => setCurrentView(AppView.GUIDE)} 
          />
        ) : null;

      case AppView.GUIDE:
        return selectedExperiment ? (
          <GuideView 
            data={selectedExperiment} 
            onComplete={() => setCurrentView(AppView.RESULT)} 
          />
        ) : null;

      case AppView.RESULT:
        return selectedExperiment ? (
          <ResultView 
            data={selectedExperiment} 
            onHome={() => {
              setSelectedExperiment(null);
              setCurrentView(AppView.LIST);
            }} 
          />
        ) : null;

      case AppView.LIST:
      default:
        return (
          <div className="p-6 space-y-6 fade-in">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl mb-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
               <h2 className="text-2xl font-bold mb-2 relative z-10">欢迎来到化学实验室</h2>
               <p className="text-blue-100 text-sm relative z-10 opacity-90">选择一个实验开始探索物质变化的奥秘。</p>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100 mb-4">
                {error}
              </div>
            )}

            <div>
              <h3 className="text-gray-900 font-bold text-lg mb-4 ml-1">必修实验</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EXPERIMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectExperiment(opt.title)}
                    className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-left hover:shadow-md transition-all duration-300 active:scale-[0.98] group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className={`w-10 h-10 ${opt.color} rounded-xl flex items-center justify-center text-white shadow-lg shadow-${opt.color.split('-')[1]}-200`}>
                        {ICONS.Beaker}
                      </div>
                      <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        opt.difficulty === '简单' ? 'bg-green-100 text-green-700' : 
                        opt.difficulty === '中等' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {opt.difficulty}
                      </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-1">{opt.title}</h4>
                    <p className="text-gray-400 text-xs flex items-center">
                      点击开始
                      <span className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                        →
                      </span>
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  const getTitle = () => {
    if (selectedExperiment) return selectedExperiment.title;
    if (currentView === AppView.LOADING) return '准备中...';
    return 'ChemLab Pro';
  };

  return (
    <Layout 
      title={getTitle()}
      showBack={currentView !== AppView.LIST && currentView !== AppView.LOADING}
      onBack={() => {
        if(currentView === AppView.RESULT) {
            setSelectedExperiment(null);
            setCurrentView(AppView.LIST);
        } else if (currentView === AppView.GUIDE) {
            setCurrentView(AppView.SETUP);
        } else if (currentView === AppView.SETUP) {
            setSelectedExperiment(null);
            setCurrentView(AppView.LIST);
        }
      }}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;