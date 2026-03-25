# Full-Stack To-Do List Application

## Project Description

This project is a full-stack To-Do List application using:

- Backend: Node.js, Express.js, MongoDB (Mongoose)
- Frontend: React.js
- API client: Axios

It supports creating, reading, updating, and deleting tasks.

## Folder Structure

- backend/
  - config/
  - models/
  - controllers/
  - routes/
  - middleware/
- frontend/
  - src/

## Backend Setup

1. Open terminal and go to backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file in backend folder using `.env.example`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/todo_app
   PORT=5000
   ```
4. Start backend server:
   ```bash
   npm run dev
   ```

## Frontend Setup

1. Open another terminal and go to frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file in frontend folder using `.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000/api/tasks
   ```
4. Start frontend:
   ```bash
   npm run dev
   ```

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks?search=keyword` - Search tasks by title
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task title or status
- `DELETE /api/tasks/:id` - Delete task

## Postman Testing

Use Postman to verify all APIs:

1. `GET http://localhost:5000/api/tasks`
2. `POST http://localhost:5000/api/tasks`
   - Body (JSON):
     ```json
     { "title": "Learn Express" }
     ```
3. `PUT http://localhost:5000/api/tasks/<task_id>`
   - Body (JSON):
     ```json
     { "completed": true }
     ```
4. `DELETE http://localhost:5000/api/tasks/<task_id>`

## Environment Variables

Backend (`backend/.env`):

- `MONGO_URI`
- `PORT`

Frontend (`frontend/.env`):

- `VITE_API_URL`

## Challenges Faced

- Keeping backend and frontend folder structures clean and minimal.
- Ensuring frontend state updates immediately after API responses.
- Handling validation and API errors without adding extra features.
- Keeping controller, service, and routes structure modular and clean.
