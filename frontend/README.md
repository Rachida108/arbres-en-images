This README is for developers working on the React side.

This folder contains the React frontend of the "Arbres en Images" application, built with Vite.

1- Stack - React 19+ - Vite - ESLint - React Hooks

2- Project Structure
frontend/
│
├── src/
│ │
│ ├── assets/
│ ├── components/
│ ├── context/
│ ├── layout/
│ ├── pages/
│ ├── styles/
│ │ ├── css/
│ │ └── scss/
│ ├─── App.jsx
│ └─── main.jsx
├─── .env
├─── vite.config.js
└─── index.html

3- Running the App
    Install dependencies:
    npm install

    Run the development server:
        npm run dev
        
    Note : Make sure the backend is running before starting the frontend.

4- Running SASS
    npm run sass:watch

5- Linting (optional)
    Run ESLint:
        npm run lint

6- API Integration
    The frontend communicates with the backend through **//Axios or Fetch (specify which one you use)//**. Make sure to set the correct API base URL.
    You can configure it in .env:

    VITE_API_BASE = http://localhost:5000

7- Assets
    Images and static content should be placed in the src/ assets.