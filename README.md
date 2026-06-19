# TaskFlow

A clean task management dashboard — create, track, and complete your tasks.

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/taskflow.git
cd taskflow
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment

```bash
cp .env.example .env
```

Open `.env` and set your API URL:

```
VITE_API_BASE_URL=http://localhost:5000
```

> Make sure your backend server is running on that URL before starting the app.

### 4. Run the app

```bash
npm run dev
```

App runs at `http://localhost:5173`

---

## How It Works

- Sign up or log in — your session is saved so you stay logged in on refresh
- Create tasks with a title, description, and status
- Edit or delete tasks from the dashboard
- Mark tasks as completed with one click
- Search tasks by name or filter by status (All / Pending / Completed)
- Stats at the top show your total, completed, and pending count

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## Tech Stack

- React 19 + Vite
- Custom hooks for auth, tasks, and modal state
- REST API with JWT bearer token auth
- react-toastify · lucide-react
