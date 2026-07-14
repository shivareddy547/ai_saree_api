const bcrypt = require('bcrypt');
const authService = require('../services/authService');

/**
 * @api {post} /auth/signup Sign up with email
 * @apiName Signup
 * @apiGroup Auth
 *
 * @apiParam {String} fullName  User's full name.
 * @apiParam {String} email     User's email.
 * @apiParam {String} password  User's password.
 *
 * @apiSuccess {String} message Success message.
 * @apiSuccess {Object} user   Created user (id, fullName, email).
 */
exports.signup = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ error: 'Full name, email and password are required' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await authService.createUser({ fullName, email, passwordHash });

    return res.status(201).json({
      message: 'User created successfully',
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      },
    });
  } catch (err) {
    next(err);
  }
};
