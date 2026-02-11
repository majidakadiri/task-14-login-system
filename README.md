# Task 14 - Login System Using LocalStorage

## Project Overview

This project is a frontend-only authentication system built using **HTML, CSS, and JavaScript**.
It demonstrates the basic authentication flow using **LocalStorage** and **SessionStorage** in the browser.

Note: This project is created for learning purposes only. Frontend-only authentication is not secure for real-world applications.

---

## Features

- User Registration Page
- Login Validation
- Store User Credentials in LocalStorage
- Session-based Login using SessionStorage
- Protected Dashboard Page
- Logout Functionality
- Redirect Users Based on Authentication Status

---

## Technologies Used

- HTML
- CSS
- JavaScript
- Browser LocalStorage
- Browser SessionStorage

---

## How It Works

1. User registers with a username and password.
2. The credentials are stored in LocalStorage.
3. During login, entered credentials are compared with stored data.
4. If valid, a login session is created using SessionStorage.
5. The user is redirected to a protected dashboard.
6. Logout clears the session and redirects back to login.
7. Direct access to the dashboard without login is restricted.

---

## Interview Questions & Answers

### 1️ What is Authentication?

Authentication is the process of verifying a user's identity.
It confirms whether the user is who they claim to be, usually through credentials like a username and password.

---

### 2️ Why is Frontend-Only Authentication Insecure?

Frontend-only authentication is insecure because all logic and credentials are stored in the browser (LocalStorage/SessionStorage).

Anyone can:
- Open DevTools
- View stored data
- Modify credentials
- Bypass login validation

Therefore, this method is only suitable for learning or demo purposes and should not be used in real-world applications.

---

### 3️ Difference Between LocalStorage and SessionStorage

| LocalStorage | SessionStorage |
|--------------|----------------|
| Data remains even after closing the browser | Data is cleared when the browser tab is closed |
| Shared across tabs of same origin | Available only in the current tab |
| Used for long-term storage | Used for temporary session data |

In this project:
- LocalStorage is used to store user credentials.
- SessionStorage is used to manage login sessions.

---

### 4️ What is Authorization?

Authorization is the process of determining what resources or pages a user can access after authentication.

Authentication answers: *Who are you?*
Authorization answers: *What are you allowed to access?*

---

### 5️ How Is Authentication Handled in Real Applications?

In real-world applications:

1. User credentials are sent to a backend server.
2. Passwords are stored in hashed form (not plain text).
3. The server verifies the credentials.
4. A secure token (such as JWT) is generated.
5. The token is used to access protected routes.

Security techniques used:
- Password hashing (bcrypt)
- HTTPS
- JWT tokens
- Secure cookies
- Server-side validation

Frontend-only authentication is not secure for production use.

---

## Important Note

This project is built purely for understanding the authentication flow at the frontend level.
In production applications, authentication must always be handled securely on the backend.
