import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRecipes, fetchRecipeDetails } from '../api/recipesApi';
import {
  recipesRequested,
  recipesReceived,
  recipesFailed,
  detailsReceived,
  selectRecipes,
  selectRecipesLoading,
  selectRecipesError,
  selectRecipesOffset,
  selectHasMoreRecipes,
  selectRecipeDetails,
} from '../redux/store';

const PAGE_SIZE = 10;

/* ---------- Hook 1 : liste paginée (chargement infini) ---------- */
export function useRecipes() {
  const dispatch = useDispatch();
  const recipes = useSelector(selectRecipes);
  const loading = useSelector(selectRecipesLoading);
  const error = useSelector(selectRecipesError);
  const offset = useSelector(selectRecipesOffset);
  const hasMore = useSelector(selectHasMoreRecipes);
  const busy = useRef(false); // évite deux requêtes simultanées

  const loadMore = useCallback(async () => {
    if (busy.current || !hasMore) return;
    busy.current = true;
    dispatch(recipesRequested());
    try {
      const data = await fetchRecipes(offset, PAGE_SIZE);
      dispatch(recipesReceived({ results: data.results, total: data.totalResults }));
    } catch (e) {
      dispatch(recipesFailed(e.message));
    } finally {
      busy.current = false;
    }
  }, [dispatch, hasMore, offset]);

  // Première page chargée au montage de l'écran
  useEffect(() => {
    if (offset === 0) loadMore();
  }, []);

  return { recipes, loading, error, hasMore, loadMore };
}

/* ---------- Hook 2 : détail d'une recette ---------- */
export function useRecipeDetails(id) {
  const dispatch = useDispatch();
  const recipe = useSelector(selectRecipeDetails(id));
  const [loading, setLoading] = useState(!recipe);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (recipe) return; // déjà en mémoire dans le store
    let cancelled = false;

    fetchRecipeDetails(id)
      .then((data) => !cancelled && dispatch(detailsReceived(data)))
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true; // nettoyage si l'écran est quitté
    };
  }, [id]);

  return { recipe, loading, error };
}