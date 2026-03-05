# Setup Guide - Todo MERN Stack Application

## 🎯 Quick Start

### Option 1: Using Startup Scripts (Recommended)

**For Windows:**
Double-click the `start.bat` file in the project root directory.

**For Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

This will automatically start both the backend and frontend servers.

---

## 🔧 Manual Setup (If Scripts Don't Work)

### Step 1: Start Backend Server

1. Open a terminal/command prompt
2. Navigate to the backend folder:
   ```bash
   cd backend
   ```
3. Install dependencies (if not done already):
   ```bash
   npm install
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   You should see:
   ```
   Server is running on http://localhost:5000
   ```

### Step 2: Start Frontend Server (In a new terminal)

1. Open another terminal/command prompt
2. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
3. Install dependencies (if not done already):
   ```bash
   npm install
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   You should see:
   ```
   ➜  Local:   http://localhost:3000/
   ```

### Step 3: Open in Browser

Once both servers are running:
- Open your browser and go to: **http://localhost:3000**
- The app will automatically load with some default todos

---

## ✅ Verify Everything is Working

### Backend Health Check
Open a new tab in your browser and visit:
```
http://localhost:5000/api/health
```
You should see:
```json
{
  "status": "Backend is running"
}
```

### Frontend
You should see the Todo App with:
- "My Todo App" header
- Form to add new todos on the left
- List of todos on the right
- Sample todos already populated

---

## 📝 Common Issues & Solutions

### Issue: "Port 5000 is already in use"

**Solution:** Change the port in `backend/server.js`:
```javascript
const PORT = 5000; // Change to 5001 or another port
```

Then update the API URL in `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = "http://localhost:5001/api"; // Update port
```

### Issue: "Port 3000 is already in use"

**Solution:** Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 3001, // Change to 3001 or another port
}
```

### Issue: "Cannot GET /api/todos"

**Solution:**
1. Verify backend is running on `http://localhost:5000`
2. Check that APIs are being called correctly
3. Look at the browser console for mor details

### Issue: "Module not found" or "Cannot find module"

**Solution:** Reinstall dependencies:
```bash
# For backend
cd backend
rm -rf node_modules package-lock.json
npm install

# For frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: Vite development server won't start

**Solution:** Try installing Vite explicitly:
```bash
cd frontend
npm install --save-dev vite@latest
```

---

## 🔄 API Endpoints Reference

All API endpoints start with `http://localhost:5000/api/todos`

### Get All Todos
```
GET /
```

### Get Single Todo
```
GET /:id
```

### Create Todo
```
POST /
Body: {
  "title": "Learn React",
  "description": "Complete React basics"
}
```

### Update Todo
```
PUT /:id
Body: {
  "title": "Updated title",
  "description": "Updated description"
}
```

### Delete Todo
```
DELETE /:id
```

### Toggle Todo Status
```
PATCH /:id/toggle
```

---

## 🧪 Testing with cURL or Postman

### Create a Todo
```bash
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","description":"Testing API"}'
```

### Get All Todos
```bash
curl http://localhost:5000/api/todos
```

### Toggle Todo (assuming ID is 1)
```bash
curl -X PATCH http://localhost:5000/api/todos/1/toggle
```

### Delete Todo (assuming ID is 1)
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

---

## 📦 Project Structure Reminder

```
openclawtest3/
├── backend/              # Express.js server
│   ├── routes/          # API routes
│   ├── controllers/      # Request handlers
│   ├── db.js            # In-memory database
│   └── server.js        # Main server file
├── frontend/            # React app
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service
│   │   └── App.jsx      # Main component
│   └── index.html       # Entry HTML
├── README.md            # Project documentation
├── start.bat            # Windows startup script
├── start.sh             # Linux/Mac startup script
└── SETUP.md             # This file
```

---

## 🚀 Next Steps

1. **Add More Features:**
   - Filter todos (All, Active, Completed)
   - Search functionality
   - Priority levels
   - Due dates
   - Categories

2. **Improve Styling:**
   - Add animations
   - Dark mode toggle
   - Mobile optimization

3. **Replace In-Memory DB:**
   - Connect to MongoDB
   - Add user authentication
   - Persist data with a real database

4. **Deploy:**
   - Deploy backend to Heroku/Vercel/AWS
   - Deploy frontend to Vercel/Netlify
   - Set up environment variables

---

## 💡 Tips

- Keep both terminals open while developing
- Hot module reloading is enabled, so changes reflect immediately
- Check the browser console for debugging
- Data resets when backend restarts (it's in-memory)
- Disable hardware acceleration in Chrome if Vite development is sluggish

---

## 🆘 Need Help?

1. Check the console for error messages
2. Ensure both servers are running
3. Clear browser cache (Ctrl+Shift+Delete)
4. Restart both servers
5. Check firewall settings if ports are blocked

---

Happy coding! 🎉
