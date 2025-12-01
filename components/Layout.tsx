import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
  showBack?: boolean;
}

import { ICONS } from '../constants';

const Layout: React.FC<LayoutProps> = ({ children, title, onBack, showBack }) => {
  return (
    <div className="min-h-screen bg-[#F2F2F7] flex justify-center items-start pt-8 pb-12 sm:pt-12 px-4">
      <div className="w-full max-w-3xl bg-white shadow-2xl rounded-[40px] overflow-hidden min-h-[800px] relative border border-gray-100 flex flex-col">
        {/* Status Bar Mockup */}
        <div className="h-6 w-full bg-white/90 backdrop-blur-md flex justify-between items-center px-6 text-[10px] font-bold text-gray-800 z-50 absolute top-0">
          <span>9:41</span>
          <div className="flex space-x-1">
            <div className="w-4 h-2.5 bg-gray-800 rounded-sm"></div>
            <div className="w-0.5 h-2.5 bg-gray-800 rounded-sm"></div>
          </div>
        </div>

        {/* Header */}
        <div className="pt-12 pb-4 px-6 bg-white/80 backdrop-blur-xl sticky top-0 z-40 border-b border-gray-100/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {showBack && (
                <button 
                  onClick={onBack}
                  className="mr-3 p-2 -ml-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors active:scale-95 duration-200"
                >
                  {ICONS.BackArrow}
                </button>
              )}
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 truncate max-w-[250px] sm:max-w-md">
                {title || 'ChemLab'}
              </h1>
            </div>
            {!showBack && <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">CL</div>}
          </div>
        </div>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar relative bg-[#F2F2F7]/50">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;