# Todo MERN Stack - Quick Reference Guide

## 🚀 Quick Start Commands

### Windows
```batch
# Double-click start.bat or run:
start.bat

# Or manually:
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Linux/Mac
```bash
# Make script executable
chmod +x start.sh

# Run startup script
./start.sh

# Or manually:
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

---

## 📍 Server URLs

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | React app |
| Backend | http://localhost:5000 | REST API |
| Health Check | http://localhost:5000/api/health | Verify backend |
| API Base | http://localhost:5000/api/todos | Todo endpoints |

---

## 📊 File Structure

```
openclawtest3/
├── 📁 backend/
│   ├── 📁 controllers/
│   │   └── todoController.js
│   ├── 📁 routes/
│   │   └── todos.js
│   ├── db.js
│   ├── server.js
│   └── package.json
├── 📁 frontend/
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── TodoForm.jsx & TodoForm.css
│   │   │   ├── TodoList.jsx & TodoList.css
│   │   │   ├── TodoItem.jsx & TodoItem.css
│   │   ├── 📁 services/
│   │   │   └── api.js
│   │   ├── App.jsx & App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── 📁 public/
│   ├── vite.config.js
│   ├── index.html
│   └── package.json
├── README.md
├── SETUP.md
├── start.bat
└── start.sh
```

---

## 🔗 API Endpoints Reference

### Base URL: `http://localhost:5000/api/todos`

| # | Method | Endpoint | Purpose | Example Body |
|---|--------|----------|---------|--------------|
| 1 | GET | `/` | Get all todos | - |
| 2 | GET | `/:id` | Get single todo | - |
| 3 | POST | `/` | Create todo | `{title, description}` |
| 4 | PUT | `/:id` | Update todo | `{title, description}` |
| 5 | DELETE | `/:id` | Delete todo | - |
| 6 | PATCH | `/:id/toggle` | Toggle completion | - |

### Example cURL Commands

```bash
# Get all todos
curl http://localhost:5000/api/todos

# Create todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"My Todo","description":"Details"}'

# Toggle todo (replace 1 with actual ID)
curl -X PATCH http://localhost:5000/api/todos/1/toggle

# Update todo
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Updated Title"}'

# Delete todo
curl -X DELETE http://localhost:5000/api/todos/1
```

---

## 🎨 Frontend Components

### App.jsx
- **Purpose**: Main container component
- **State**: todos, loading, error, editingTodo
- **Functions**: fetchTodos, handleAddTodo, handleToggleTodo, handleDeleteTodo, handleEditTodo

### TodoForm.jsx
- **Props**: `onSubmit`, `editingTodo`, `onCancel`
- **Features**: Add or edit todos with title and description

### TodoList.jsx
- **Props**: `todos`, `onToggle`, `onDelete`, `onEdit`
- **Features**: Display list with completion stats, empty state

### TodoItem.jsx
- **Props**: `todo`, `onToggle`, `onDelete`, `onEdit`
- **Features**: Individual todo with checkbox, edit, delete buttons

---

## 🔧 Backend Controllers

### todoController.js Functions

| Function | HTTP Method | Endpoint | Description |
|----------|------------|----------|-------------|
| `getAllTodos` | GET | `/` | Fetch all todos |
| `getTodoById` | GET | `/:id` | Fetch single todo |
| `createTodo` | POST | `/` | Create new todo |
| `updateTodo` | PUT | `/:id` | Update existing todo |
| `deleteTodo` | DELETE | `/:id` | Remove todo |
| `toggleTodo` | PATCH | `/:id/toggle` | Toggle completion |

---

## 💾 In-Memory Database (db.js)

### Data Structure
```javascript
{
  id: 1,                          // Unique identifier
  title: "Learn React",           // Todo title
  description: "React basics",    // Optional description
  completed: false,               // Completion status
  createdAt: Date                 // Creation timestamp
}
```

### Default Todos (on startup)
1. Learn React - Start learning React with Vite
2. Learn Express.js - Build REST APIs with Express

---

## 🐛 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Port already in use | Change port in `server.js` and `vite.config.js` |
| CORS error | Ensure backend is running with CORS enabled |
| Cannot fetch todos | Check backend is running on http://localhost:5000 |
| Module not found | Run `npm install` in affected folder |
| Vite won't start | Update Vite: `npm install --save-dev vite@latest` |
| Data lost after restart | Normal - data is in-memory, not persisted |

---

## 📦 Dependencies

### Backend (package.json)
```json
{
  "express": "^4.18.2",
  "cors": "^2.8.5",
  "nodemon": "^3.0.1" (dev)
}
```

### Frontend (package.json)
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "axios": "^1.4.0",
  "vite": "^4.4.5" (dev),
  "@vitejs/plugin-react": "^4.0.0" (dev)
}
```

---

## 🎯 Key Features

✅ Create, Read, Update, Delete todos
✅ Mark todos as complete/incomplete
✅ Edit existing todos
✅ Real-time form validation
✅ Error handling & user feedback
✅ Beautiful responsive UI
✅ In-memory database (no setup required)
✅ REST API with proper status codes
✅ CORS enabled for cross-origin requests

---

## 🔐 Security Notes

- CORS is enabled (allow all origins in development)
- Input validation on both frontend and backend
- No authentication (add if needed)
- No database encryption (add if needed)
- Data is not persisted (add database for production)

---

## 📈 Future Enhancements

- [ ] Database integration (MongoDB, PostgreSQL)
- [ ] User authentication (JWT, OAuth)
- [ ] Todo categories/tags
- [ ] Due dates and reminders
- [ ] Todo search and filtering
- [ ] Dark mode
- [ ] Export todos (PDF, CSV)
- [ ] Collaborative todos (real-time)
- [ ] Mobile app (React Native)

---

## 🎓 Learning Resources

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **Express Docs**: https://expressjs.com
- **Axios Docs**: https://axios-http.com
- **MDN Web Docs**: https://developer.mozilla.org

---

## 📞 Troubleshooting Checklist

Before seeking help, verify:
- [ ] Node.js is installed (`node --version`)
- [ ] Both servers are running
- [ ] No errors in browser console (F12)
- [ ] No errors in terminal
- [ ] Ports 3000 and 5000 are available
- [ ] Dependencies are installed (`node_modules` exists)
- [ ] API base URL is correct in frontend
- [ ] Browser is not cached (Ctrl+Shift+Delete)

---

## 🎉 Ready to Start!

```bash
# Windows
start.bat

# Linux/Mac
./start.sh

# Open browser to http://localhost:3000
```

Happy coding! 🚀
