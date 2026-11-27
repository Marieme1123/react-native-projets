import { configureStore, createSlice } from '@reduxjs/toolkit';

/* ================= Slice 1 : recettes ================= */
const recipesSlice = createSlice({
  name: 'recipes',
  initialState: {
    items: [],      // recettes déjà chargées
    offset: 0,      // nombre de recettes déjà récupérées
    total: null,    // nombre total côté serveur
    loading: false,
    error: null,
    details: {},    // détails indexés par id : { 716429: {...} }
  },
  reducers: {
    recipesRequested: (state) => {
      state.loading = true;
      state.error = null;
    },
    recipesReceived: (state, action) => {
      const { results, total } = action.payload;
      const knownIds = new Set(state.items.map((r) => r.id));
      results.forEach((r) => {
        if (!knownIds.has(r.id)) state.items.push(r); // pas de doublons
      });
      state.offset += results.length;
      state.total = total;
      state.loading = false;
    },
    recipesFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    detailsReceived: (state, action) => {
      state.details[action.payload.id] = action.payload;
    },
  },
});

/* ================= Slice 2 : liste de courses ================= */
const shoppingSlice = createSlice({
  name: 'shopping',
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      state.items.push({
        id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
        title: action.payload,
        done: false,
      });
    },
    toggleItem: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.done = !item.done;
    },
    deleteItem: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

/* ================= Actions ================= */
export const { recipesRequested, recipesReceived, recipesFailed, detailsReceived } =
  recipesSlice.actions;
export const { addItem, toggleItem, deleteItem } = shoppingSlice.actions;

/* ================= Selectors ================= */
export const selectRecipes = (state) => state.recipes.items;
export const selectRecipesLoading = (state) => state.recipes.loading;
export const selectRecipesError = (state) => state.recipes.error;
export const selectRecipesOffset = (state) => state.recipes.offset;
export const selectHasMoreRecipes = (state) =>
  state.recipes.total === null || state.recipes.offset < state.recipes.total;
export const selectRecipeDetails = (id) => (state) => state.recipes.details[id];

export const selectShoppingItems = (state) => state.shopping.items;
export const selectShoppingCreated = (state) => state.shopping.items.length;
export const selectShoppingCompleted = (state) =>
  state.shopping.items.filter((i) => i.done).length;

/* ================= Store ================= */
export const store = configureStore({
  reducer: {
    recipes: recipesSlice.reducer,
    shopping: shoppingSlice.reducer,
  },
});