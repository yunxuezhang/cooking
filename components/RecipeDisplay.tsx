import React, { useState, useEffect } from 'react';
import { GeneratedRecipe } from '../types';
import { 
  PlayIcon, 
  PauseIcon, 
  StopIcon, 
} from '@heroicons/react/24/outline';

interface RecipeDisplayProps {
  recipe: GeneratedRecipe;
  onReset: () => void;
}

const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, onReset }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  useEffect(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  }, [recipe]);

  const getFullText = () => {
    return `
      ${recipe.title}。
      ${recipe.description}。
      ${recipe.ingredientsList.join('，')}。
      ${recipe.steps.join('。')}。
      ${recipe.tips}。
      ${recipe.unsuitableFor}。
    `;
  };

  const handleSpeak = () => {
    if (isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      setIsSpeaking(true);
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      return;
    }

    const text = getFullText();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.9; // Slower, more elegant pacing
    
    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  return (
    <div className="max-w-6xl mx-auto animate-fade-in pb-32 relative">
      
      {/* Main Exhibition Card */}
      <div className="bg-[#FDFDFD] shadow-2xl relative">
        
        {/* Header Section: Image & Title Split */}
        <div className="grid md:grid-cols-12 min-h-[600px]">
            
            {/* Left: Image (7 cols) */}
            <div className="md:col-span-7 relative h-[400px] md:h-full bg-gray-100 overflow-hidden">
                <img 
                    src="https://source.unsplash.com/1200x1600/?gourmet,plated,fine-dining" 
                    alt="Culinary Art" 
                    className="w-full h-full object-cover grayscale-[20%] contrast-[1.05]"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-[#FDFDFD]/10 mix-blend-multiply"></div>
                
                {/* Audio Controls Overlay */}
                <div className="absolute bottom-6 left-6 flex gap-3 z-10">
                    <button 
                        onClick={handleSpeak}
                        className="bg-white/90 backdrop-blur text-[#344E41] px-4 py-2 rounded-full flex items-center gap-2 hover:bg-[#344E41] hover:text-white transition-colors border border-white/50 shadow-lg"
                    >
                        {isSpeaking && !isPaused ? <PauseIcon className="w-5 h-5"/> : <PlayIcon className="w-5 h-5"/>}
                        <span className="font-art italic text-sm">Audio Guide</span>
                    </button>
                    {isSpeaking && (
                        <button onClick={handleStop} className="bg-red-50/90 text-red-800 p-2 rounded-full hover:bg-red-800 hover:text-white transition-colors shadow-lg">
                            <StopIcon className="w-5 h-5"/>
                        </button>
                    )}
                </div>
            </div>

            {/* Right: Title & Info (5 cols) */}
            <div className="md:col-span-5 p-10 md:p-14 flex flex-col justify-center bg-[#FDFDFD]">
                <div className="mb-8">
                    <span className="block text-xs uppercase tracking-[0.25em] text-[#A3B18A] mb-3">
                        Curated Selection
                    </span>
                    <h1 className="text-4xl md:text-6xl font-art italic text-[#344E41] leading-[1.1] mb-6">
                        {recipe.title}
                    </h1>
                    <div className="w-12 h-0.5 bg-[#344E41]"></div>
                </div>

                <p className="font-serif text-lg text-gray-600 leading-loose italic mb-10">
                    "{recipe.description}"
                </p>

                {/* Minimal Nutrition Data */}
                <div className="grid grid-cols-2 gap-8 border-t border-gray-100 pt-8">
                    <div>
                        <span className="block text-xs uppercase text-gray-400 mb-1">Calories</span>
                        <span className="font-art text-2xl text-[#344E41]">{recipe.nutrition.calories}</span>
                    </div>
                    <div>
                        <span className="block text-xs uppercase text-gray-400 mb-1">Protein</span>
                        <span className="font-art text-2xl text-[#344E41]">{recipe.nutrition.protein}</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Details Section */}
        <div className="p-8 md:p-16 bg-white grid md:grid-cols-12 gap-12 border-t border-gray-100">
            
            {/* Ingredients (4 cols) */}
            <div className="md:col-span-4">
                <h3 className="font-art text-3xl text-[#344E41] mb-8 italic">Components</h3>
                <ul className="space-y-4">
                    {recipe.ingredientsList.map((item, idx) => (
                        <li key={idx} className="flex items-center text-gray-600 font-serif text-lg group">
                            <span className="text-[#A3B18A] text-xs mr-4 transition-transform group-hover:translate-x-1">●</span>
                            {item}
                        </li>
                    ))}
                </ul>
                
                <div className="mt-12 p-6 bg-[#F0F4EF] rounded-sm">
                    <span className="text-xs font-bold text-[#BC6C25] uppercase tracking-wide block mb-2">Note</span>
                    <p className="text-sm text-gray-600 font-serif">
                        {recipe.unsuitableFor}
                    </p>
                </div>
            </div>

            {/* Steps (8 cols) */}
            <div className="md:col-span-8 md:border-l md:border-gray-100 md:pl-12">
                <h3 className="font-art text-3xl text-[#344E41] mb-8 italic">Methodology</h3>
                <div className="space-y-10">
                    {recipe.steps.map((step, idx) => (
                        <div key={idx} className="flex gap-6 group hover:bg-[#F9FAF8] p-4 -mx-4 rounded transition-colors">
                            <span className="font-art text-5xl text-[#E0E5DF] group-hover:text-[#A3B18A] transition-colors">
                                {String(idx + 1).padStart(2, '0')}
                            </span>
                            <p className="text-gray-700 font-serif text-lg leading-relaxed pt-3">
                                {step}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 pt-8 border-t border-gray-100">
                    <h4 className="font-bold text-[#344E41] uppercase tracking-widest text-xs mb-4">Chef's Insight</h4>
                    <p className="font-art text-2xl italic text-gray-500 leading-normal">
                        "{recipe.tips}"
                    </p>
                </div>
            </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="mt-16 text-center">
         <button 
            onClick={onReset}
            className="group relative inline-flex items-center justify-center px-10 py-4 overflow-hidden font-serif font-medium tracking-tighter text-white bg-[#344E41] shadow-xl transition duration-300 ease-out hover:scale-105"
         >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#588157] to-[#344E41]"></span>
            <span className="relative text-xl italic">Compose Another Dish</span>
         </button>
      </div>

    </div>
  );
};

export default RecipeDisplay;