# API Security Configuration Demo (Node.js/CORS)

## 🌟 Overview
This minimal project demonstrates essential API security principles, specifically **CORS (Cross-Origin Resource Sharing)** configuration using Node.js and Express.js. As a Senior Developer, defining and enforcing these security standards is crucial for production APIs.

This validates my ability to configure secure API infrastructures, complementing my knowledge of security protocols like **OAuth** and **CSRF** handling (as mentioned in my profile).

## 🛠 Competencies Demonstrated
* **CORS Implementation:** Defining and enforcing a strict whitelist of allowed origins.
* **Middleware Configuration:** Proper setup of middleware in an Express environment.
* **Security Headers:** Explicitly setting required headers (`methods`, `credentials`) for modern web clients.
* **Robust Error Handling:** Demonstrating how to gracefully block unauthorized requests.

## 🚀 How to Run
1.  Clone the repository.
2.  Install dependencies: `npm install express cors`
3.  Run the server: `node server.js`
4.  **Testing (Success):** You would use a client running on `http://localhost:3000` to access the data.
5.  **Testing (Failure):** A client from any other origin will receive a `403 Access Forbidden` error, enforced by the custom CORS policy.