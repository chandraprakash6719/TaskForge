# TaskForge – Full-Stack Task Management Application

A modern, full-stack task management application designed to help individuals and teams organize tasks, track progress, manage projects, and collaborate efficiently.

**Live Demo:** https://task-forge-lac.vercel.app/

## Application Preview

### Dashboard
### My Tasks

### Calendar
### Team Management

![TaskForge Team Management](screenshots/team.png)

![TaskForge Calendar](screenshots/calendar.png)

![TaskForge My Tasks](screenshots/tasks.png)

![TaskForge Dashboard](screenshots/dashboard.png)



**GitHub Repository:** https://github.com/chandraprakash6719/TaskForge

## Features

- **Authentication:** User registration, login, logout, and protected routes.
- **Task Management:** Create, edit, complete, delete, search, filter, and sort tasks.
- **Dashboard:** Track total tasks, completed tasks, pending tasks, and progress.
- **Calendar:** View tasks by date and manage schedules.
- **Team Management:** Add, edit, search, and manage team members.
- **Notifications:** View and manage application notifications.
- **Activity Log:** Track important activities.
- **Analytics:** Monitor task and productivity information.
- **Theme Customization:** Switch between dark and light modes.
- **Responsive Design:** Works across desktop, tablet, and mobile devices.
- **Persistent Storage:** Store application data using MongoDB.

## Tech Stack

**Frontend**
- React 19
- Vite
- React Router
- Axios
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

**Deployment**
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

## Project Structure

```text
TaskForge/
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/chandraprakash6719/TaskForge.git
cd TaskForge
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Configure any additional authentication and email service secrets required by your backend.

**Important:** Never upload your actual `.env` file or secret keys to GitHub.

### 5. Start the Backend

```bash
cd server
npm run dev
```

### 6. Start the Frontend

In another terminal:

```bash
cd client
npm run dev
```

Open the local development URL displayed by Vite, usually:

```text
http://localhost:5173
```

## Production Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

**Live Application:** https://task-forge-lac.vercel.app/

## Future Improvements

- Real-time team collaboration
- Drag-and-drop task management
- Advanced project reporting
- File attachments
- Role-based access enhancements

## Author

**Chandra Prakash**

Full-Stack Developer

GitHub: [@chandraprakash6719](https://github.com/chandraprakash6719)

---

If you find this project useful, consider giving the repository a star!