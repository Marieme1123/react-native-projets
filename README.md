# react-native-projets
# Projets React Native

Quatre applications mobiles réalisées en 2026 dans le cadre du module React Native avancé (INSTA Paris), avec **Expo** et **React Native**.

| Application | Ce qu'elle fait | Points techniques |
| --- | --- | --- |
| [`recipes-app`](./recipes-app) | Recherche de recettes, fiche détaillée, liste de courses, profil | Redux Toolkit, API Spoonacular (axios), onglets et navigation imbriquée |
| [`WeatherApp`](./WeatherApp) | Prévisions météo par ville ou par géolocalisation | API OpenWeatherMap (axios), expo-location, AsyncStorage, Expo Router |
| [`employee-app`](./employee-app) | Gestion d'une liste d'employés : consultation et création de fiches | React Native Paper, Redux, expo-image-picker, expo-location, navigation par pile |
| [`youtube-clone`](./youtube-clone) | Clone de l'interface mobile de YouTube avec lecture de vidéos | Onglets et pile de navigation, react-native-webview |

## Recipes App

- 4 écrans : **Recettes**, **Détail d'une recette**, **Liste de courses**, **Profil**.
- État global géré avec **Redux Toolkit** : la liste de courses est partagée entre les écrans.
- Appels à l'**API Spoonacular** centralisés dans un client axios (`src/api/client.js`).
- Navigation imbriquée : onglets en bas d'écran (`bottom-tabs`) et pile (`native-stack`).

## Weather App

- Recherche par nom de ville ou par **position GPS** (`expo-location`).
- Prévisions en français et en degrés Celsius via l'**API OpenWeatherMap** (`src/services/weatherService.js`).
- Données conservées sur le téléphone avec **AsyncStorage**.
- Navigation par fichiers avec **Expo Router** et animations avec Reanimated.

## Employee App

- Écrans d'accueil et de création d'un employé (`CreateEmployee`).
- Interface construite avec **React Native Paper** (Material Design).
- Photo de profil prise ou choisie avec `expo-image-picker`, localisation avec `expo-location`.
- État des employés géré avec **Redux**.

## YouTube Clone

- Reproduction de l'interface mobile : fil de vidéos, onglets et pages de détail.
- Lecture des vidéos dans une **WebView**.
- Icônes `@expo/vector-icons` et navigation onglets + pile.

## Lancer une application

```bash
cd recipes-app        # ou WeatherApp, employee-app, youtube-clone
npm install
npx expo start
```

Scanner ensuite le QR code avec l'application **Expo Go**.

Les applications Recettes et Météo ont besoin d'une clé d'API. Copier le fichier `.env.example` en `.env` et y mettre sa propre clé :

```bash
cp .env.example .env
```

Les clés ne sont jamais dans le code ni sur GitHub : elles sont lues dans `.env`, exclu par `.gitignore`.

## Stack

React Native · Expo · JavaScript · Redux Toolkit · React Navigation · Expo Router · axios · React Native Paper · AsyncStorage

---

Projets réalisés par Marième Mbaye Ndiaye · [Portfolio](https://marieme1123.github.io) · [GitHub](https://github.com/Marieme1123)