// server.js
// Dedicated demo for implementing API security standards (CORS).

const express = require('express');
const cors = require('cors'); 
const app = express();
// Using a different default port for this project
const PORT = process.env.PORT || 5000; 

// --- 1. Define Whitelist/Allowed Origins ---
const ALLOWED_ORIGINS = [
    'http://localhost:3000', // Common dev environment
    'https://client-ui.com', // Simulate a secure, deployed client
];

// --- 2. Custom CORS Configuration Object ---
const customCorsOptions = {
    // Function to check if the request origin is permitted
    origin: (origin, callback) => {
        // Allows requests with no origin (like mobile/cURL)
        if (!origin || ALLOWED_ORIGINS.includes(origin)) {
            callback(null, true);
        } else {
            // Rejects the request
            callback(new Error('CORS Policy Blocked: Origin not authorized.'));
        }
    },
    // Essential security headers/methods
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // Allows cookies/auth headers to be sent
    optionsSuccessStatus: 204 // Standard for preflight success
};

// --- 3. Apply CORS Middleware ---
app.use(cors(customCorsOptions));

// --- 4. Simple Endpoint ---
app.get('/data', (req, res) => {
    // This data will only be served to clients matching the ALLOWED_ORIGINS list.
    res.json({ message: "Secure data served successfully." });
});

// --- 5. Global Error Handler (for CORS block) ---
app.use((err, req, res, next) => {
    if (err.message.includes('CORS Policy Blocked')) {
        return res.status(403).json({ error: "Access Forbidden: Check your Origin." });
    }
    next(err);
});

app.listen(PORT, () => console.log(`CORS Demo Server running on port ${PORT}`));
