const express = require('express');
const passport = require('passport');
const router = express.Router();
const {
  register, login, getMe, oauthCallback, logout, updateProfile,
  forgotPassword, resetPassword,
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

// Local auth
router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);
router.put('/profile', protect, upload.single('avatar'), updateProfile);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

// Redirect back to login with an error if an OAuth provider isn't configured
const requireStrategy = (name) => (req, res, next) => {
  if (passport._strategy(name)) return next();
  return res.redirect(`${process.env.FRONTEND_URL}/login?error=${name}_not_configured`);
};

// Google OAuth
router.get('/google', requireStrategy('google'), passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get(
  '/google/callback',
  requireStrategy('google'),
  passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/login?error=google` }),
  oauthCallback
);

// GitHub OAuth
router.get('/github', requireStrategy('github'), passport.authenticate('github', { scope: ['user:email'] }));
router.get(
  '/github/callback',
  requireStrategy('github'),
  passport.authenticate('github', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/login?error=github` }),
  oauthCallback
);

module.exports = router;
