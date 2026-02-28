# HackX App

A basic React.js application with Tailwind CSS and Express.js backend.

## Project Structure

```
HackX/
├── frontend/          # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/           # Express.js server
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on http://localhost:3000

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend will run on http://localhost:5000

## Available Scripts

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Backend
- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server

## Technologies Used

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Express.js, Node.js
