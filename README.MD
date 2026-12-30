# Group Chat Application

A simple group chat application built with Node.js and Express. Users can join a shared chat using a unique username, send messages, and receive new messages automatically without refreshing the page.

## Learning Objective

The main objective of this project was to practice and strengthen my backend development skills by building a full-stack web application.

Throughout this project, I focused on understanding how the frontend and backend communicate, how to organize an Express application, and how to manage users, sessions, and messages.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend framework for handling routes, middleware, and HTTP requests.
- **EJS** – Template engine for rendering dynamic HTML.
- **CSS** – Application styling and responsive layout.
- **JavaScript** – Frontend interactions and asynchronous communication using Fetch API.
- **express-session** – Session management.
- **Git & GitHub** – Version control and project management.

## Project Structure

The project follows a modular structure to separate responsibilities and keep the code organized.

```text
project/
├── controllers/
├── data/
├── middlewares/
├── models/
├── public/
│   ├── scripts/
│   │   ├── components/
│   │   └── utils/
│   └── styles/
├── routes/
├── utils/
├── views/
│   └── pages/
├── app.js
└── package.json
```

- **controllers/** – Handle incoming requests and coordinate application logic.
- **models/** – Manage users and messages, including their validation and data operations.
- **routes/** – Define application endpoints.
- **middlewares/** – Handle authentication and request protection.
- **views/** – Contain EJS templates.
- **public/** – Store frontend assets, including JavaScript and CSS.
- **utils/** – Contain reusable utility functions.
- **data/** – Store application data.

## Learnings and Possible Improvements

### Key Learnings

During this project, I gained practical experience with:

- Building and organizing a backend application using Express.js.
- Implementing RESTful routes and separating controllers, models, and middleware.
- Managing user sessions with `express-session`.
- Understanding how browser sessions and cookies work.
- Implementing server-side validation and error handling.
- Working with asynchronous JavaScript and the Fetch API.
- Sending and receiving JSON data between the frontend and backend.
- Implementing polling to retrieve new messages without refreshing the page.
- Preventing duplicate messages and handling message synchronization between multiple clients.
- Using Git branches and feature-based development to organize my workflow.

### Possible Improvements

Although the application is functional, there are several ways it could be expanded:

- **Database Integration:** Replace in-memory storage with a database such as PostgreSQL to persist users and messages.
- **WebSockets:** Replace polling with WebSockets for more efficient real-time communication.
- **User Authentication:** Implement password-based authentication and improve account security.
- **Logout Functionality:** Allow users to explicitly terminate their sessions.
- **Online User Indicators:** Display which users are currently connected.
- **Private Messaging:** Support individual conversations between users.
- **Message Management:** Allow users to edit or delete their messages.

These improvements could be implemented in future versions of the project.