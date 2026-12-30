# Personal Task Manager

A responsive web-based Personal Task Manager developed using React, TypeScript, Vite and Zustand. The application allows users to organise their daily tasks, monitor progress and manage their work through a simple interface.

## 1. Project Information

- **Project:** Personal Task Manager
- **Module:** 5COSC026W – Advanced Client-Side Development
- **Student:** Himanshu Narayan Shrestha
- **Student ID:** w2122002
- **Repository:** https://github.com/sthahimanshu28-creator/task-manager
- **Deployed Application:** https://task-manager-l7jd-git-main-neo-f12c.vercel.app/

## 2. Setup and Installation

### Prerequisites

Before installing the application, make sure you have the following software installed:

- Node.js (LTS version recommended)
- npm (installed with Node.js)
- Git
- Visual Studio Code or another code editor

### Clone the Repository

Open Command Prompt or a terminal and execute:

```bash
git clone https://github.com/sthahimanshu28-creator/task-manager.git
```

Navigate to the project directory:

```bash
cd task-manager
```

### Install Dependencies

Install the required project dependencies:

```bash
npm install
```

## 3. Running the Application

To start the development server, run:

```bash
npm run dev
```

Open the local URL displayed in the terminal, normally:

```text
http://localhost:5173/
```

The application should now be accessible in your web browser.

To run the automated tests:

```bash
npm test
```

To create a production build:

```bash
npm run build
```

## 4. Screenshots of Pages

### 1. Login Page

![Login Page](loginpage.png)

### 2. Dashboard Page

![Dashboard Page](dashboard.png)

### 3. Tasks Page

![Tasks Page](tasks.png)

## 5. Implemented Features

The Personal Task Manager is designed to provide the following functionality:

- **User Login and Logout:** Allows users to access the application through the login interface and log out.
- **Protected Routes:** Restricts access to application pages unless the user is authenticated.
- **Dashboard:** Displays task statistics, including total, completed and pending tasks.
- **Task Management:** Allows users to create, view, edit and delete tasks.
- **Task Priority:** Supports High, Medium and Low priority levels.
- **Task Categories:** Allows tasks to be organised into different categories.
- **Task Completion:** Users can mark tasks as completed or pending.
- **Form Validation:** Validates task information before submission.
- **Search and Filtering:** Helps users find and organise tasks, where implemented.
- **Loading and Error Handling:** Provides feedback while data is loading and when an error occurs.
- **Empty State:** Displays an appropriate message when no tasks are available.
- **State Management:** Uses Zustand to manage task-related application state.
- **Responsive Interface:** Supports different screen sizes, including desktop and mobile devices.
- **Reusable Components:** Uses shared components to maintain consistency and reduce code duplication.

## 6. Git Commit History

Git and GitHub were used throughout the development of the Personal Task Manager to track changes, manage the source code and maintain a development history.

The project was developed and updated through separate commits to document the implementation of different features and improvements.

### Commit History

The complete commit history, including commit messages, dates and changes, can be viewed in the GitHub repository.

**GitHub Commit History:**

https://github.com/sthahimanshu28-creator/task-manager/commits/main/

To view the commit history locally, use:

```bash
git log --oneline
```

To view the commit history with dates and author information, use:

```bash
git log --pretty=format:"%h | %an | %ad | %s" --date=short
```

Each commit represents a specific development change, helping to demonstrate the progress and evolution of the application.

## 7. JSON Data Structure

The application uses a JSON file to provide the initial task data. The file is located at:

```text
public/data/tasks.json
```

The application retrieves the task data using the Fetch API through the task service.

### Example JSON Structure

```json
[
  {
    "id": 1,
    "title": "Complete coursework",
    "description": "Finish the Advanced Client-Side Development coursework.",
    "dueDate": "2026-12-20",
    "priority": "High",
    "category": "University",
    "completed": false
  },
  {
    "id": 2,
    "title": "Learn React",
    "description": "Practise React components and state management.",
    "dueDate": "2026-12-25",
    "priority": "Medium",
    "category": "Learning",
    "completed": false
  }
]
```

### Explanation of JSON Fields

| Field | Data Type | Description |
|---|---|---|
| `id` | Number | Unique identifier for each task. |
| `title` | String | Name or title of the task. |
| `description` | String | Additional information about the task. |
| `dueDate` | String | Deadline of the task in YYYY-MM-DD format. |
| `priority` | String | Task priority: High, Medium or Low. |
| `category` | String | Category to which the task belongs. |
| `completed` | Boolean | Indicates whether the task is completed. |

The JSON data is loaded when the application starts. Zustand is used to manage task state within the application. Task changes are managed through the application state and, where implemented, browser local storage.

## 8. Deployed Application

The application is deployed using Vercel, allowing users to access it through a web browser without running the project locally.

**Live Application URL:**

[Insert your actual GitHub Pages URL here]

**GitHub Repository:**

https://github.com/sthahimanshu28-creator/task-manager

## 9. Project Reflection

Developing the Personal Task Manager has been a valuable learning experience because it allowed me to apply the concepts covered in Advanced Client-Side Development to a practical application. The main objective was to develop a responsive application that allows users to manage their daily tasks while demonstrating my understanding of React, TypeScript and client-side development.

During this project, I gained practical experience in creating reusable React components, managing application state and organising code into separate components, pages, services, stores and types. Using TypeScript helped me understand the importance of defining interfaces and data types to make the application more structured and maintainable. I also learned how Zustand can be used to manage shared application state across different components.

One of the challenges I faced was implementing task management functionality, particularly creating, editing, deleting and updating task completion status while keeping the displayed information consistent. I also experienced difficulties with connecting the JSON data to the application, managing local storage and resolving errors caused by incorrect imports and file paths. I addressed these challenges by reviewing the code, testing individual features and debugging problems step by step.

Another important aspect of this project was designing a responsive user interface. I used CSS to improve the layout, styling and usability of the application across different screen sizes. I also recognised the importance of reusable components, form validation, error handling and providing appropriate feedback to users.

Overall, this coursework improved my confidence in developing front-end applications and strengthened my understanding of component-based architecture, state management and application structure. Although there are additional improvements that could be made, such as integrating a backend database and implementing more advanced authentication, the project has provided a strong foundation for my future development as a software engineer.

## 10. AI Tools Declaration

During the development of this coursework, I used **ChatGPT by OpenAI** as an AI-assisted learning and development tool.

ChatGPT was used to:

- Understand React, TypeScript and component-based development concepts.
- Help identify and troubleshoot programming errors.
- Understand state management using Zustand.
- Assist with reusable component structure and CSS styling.
- Explain application functionality and Git/GitHub workflows.
- Review code and help me understand possible improvements.

AI assistance influenced approximately **[insert your honest estimated percentage or amount of the submitted code]** of the final implementation. I reviewed and adapted the suggested code, tested the application and worked to understand the functionality before including it in the project.

I acknowledge that I am responsible for the submitted work and for understanding, verifying and explaining the code used in this application.
