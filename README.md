# TaskNest — Task Management Application

A full-stack task management web application that helps users organize, track, and manage their daily tasks through a clean and responsive interface.

TaskNest allows users to create an account, securely log in, and manage their personal task lists. Tasks can be created, viewed, searched, edited, marked as complete, and deleted.

## Features

- **User Authentication** — Register an account, log in, and log out.
- **Task Creation** — Add new tasks to your task list.
- **Task Management** — View, edit, complete, and delete tasks.
- **Search Functionality** — Find tasks more easily.
- **Persistent Storage** — Task data is stored in the database and remains available after refreshing the page.
- **Responsive Interface** — A user interface designed to work across different screen sizes.
- **Form Validation** — Validate user input to help prevent invalid submissions.
- **Error Handling** — Handle application errors and unsuccessful requests.
- **API Integration** — Connect the React frontend to the Django REST API.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| CSS3 | Styling and responsive design |
| Fetch API | Communication with the backend |
| React Router | Frontend navigation |
| Python | Backend programming |
| Django | Backend framework |
| Django REST Framework | REST API development |
| SQLite | Database |
| Git & GitHub | Version control and source code hosting |

## Project Structure

```text
TaskNest_FullStack_Project/
├── backend/
│   ├── manage.py
│   └── ...
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
├── screenshots/
├── README.md
└── .gitignore
```


## Getting Started

Follow these steps to run TaskNest locally.

### Prerequisites

Make sure you have installed:

- Python 3
- Node.js and npm

### 1. Clone the Repository

```bash
git clone https://github.com/farhannn-b/TaskNest.git
cd TaskNest
```

### 2. Set Up the Backend

Open a terminal in the project directory and run:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```bash
pip install -r requirements.txt
```

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

The backend will normally be available at `http://127.0.0.1:8000/`.

### 3. Set Up the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal to access TaskNest in your browser.

### 4. Start Using TaskNest

1. Register a new account.
2. Log in with your credentials.
3. Create and manage your tasks.
4. Search for tasks, edit their details, or mark them as complete.
5. Delete tasks you no longer need.
6. Refresh the page to verify that saved tasks persist.

## Screenshots

Screenshots provided in a separate folder.

## Learning Objectives

This project demonstrates the implementation of a full-stack web application using a React frontend and a Django REST Framework backend. It brings together frontend routing, API communication, user authentication, database operations, form validation, error handling, and version control in one application.

## Author

**Muhammad Farhan**
**Fatima Ahmad**

GitHub: [farhannn-b](https://github.com/farhannn-b)


