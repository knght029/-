
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ExperimentData, Item } from '../types';
import { ICONS } from '../constants';
import { speak, playSound } from '../utils/audio';

interface GuideViewProps {
  data: ExperimentData;
  onComplete: () => void;
}

// Enhanced Visual Cue with Logic (Background Effects)
const VisualCue: React.FC<{ type: string }> = ({ type }) => {
  if (type === 'heat') {
    return (
      <div className="absolute inset-0 flex items-end justify-center pb-8 opacity-60 pointer-events-none">
        <div className="w-32 h-32 bg-orange-500 rounded-full blur-[60px] animate-pulse"></div>
      </div>
    );
  }
  if (type === 'bubble') {
    return (
      <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none z-10">
         <div className="absolute bottom-0 left-1/4 w-4 h-4 bg-blue-300 rounded-full animate-bubble opacity-60" style={{ left: '30%', animationDuration: '2s' }}></div>
         <div className="absolute bottom-2 left-1/2 w-6 h-6 bg-blue-400 rounded-full animate-bubble opacity-50" style={{ left: '50%', animationDuration: '1.5s' }}></div>
         <div className="absolute bottom-0 left-3/4 w-3 h-3 bg-blue-200 rounded-full animate-bubble opacity-40" style={{ left: '60%', animationDuration: '2.5s' }}></div>
         <div className="absolute bottom-5 left-1/3 w-5 h-5 bg-blue-300 rounded-full animate-bubble opacity-50" style={{ left: '45%', animationDuration: '1.8s' }}></div>
      </div>
    );
  }
  if (type === 'smoke' || type === 'white-smoke') {
      return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-full h-full bg-gradient-to-t from-gray-100/20 via-gray-200/40 to-transparent animate-drift"></div>
        </div>
      )
  }
  if (type === 'explode') {
      return (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-yellow-500/10 animate-flash-shock"></div>
      )
  }
  if (type === 'pour' || type === 'color-change') {
      return (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <div className="w-full h-full bg-gradient-to-b from-transparent to-blue-50/30 mix-blend-overlay"></div>
        </div>
      );
  }
  return null;
};

