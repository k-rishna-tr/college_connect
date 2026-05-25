/**
 * Mock Security Middleware (security_middleware_mock.js)
 * 
 * Simplified middleware for running the prototype without setting up JWT keys or complex auth flow.
 */

// Mock User Object
const MOCK_USER = {
    id: 'u_1',
    email: 'student@college.edu',
    full_name: 'Test Student',
    role: 'STUDENT',
    is_verified: true, // Auto-verified for easier testing
    college_name: 'Tech University'
};

const authenticateToken = (req, res, next) => {
    // For prototype, we just inject a mock user if header is present
    // Or even always inject it to make testing easier
    const authHeader = req.headers['authorization'];

    // Allow bypass for login route
    if (req.path === '/api/auth/login') return next();

    // If "Bearer mock_token" is present, allow it.
    // Or just always allow for now.
    req.user = MOCK_USER;

    // Simulate Admin role if specific header is passed
    if (req.headers['x-admin-mode']) {
        req.user.role = 'ADMIN';
    }

    next();
};

const secureHeaders = (req, res, next) => {
    // Simplified Headers
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    next();
};

const apiLimiter = (req, res, next) => next(); // No rate limit for local run

module.exports = {
    authenticateToken,
    secureHeaders,
    apiLimiter
};
