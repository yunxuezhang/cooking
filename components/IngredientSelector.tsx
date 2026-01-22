import React from 'react';
import { Ingredient, IngredientCategoryData } from '../types';
import { CATEGORIES, INGREDIENTS } from '../constants';
import { CheckIcon } from '@heroicons/react/24/outline';

interface IngredientSelectorProps {
  selectedIds: string[];
  onToggle: (id: string) => void;
}

const IngredientSelector: React.FC<IngredientSelectorProps> = ({ selectedIds, onToggle }) => {
  
  const renderCategory = (category: IngredientCategoryData) => {
    const categoryIngredients = INGREDIENTS.filter(i => i.category === category.id);
    if (categoryIngredients.length === 0) return null;

    return (
      <div key={category.id} className="mb-20">
        <div className="flex items-center gap-4 mb-8">
            <h3 className={`text-5xl font-art italic ${category.color} opacity-90`}>
            {category.label}
            </h3>
            <div className="h-px bg-current flex-grow opacity-30 mt-4"></div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10 px-2">
          {categoryIngredients.map((ing, idx) => {
            const isSelected = selectedIds.includes(ing.id);
            // Alternate rotations for organic collage feel
            const rotations = ['rotate-1', '-rotate-2', 'rotate-0', 'rotate-2', '-rotate-1'];
            const rotateClass = rotations[idx % rotations.length];
            
            return (
              <button
                key={ing.id}
                onClick={() => onToggle(ing.id)}
                className={`
                  group relative flex flex-col items-center bg-white p-3 photo-card outline-none
                  ${isSelected ? 'scale-105 z-10 ring-1 ring-[#344E41]/20' : 'hover:scale-102'}
                  ${rotateClass}
                `}
              >
                {/* Image Frame */}
                <div className="w-full aspect-[4/5] overflow-hidden bg-gray-100 relative mb-3">
                  <img 
                    src={`https://source.unsplash.com/400x500/?${ing.imageKeyword}`}
                    alt={ing.name}
                    className={`
                        w-full h-full object-cover transition-all duration-700
                        ${isSelected ? 'brightness-100 saturate-100' : 'brightness-95 grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110'}
                    `}
                    onError={(e) => {
                        e.currentTarget.src = `https://placehold.co/400x500/F0F4EF/344E41?text=${ing.name}`;
                    }}
                  />

                  {isSelected && (
                    <div className="absolute inset-0 bg-[#344E41]/10 flex items-center justify-center backdrop-blur-[1px]">
                       <div className="bg-white rounded-full p-2 shadow-lg">
                           <CheckIcon className="w-6 h-6 text-[#344E41]" />
                       </div>
                    </div>
                  )}
                </div>

                {/* Caption */}
                <span className={`
                    font-art text-xl tracking-wide transition-colors
                    ${isSelected ? 'text-[#344E41] font-bold border-b border-[#344E41]' : 'text-gray-500'}
                `}>
                    {ing.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {CATEGORIES.map(renderCategory)}
      </div>
    </div>
  );
};

export default IngredientSelector;