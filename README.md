# TODO MERN Stack Application

A complete MERN (MongoDB, Express, React, Node.js) stack todo application with an in-memory database. Build with **React Vite** for the frontend and **Express.js** for the backend.

## 📋 Features

- ✅ Create, Read, Update, Delete (CRUD) todos
- ✅ Mark todos as complete/incomplete
- ✅ Edit existing todos
- ✅ Beautiful responsive UI with Vite + React
- ✅ REST API with Express.js
- ✅ In-memory database (no external database required)
- ✅ Axios for API communication
- ✅ Error handling and validation

## 📁 Project Structure

```
openclawtest3/
├── backend/
│   ├── controllers/
│   │   └── todoController.js
│   ├── routes/
│   │   └── todos.js
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── TodoForm.jsx
    │   │   ├── TodoForm.css
    │   │   ├── TodoItem.jsx
    │   │   ├── TodoItem.css
    │   │   ├── TodoList.jsx
    │   │   └── TodoList.css
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── public/
    ├── vite.config.js
    ├── index.html
    ├── package.json
    └── .gitignore
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The app will open on `http://localhost:3000`

## 📚 API Endpoints

All endpoints are prefixed with `/api/todos`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Get all todos |
| GET | `/:id` | Get a specific todo |
| POST | `/` | Create a new todo |
| PUT | `/:id` | Update a todo |
| DELETE | `/:id` | Delete a todo |
| PATCH | `/:id/toggle` | Toggle todo completion status |

### Example Requests

**Create a Todo:**
```bash
POST http://localhost:5000/api/todos
Content-Type: application/json

{
  "title": "Learn React",
  "description": "Complete React fundamentals"
}
```

**Get All Todos:**
```bash
GET http://localhost:5000/api/todos
```

**Toggle Todo:**
```bash
PATCH http://localhost:5000/api/todos/1/toggle
```

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **CSS3** - Styling

### Backend
- **Express.js** - Web framework
- **Node.js** - Runtime environment
- **CORS** - Cross-Origin Resource Sharing
- **In-memory Array** - Data storage

## 🎨 Features

### Frontend Components
- **TodoForm** - Form to add and edit todos
- **TodoList** - Display list of todos with statistics
- **TodoItem** - Individual todo item with action buttons
- **App** - Main component managing state and API calls

### Backend Structure
- **db.js** - In-memory database functions
- **todoController.js** - Request handlers for todo operations
- **routes/todos.js** - Route definitions
- **server.js** - Express server setup

## 📝 Usage

1. **Add a Todo**: Type in the form and click "Add Todo"
2. **Edit a Todo**: Click the "Edit" button on any todo
3. **Complete a Todo**: Click the checkbox to mark as complete
4. **Delete a Todo**: Click the "Delete" button to remove a todo

## ⚙️ Configuration

### Backend Port
Edit `backend/server.js` to change the port:
```javascript
const PORT = 5000; // Change this
```

### Frontend Port
Edit `frontend/vite.config.js` to change the port:
```javascript
server: {
  port: 3000, // Change this
}
```

### API Base URL
Edit `frontend/src/services/api.js` to change the API URL:
```javascript
const API_BASE_URL = "http://localhost:5000/api"; // Change this
```

## 🔒 Notes

- The database is stored in memory, so data will be lost when the server restarts
- CORS is enabled for frontend-backend communication
- Both servers need to run simultaneously
- Each backend restart resets all todos to default data

## 📦 Building for Production

### Frontend
```bash
cd frontend
npm run build
```
This creates a `dist` folder with optimized production build.

### Backend
The backend is ready for production as-is. You can deploy it to any Node.js hosting service.

## 🐛 Troubleshooting

**CORS Error:**
- Make sure both frontend and backend are running
- Backend should be on `http://localhost:5000`
- Frontend should be on `http://localhost:3000`

**Cannot fetch todos:**
- Check if backend server is running
- Verify API base URL in `frontend/src/services/api.js`

**Port already in use:**
- Change the port in config or kill the process using the port

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, create a feature branch, and submit a pull request.

## 📧 Support

For issues and questions, please open an issue in the repository.

---

Happy coding! 🎉