// Component to animate selected items performing the action
const ActionAnimation: React.FC<{ items: Item[], actionType: string }> = ({ items, actionType }) => {
    // Helper to find specific tool types for better positioning logic
    // We try to identify "Heaters" (Alcohol lamps) vs "Containers"
    const heater = items.find(i => i.name.includes('灯') || i.name.includes('burner'));
    
    // For interactions (Pour/Add), usually the Last selected item acts on the First selected item
    // e.g., "Take test tube (1), add acid (2)" -> Acid pours into Tube.
    // If only 1 item, it just animates alone.
    const actor = items.length > 1 ? items[items.length - 1] : items[0];
    const target = items.length > 1 ? items[0] : items[0];

    // Determine specific visual for the stream based on action type
    const streamColor = actionType.includes('acid') ? 'bg-transparent border-x border-gray-300' : 'bg-blue-300';

    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
         <div className="relative w-full h-full max-w-[360px] max-h-[360px] flex items-center justify-center">
            
            {/* --- SCENARIO: HEATING --- */}
            {actionType === 'heat' && (
                <>
                   {/* Flame Animation */}
                   <div className="absolute bottom-[25%] left-1/2 -translate-x-1/2 w-12 h-16 opacity-0 animate-flame-up z-10 flex justify-center items-end">
                      <div className="w-6 h-10 bg-gradient-to-t from-red-500 via-orange-400 to-yellow-200 rounded-full blur-[2px] animate-flicker"></div>
                   </div>
                   
                   {/* Items Positioning */}
                   {items.map((item) => {
                       const isHeater = item.id === heater?.id || (items.length === 1); 
                       // If it's the heater, put it at bottom. If it's the container, put it above flame.
                       const positionClass = isHeater 
                          ? 'bottom-[10%] animate-slide-up-slow' 
                          : 'bottom-[40%] animate-slide-up-delayed';
                       
                       return (
                           <div key={item.id} className={`absolute left-1/2 -translate-x-1/2 transition-all duration-1000 flex flex-col items-center ${positionClass}`}>
                               <div className="text-[5rem] sm:text-[7rem] filter drop-shadow-xl leading-none">{item.icon}</div>
                           </div>
                       )
                   })}
                </>
            )}

            {/* --- SCENARIO: POURING / SOLID ADDING --- */}
            {(actionType === 'pour' || actionType === 'solid-add' || actionType === 'color-change') && (
                <>
                   {/* Target (Container) sits at bottom */}
                   {target && (
                       <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 transition-all duration-1000 animate-slide-up-slow flex flex-col items-center">
                           <div className={`text-[6rem] sm:text-[8rem] filter drop-shadow-xl leading-none relative ${actionType === 'color-change' ? 'animate-hue-shift' : ''}`}>
                                {target.icon}
                                {/* Reaction Bubble inside container if color changing */}
                                {actionType === 'color-change' && (
                                    <div className="absolute inset-0 bg-pink-500/30 blur-xl rounded-full animate-pulse"></div>
                                )}
                           </div>
                       </div>
                   )}
                   
                   {/* Actor (Bottle/Spoon) moves to top right and tilts */}
                   {actor && actor !== target && (
                       <div className={`absolute left-1/2 top-[25%] z-20 transition-all duration-1000 
                            ${actionType === 'solid-add' ? 'animate-shake-pour' : 'animate-pour-tilt'}
                       `}>
                           {/* Negative margin to center the transform origin better relative to the container */}
                           <div className="text-[5rem] sm:text-[7rem] filter drop-shadow-2xl leading-none -ml-8">{actor.icon}</div>
                       </div>
                   )}

                   {/* Liquid Stream / Powder Effect */}
                   {actor && actor !== target && (
                       <div className={`absolute top-[45%] left-1/2 -translate-x-1/2 z-10
                            ${actionType.includes('solid') 
                                ? 'w-2 h-2 bg-gray-400 rounded-full animate-particle-drop' 
                                : 'w-1.5 h-0 bg-blue-300/80 rounded-full animate-liquid-stream'
                            }
                       `} style={{ animationDelay: '1.2s' }}></div>
                   )}
                   
                   {/* Splash/Reaction in container */}
                   {actor && actor !== target && (
                        <div className="absolute bottom-[25%] left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-200 rounded-full animate-ping opacity-0" style={{ animationDelay: '2s' }}></div>
                   )}
                </>
            )}

            {/* --- SCENARIO: SMOKE / EXPLODE --- */}
            {(actionType === 'smoke' || actionType === 'white-smoke' || actionType === 'explode') && target && (
                 <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 flex flex-col items-center animate-slide-up-slow">
                     {/* The Item */}
                     <div className={`text-[6rem] sm:text-[8rem] filter drop-shadow-xl leading-none relative z-10 ${actionType === 'explode' ? 'animate-shock-shake' : ''}`}>
                        {target.icon}
                        
                        {/* Smoke plume coming out of the item */}
                        {(actionType === 'smoke' || actionType === 'white-smoke') && (
                             <div className="absolute bottom-3/4 left-1/2 -translate-x-1/2 w-20 h-40 -mb-4 z-0 flex justify-center pointer-events-none">
                                <div className="absolute bottom-0 w-12 h-12 bg-gray-200/80 rounded-full blur-md opacity-0 animate-smoke-rise"></div>
                                <div className="absolute bottom-8 w-16 h-16 bg-gray-300/60 rounded-full blur-lg opacity-0 animate-smoke-rise delay-200"></div>
                                <div className="absolute bottom-16 w-24 h-24 bg-gray-100/50 rounded-full blur-xl opacity-0 animate-smoke-rise delay-500"></div>
                             </div>
                        )}
                        
                        {/* Explosion Flash */}
                        {actionType === 'explode' && (
                             <div className="absolute inset-0 bg-yellow-400 rounded-full blur-2xl animate-flash-shock opacity-0"></div>
                        )}
                     </div>
                 </div>
            )}

            {/* --- SCENARIO: GENERIC / CONNECT --- */}
            {!['heat', 'pour', 'solid-add', 'color-change', 'smoke', 'white-smoke', 'explode'].includes(actionType) && (
                <div className="flex items-center justify-center space-x-2 sm:space-x-8 animate-converge mt-8">
                    {items.map((item, i) => (
                        <div key={item.id} className="text-[5rem] sm:text-[7rem] animate-bounce-gentle" style={{ animationDelay: `${i * 0.2}s` }}>{item.icon}</div>
                    ))}
                </div>
            )}
         </div>
      </div>
    );
}

