### 🙋 About Me

I'm an aspiring Front-End Developer building real-world projects to strengthen my skills.  
You can check out more of my practice work on [GitHub](https://github.com/Takstan).

May the force be with you.

# advice-generator-app (Frontend Mentor Challenge)

Welcome, Jedi Masters 👋  
This is a front-end challenge project from [Frontend Mentor](https://www.frontendmentor.io/).  
It's a responsive **advice generator app** built with clean and modern development practices.

## 💡 What It Does

- Fetches and displays random advice using the [Advice Slip API](https://api.adviceslip.com/)
- Shows loading state while data is being retrieved
- Allows users to generate new advice by clicking the dice button
- Adjusts layout responsively based on screen size (375px and 1440px)
- Displays hover effects and smooth transitions for interactive elements

## 🚀 Features

- Dynamic data fetching via a custom React hook (`useAdvice`)
- Optimized fetch with cache-busting using timestamps
- Mobile-first responsive design with Tailwind CSS
- Clean folder structure and reusable components
- Smooth UI interactions (hover glow, transitions)
- TypeScript for safer and more scalable code

## 🛠️ Built With

- React + Vite + TypeScript
- Tailwind CSS
- Advice Slip API
- Custom React Hooks

## 📁 Folder Structure (Simplified)

src/
├── assets/
├── components/
│ ├── AdviceCard.tsx
│ └── DiceButton.tsx
├── hooks/
│ └── useAdvice.ts
├── App.tsx
└── main.tsx
