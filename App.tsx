import React, { useState } from 'react';
import { GeneratedRecipe } from './types';
import { INGREDIENTS } from './constants';
import { generateRecipe } from './services/geminiService';
import IngredientSelector from './components/IngredientSelector';
import RecipeDisplay from './components/RecipeDisplay';
import { SparklesIcon } from '@heroicons/react/24/outline';

const App: React.FC = () => {
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<string[]>([]);
  const [recipe, setRecipe] = useState<GeneratedRecipe | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleIngredient = (id: string) => {
    setSelectedIngredientIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleGenerate = async () => {
    if (selectedIngredientIds.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const ingredientNames = selectedIngredientIds
        .map(id => INGREDIENTS.find(i => i.id === id)?.name)
        .filter((n): n is string => !!n);

      const result = await generateRecipe(ingredientNames);
      setRecipe(result);
    } catch (err: any) {
      setError(err.message || "Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setRecipe(null);
    setSelectedIngredientIds([]);
  };

  return (
    <div className="min-h-screen text-[#2F3E46] pb-32">
      
      {/* Gallery Header / Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-6 transition-all duration-300 backdrop-art border-b border-[#344E41]/10 bg-[#F0F4EF]/80">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="cursor-pointer group select-none" onClick={handleReset}>
             <h1 className="text-3xl font-art italic tracking-tighter text-[#344E41]">
               Dahlia<span className="text-[#A3B18A] font-light mx-2">/</span>Cuisine
             </h1>
          </div>
          
          <div className="hidden md:block">
             <span className="text-xs tracking-[0.3em] uppercase text-[#588157]">Conceptual Dining Interface</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 pt-32">
        
        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 z-50 bg-[#F0F4EF]/95 backdrop-blur-md flex flex-col items-center justify-center">
             <div className="text-[#344E41] flex flex-col items-center animate-pulse">
                <span className="font-art text-5xl md:text-7xl italic mb-6">Curating Flavor...</span>
                <div className="w-16 h-1 bg-[#A3B18A]"></div>
             </div>
          </div>
        )}

        {/* Error Notification */}
        {error && (
          <div className="fixed top-24 right-4 z-50 bg-white border-l-4 border-red-800 p-6 shadow-2xl max-w-sm animate-fade-in">
            <h4 className="font-bold text-red-900 uppercase text-xs tracking-wider mb-2">System Notice</h4>
            <p className="font-serif text-gray-700">{error}</p>
            <button onClick={() => setError(null)} className="absolute top-2 right-2 text-gray-400 hover:text-black">✕</button>
          </div>
        )}

        {!recipe ? (
          <div className="animate-fade-in">
             {/* Introduction */}
             <div className="mb-24 text-center mt-10">
               <span className="inline-block py-1 px-4 border border-[#344E41] rounded-full text-[10px] uppercase tracking-[0.2em] text-[#344E41] mb-8 hover:bg-[#344E41] hover:text-white transition-colors cursor-default">
                 Exhibit A: Raw Materials
               </span>
               <h2 className="text-6xl md:text-8xl font-art italic text-[#344E41] mb-8 leading-tight">
                 The Art of<br/>Ingredients
               </h2>
               <p className="font-serif text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed italic">
                 "Select your medium from the gallery below. We will compose a culinary masterpiece tailored to your collection."
               </p>
             </div>

            <IngredientSelector 
              selectedIds={selectedIngredientIds} 
              onToggle={toggleIngredient} 
            />

            {/* Floating Action Bar */}
            <div className="fixed bottom-0 left-0 w-full p-8 flex justify-center z-30 pointer-events-none bg-gradient-to-t from-[#F0F4EF] via-[#F0F4EF]/80 to-transparent">
              <button
                onClick={handleGenerate}
                disabled={selectedIngredientIds.length === 0 || loading}
                className={`
                  pointer-events-auto
                  relative group overflow-hidden rounded-full transition-all duration-700 shadow-2xl
                  ${selectedIngredientIds.length === 0 
                    ? 'opacity-0 translate-y-10' 
                    : 'opacity-100 translate-y-0 hover:scale-110'
                  }
                `}
              >
                <div className="absolute inset-0 bg-[#344E41] group-hover:bg-[#588157] transition-colors duration-500"></div>
                <div className="relative flex items-center gap-4 px-12 py-5 text-white">
                  <SparklesIcon className="w-5 h-5 animate-pulse" />
                  <span className="font-art italic text-2xl tracking-wide">Generate</span>
                </div>
              </button>
            </div>
            
          </div>
        ) : (
          <RecipeDisplay recipe={recipe} onReset={handleReset} />
        )}

      </main>
    </div>
  );
};

export default App;