const GuideView: React.FC<GuideViewProps> = ({ data, onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [feedbackType, setFeedbackType] = useState<'success' | 'error' | null>(null);
  const [isStepComplete, setIsStepComplete] = useState(false);
  const [shakeItemId, setShakeItemId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const currentStep = data.steps[currentStepIndex];
  const isLastStep = currentStepIndex === data.steps.length - 1;

  // ROBUST DATA REPAIR:
  const allItems = useMemo(() => {
    const definedItems = [...data.items, ...(data.distractorItems || [])];
    const definedIdSet = new Set(definedItems.map(i => i.id));
    
    const missingItems: Item[] = [];
    
    data.steps.forEach(step => {
        step.requiredItemIds.forEach(reqId => {
            if (!definedIdSet.has(reqId)) {
                if (!missingItems.find(m => m.id === reqId)) {
                    missingItems.push({
                        id: reqId,
                        name: reqId,
                        type: 'equipment',
                        description: '此步骤必需物品 (系统自动补充)',
                        icon: '🧪'
                    });
                }
            }
        });
    });

    const combined = [...definedItems, ...missingItems];
    return combined.sort(() => Math.random() - 0.5);
  }, [data]);

  // Use Memo to derive objects from IDs while PRESERVING SELECTION ORDER
  // This is critical for animation: First selected = Target, Last selected = Actor.
  const selectedItems = useMemo(() => {
      return selectedItemIds.map(id => allItems.find(item => item.id === id)).filter(i => i !== undefined) as Item[];
  }, [selectedItemIds, allItems]);

  // Audio instruction
  useEffect(() => {
    const timer = setTimeout(() => {
        speak(`步骤${currentStep.stepNumber}。${currentStep.instruction}`);
    }, 500);
    return () => clearTimeout(timer);
  }, [currentStepIndex, currentStep]);

  const handleItemClick = (item: Item) => {
    if (isStepComplete) return;

    const requiredIds = currentStep.requiredItemIds.filter(id => allItems.some(i => i.id === id));
    const isRequired = requiredIds.includes(item.id);
    const isAlreadySelected = selectedItemIds.includes(item.id);

    if (isAlreadySelected) {
      playSound('click');
      return;
    }

    if (isRequired) {
      const newSelected = [...selectedItemIds, item.id];
      setSelectedItemIds(newSelected);
      
      const allRequiredSelected = requiredIds.every(id => newSelected.includes(id));
      
      if (allRequiredSelected) {
        setIsStepComplete(true);
        setFeedbackType('success');
        setFeedbackMessage('准备就绪！开始操作...');
        playSound('success');
        // Speak encouragement
        setTimeout(() => speak("操作正确。"), 500);
      } else {
        setFeedbackType('success');
        setFeedbackMessage('选择正确，请继续选择。');
        playSound('click');
      }
    } else {
      setShakeItemId(item.id);
      setFeedbackType('error');
      setFeedbackMessage(`${item.name} 并不是当前步骤需要的物品。`);
      playSound('error');
      setTimeout(() => setShakeItemId(null), 500);
    }

    setTimeout(() => {
        setFeedbackMessage(prev => prev && prev.includes('选择正确') ? prev : null);
    }, 3000);
  };

  const handleNext = () => {
    if (isLastStep) {
      playSound('complete');
      onComplete();
    } else {
      setCurrentStepIndex(prev => prev + 1);
      setSelectedItemIds([]);
      setIsStepComplete(false);
      setFeedbackMessage(null);
      setFeedbackType(null);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
        const scrollAmount = 200;
        scrollContainerRef.current.scrollBy({
            left: direction === 'left' ? -scrollAmount : scrollAmount,
            behavior: 'smooth'
        });
        playSound('click');
    }
  };

  return (
    <div className="h-full flex flex-col relative overflow-hidden bg-white">
      {/* Toast Feedback */}
      {feedbackMessage && (
        <div className={`absolute top-4 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 transform w-max max-w-[90%] text-center ${
          feedbackType === 'error' ? 'bg-red-500/90 text-white shadow-red-200' : 'bg-green-500/90 text-white shadow-green-200'
        } fade-in`}>
          <span className="font-medium text-sm">{feedbackMessage}</span>
        </div>
      )}

      {/* Top Section: Progress & Instruction */}
      <div className="flex-shrink-0 px-6 pt-4 pb-2 bg-white z-10">
        <div className="flex space-x-1 mb-4">
          {data.steps.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                idx <= currentStepIndex ? 'bg-blue-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 min-h-[120px] flex flex-col justify-center relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10">
               <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-md mr-2">步骤 {currentStep.stepNumber}</span>
            </h3>
            <p className="text-base text-gray-800 font-medium leading-relaxed">
              {currentStep.instruction}
            </p>
        </div>
      </div>

      {/* Middle Section: Visual Stage */}
      <div className="flex-1 px-4 py-2 flex flex-col relative min-h-0">
        <div className={`w-full h-full bg-gradient-to-b from-gray-50 to-white rounded-3xl border border-gray-200 shadow-inner flex items-center justify-center relative overflow-hidden transition-all duration-500 ${isStepComplete ? 'border-green-200 bg-green-50/30' : ''}`}>
           
           {/* Visual Effects Layer */}
           {isStepComplete && <VisualCue type={currentStep.visualCue} />}
           
           {/* Action Animation: Shows selected tools doing the job */}
           {isStepComplete && selectedItems.length > 0 && (
             <ActionAnimation items={selectedItems} actionType={currentStep.visualCue} />
           )}

           {/* Default State Placeholder */}
           {!isStepComplete && (
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 flex-col">
               <div className="text-6xl mb-4 opacity-20 grayscale">⚗️</div>
               <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-sm border border-gray-100 animate-pulse">
                  <p className="text-gray-500 text-xs font-medium">
                    👇 请在下方选择器材和原料
                  </p>
               </div>
             </div>
           )}
        </div>
      </div>

      {/* Bottom Section: Inventory & Controls */}
      <div className="bg-gray-50 border-t border-gray-200 pb-safe z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        
        {/* Inventory Header */}
        <div className="px-6 py-2 flex justify-between items-center bg-gray-100/50 border-b border-gray-200/50">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center">
              <span className="mr-1">🧪</span> 实验台
            </span>
            <div className={`text-xs font-medium px-2 py-0.5 rounded-full ${isStepComplete ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
               {isStepComplete ? '操作完成' : `需选择: ${selectedItemIds.length} / ${currentStep.requiredItemIds.length}`}
            </div>
        </div>
        
        {/* Scrollable Inventory Tray */}
        <div className="relative group">
            <button 
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-8 h-12 bg-white/80 backdrop-blur border-r border-gray-200 flex items-center justify-center hover:bg-white active:bg-gray-100 shadow-sm"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>

            <div 
              ref={scrollContainerRef}
              className="relative w-full overflow-x-auto no-scrollbar py-4 px-10 bg-gray-50 min-h-[140px]"
              style={{ scrollBehavior: 'smooth' }}
            >
              <div className="flex space-x-4 min-w-max px-2">
                {allItems.map(item => {
                   const isSelected = selectedItemIds.includes(item.id);
                   const isShaking = shakeItemId === item.id;
                   
                   return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      disabled={isSelected || isStepComplete}
                      className={`flex-shrink-0 w-24 flex flex-col items-center space-y-2 transition-all duration-200 select-none outline-none
                        ${isShaking ? 'text-red-500 z-10' : ''}
                        ${isSelected ? 'opacity-30 scale-90 grayscale' : 'hover:scale-105 active:scale-95'}
                      `}
                      style={isShaking ? { animation: 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both' } : {}}
                    >
                      <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-sm border-2 transition-all duration-200
                        ${isSelected ? 'bg-green-100 border-green-300' : 'bg-white border-white'}
                        ${isShaking ? 'border-red-500 bg-red-50 shadow-red-200' : 'shadow-md'}
                      `}>
                        {item.icon || '📦'}
                      </div>
                      <span className={`text-[11px] font-medium text-center truncate w-full px-1 leading-tight ${isSelected ? 'text-gray-400' : 'text-gray-700'}`}>
                        {item.name}
                      </span>
                    </button>
                   );
                })}
              </div>
            </div>

            <button 
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-8 h-12 bg-white/80 backdrop-blur border-l border-gray-200 flex items-center justify-center hover:bg-white active:bg-gray-100 shadow-sm"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
        </div>

        {/* Next Button Area */}
        <div className="px-6 pb-6 pt-2 h-20 flex items-center justify-center">
            {isStepComplete ? (
                <button
                  onClick={handleNext}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/30 transform transition-all active:scale-[0.98] animate-bounce-short flex items-center justify-center space-x-2"
                >
                  <span>{isLastStep ? '完成实验' : '下一步'}</span>
                  {ICONS.Check}
                </button>
            ) : (
                <div className="text-center w-full">
                  <div className="h-1 w-12 bg-gray-200 rounded-full mx-auto mb-2"></div>
                  <span className="text-[10px] text-gray-400">请选择正确的器材以继续</span>
                </div>
            )}
        </div>
      </div>
      
      <style>{`
        @keyframes shake {
          10%, 90% { transform: translate3d(-2px, 0, 0); }
          20%, 80% { transform: translate3d(4px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-6px, 0, 0); }
          40%, 60% { transform: translate3d(6px, 0, 0); }
        }
        @keyframes bubble {
            0% { transform: translateY(0) scale(1); opacity: 0; }
            20% { opacity: 0.6; }
            100% { transform: translateY(-100px) scale(1.5); opacity: 0; }
        }
        @keyframes flicker {
            0% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.1) skewX(2deg); opacity: 1; }
            100% { transform: scale(1); opacity: 0.8; }
        }
        .animate-flicker { animation: flicker 0.2s infinite alternate; }

        @keyframes flame-up {
            0% { opacity: 0; transform: translate(-50%, 20px) scale(0.5); }
            100% { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }
        .animate-flame-up { animation: flame-up 0.5s ease-out forwards; }

        @keyframes slide-up {
            0% { opacity: 0; transform: translate(-50%, 50px); }
            100% { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-slide-up-slow { animation: slide-up 0.8s ease-out forwards; }
        .animate-slide-up-delayed { animation: slide-up 0.8s ease-out 0.2s forwards; }

        @keyframes pour-tilt {
            0% { transform: translate(0, 50px) rotate(0deg); opacity: 0; }
            20% { transform: translate(0, 0) rotate(0deg); opacity: 1; }
            40% { transform: translate(40px, -20px) rotate(-45deg); }
            80% { transform: translate(40px, -20px) rotate(-45deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
        }
        .animate-pour-tilt { animation: pour-tilt 2.5s ease-in-out forwards; }

        @keyframes shake-pour {
             0% { transform: translate(0, 50px) rotate(0deg); opacity: 0; }
             20% { transform: translate(20px, -20px) rotate(-30deg); opacity: 1; }
             30% { transform: translate(25px, -25px) rotate(-35deg); }
             40% { transform: translate(15px, -15px) rotate(-25deg); }
             50% { transform: translate(25px, -25px) rotate(-35deg); }
             100% { transform: translate(0, 0) rotate(0deg); }
        }
        .animate-shake-pour { animation: shake-pour 2.5s ease-in-out forwards; }

        @keyframes liquid-stream {
            0% { height: 0; opacity: 0; }
            20% { height: 0; opacity: 1; }
            30% { height: 120px; opacity: 1; }
            70% { height: 120px; opacity: 1; }
            90% { height: 0; opacity: 0; transform: translateY(120px); }
            100% { height: 0; opacity: 0; }
        }
        .animate-liquid-stream { animation: liquid-stream 2s ease-in-out forwards; }

        @keyframes particle-drop {
             0% { opacity: 0; transform: translateY(0); }
             30% { opacity: 1; transform: translateY(0); }
             100% { opacity: 0; transform: translateY(100px); }
        }
        .animate-particle-drop { animation: particle-drop 1s linear infinite; }

        @keyframes converge {
            0% { transform: scale(0.8); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }
        .animate-converge { animation: converge 0.5s ease-out forwards; }
        
        @keyframes bounce-gentle {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }
        .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }
        
        .animate-bounce-short { animation: bounce-short 1s; }
        @keyframes bounce-short {
            0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
            40% {transform: translateY(-10px);}
            60% {transform: translateY(-5px);}
        }
        
        @keyframes smoke-rise {
            0% { transform: translateY(0) scale(0.5); opacity: 0.8; }
            100% { transform: translateY(-80px) scale(2); opacity: 0; }
        }
        .animate-smoke-rise { animation: smoke-rise 2s ease-out infinite; }

        @keyframes flash-shock {
            0%, 100% { opacity: 0; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-flash-shock { animation: flash-shock 0.5s ease-out; }
        
        @keyframes shock-shake {
             0%, 100% { transform: translate(0, 0); }
             20% { transform: translate(-5px, 5px); }
             40% { transform: translate(5px, -5px); }
             60% { transform: translate(-5px, -5px); }
             80% { transform: translate(5px, 5px); }
        }
        .animate-shock-shake { animation: shock-shake 0.4s linear; }

        @keyframes hue-shift {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(90deg); }
        }
        .animate-hue-shift { animation: hue-shift 2s ease-in-out forwards; }

        .pb-safe { padding-bottom: env(safe-area-inset-bottom, 20px); }
      `}</style>
    </div>
  );
};

export default GuideView;
