import { api } from './client';

// Liste paginée de recettes
export const fetchRecipes = async (offset = 0, number = 10) => {
  const { data } = await api.get('/recipes/complexSearch', {
    params: { offset, number },
  });
  return data; // { results: [...], offset, number, totalResults }
};

// Détail d'une recette (ingrédients, durée, étapes)
export const fetchRecipeDetails = async (id) => {
  const { data } = await api.get(`/recipes/${id}/information`);
  return data;
};