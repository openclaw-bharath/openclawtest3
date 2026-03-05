// In-memory database for todos
let todos = [
  {
    id: 1,
    title: "Learn React",
    description: "Start learning React with Vite",
    isCompleted: false,
    createdAt: new Date(),
  },
  {
    id: 2,
    title: "Learn Express.js",
    description: "Build REST APIs with Express",
    isCompleted: false,
    createdAt: new Date(),
  },
];

let nextId = 3;

// Get all todos
export const getAllTodos = () => {
  return todos;
};

// Get todo by id
export const getTodoById = (id) => {
  return todos.find((todo) => todo.id === parseInt(id));
};

// Create a new todo
export const createTodo = (title, description) => {
  const newTodo = {
    id: nextId++,
    title,
    description,
    isCompleted: false,
    createdAt: new Date(),
  };
  todos.push(newTodo);
  return newTodo;
};

// Update todo
export const updateTodo = (id, updates) => {
  const todo = todos.find((t) => t.id === parseInt(id));
  if (!todo) return null;
  
  Object.assign(todo, updates);
  return todo;
};

// Delete todo
export const deleteTodo = (id) => {
  const index = todos.findIndex((t) => t.id === parseInt(id));
  if (index === -1) return null;
  
  const deletedTodo = todos.splice(index, 1);
  return deletedTodo[0];
};

// Toggle todo completion
export const toggleTodo = (id) => {
  const todo = todos.find((t) => t.id === parseInt(id));
  if (!todo) return null;
  
  todo.isCompleted = !todo.isCompleted;
  return todo;
};
