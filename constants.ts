import { Ingredient, IngredientCategoryData } from './types';

// Muted, earthy tones for a contemporary gallery look
export const CATEGORIES: IngredientCategoryData[] = [
  { id: 'vegetable', label: 'Vegetables', color: 'text-[#344E41]' }, // Dark Green
  { id: 'meat', label: 'Meat & Poultry', color: 'text-[#582F0E]' }, // Deep Brown
  { id: 'seafood', label: 'Seafood', color: 'text-[#3A506B]' }, // Muted Blue
  { id: 'egg_dairy', label: 'Dairy & Eggs', color: 'text-[#BC6C25]' }, // Earthy Orange
  { id: 'staple', label: 'Staples', color: 'text-[#6C584C]' }, // Taupe
];

export const INGREDIENTS: Ingredient[] = [
  // Vegetables - using specific keywords for better photo matches
  { id: 'v1', name: '番茄', imageKeyword: 'fresh-tomato', category: 'vegetable' },
  { id: 'v2', name: '土豆', imageKeyword: 'raw-potato', category: 'vegetable' },
  { id: 'v3', name: '青椒', imageKeyword: 'green-bell-pepper', category: 'vegetable' },
  { id: 'v4', name: '胡萝卜', imageKeyword: 'fresh-carrots', category: 'vegetable' },
  { id: 'v5', name: '茄子', imageKeyword: 'eggplant', category: 'vegetable' },
  { id: 'v6', name: '西兰花', imageKeyword: 'raw-broccoli', category: 'vegetable' },
  { id: 'v7', name: '菠菜', imageKeyword: 'fresh-spinach-leaves', category: 'vegetable' },
  { id: 'v8', name: '洋葱', imageKeyword: 'red-onion', category: 'vegetable' },
  { id: 'v9', name: '蘑菇', imageKeyword: 'mushrooms', category: 'vegetable' },
  { id: 'v10', name: '黄瓜', imageKeyword: 'cucumber', category: 'vegetable' },

  // Meat
  { id: 'm1', name: '猪肉', imageKeyword: 'raw-pork-meat', category: 'meat' },
  { id: 'm2', name: '牛肉', imageKeyword: 'raw-beef-steak', category: 'meat' },
  { id: 'm3', name: '鸡肉', imageKeyword: 'raw-chicken-breast', category: 'meat' },
  { id: 'm4', name: '排骨', imageKeyword: 'pork-ribs', category: 'meat' },
  { id: 'm5', name: '培根', imageKeyword: 'bacon-strips', category: 'meat' },

  // Seafood
  { id: 's1', name: '虾', imageKeyword: 'raw-shrimp', category: 'seafood' },
  { id: 's2', name: '鱼', imageKeyword: 'raw-whole-fish', category: 'seafood' },
  { id: 's3', name: '蛤蜊', imageKeyword: 'clams-shellfish', category: 'seafood' },

  // Egg/Dairy/Bean
  { id: 'e1', name: '鸡蛋', imageKeyword: 'brown-eggs', category: 'egg_dairy' },
  { id: 'e2', name: '豆腐', imageKeyword: 'block-tofu', category: 'egg_dairy' },
  { id: 'e3', name: '牛奶', imageKeyword: 'milk-bottle', category: 'egg_dairy' },
  { id: 'e4', name: '芝士', imageKeyword: 'cheese-wedge', category: 'egg_dairy' },

  // Staple
  { id: 'st1', name: '米饭', imageKeyword: 'bowl-rice', category: 'staple' },
  { id: 'st2', name: '面条', imageKeyword: 'uncooked-pasta', category: 'staple' },
  { id: 'st3', name: '年糕', imageKeyword: 'rice-cake', category: 'staple' },
  { id: 'st4', name: '面包', imageKeyword: 'sourdough-bread', category: 'staple' },
];