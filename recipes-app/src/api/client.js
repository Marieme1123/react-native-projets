import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://api.spoonacular.com',
  timeout: 10000,
  params: {
    apiKey: process.env.EXPO_PUBLIC_SPOONACULAR_KEY, // ajoutée à chaque requête
  },
});