# My Todo App

A simple full-stack todo list. You can add, view, mark as done, and delete tasks. Tasks are saved in MongoDB.

## Live Links

- Frontend: http://16.178.189.89
- API: http://16.178.189.89/api/tasks

## Tech Stack

- Backend: Node.js, Express, Mongoose
- Database: MongoDB Atlas
- Frontend: HTML, CSS, JavaScript (fetch)
- Deployment: AWS EC2 (Ubuntu), Nginx, PM2

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task (body: `{ "title": "..." }`) |
| PUT | /api/tasks/:id | Update a task (body: `{ "done": true }`) |
| DELETE | /api/tasks/:id | Delete a task |

## Run Locally

1. Clone the repo:
   `git clone https://github.com/lyyne168/my-js-project.git`
2. Install the API packages:
   `cd my-js-project/api` then `npm install`
3. Create `api/.env` with:
4. Start the API: `npm run dev`
5. Open `frontend/index.html` with Live Server. For local testing, change line 1 of `frontend/app.js` to `http://localhost:3000/api/tasks`.