const { User } = require('../models');

/**
 * Creates a new user record.
 * @param {Object} param0
 * @param {string} param0.fullName
 * @param {string} param0.email
 * @param {string} param0.passwordHash
 * @returns {Promise<Object>} Created user instance
 */
exports.createUser = async ({ fullName, email, passwordHash }) => {
  // Ensure email uniqueness
  const existing = await User.findOne({ where: { email } });
  if (existing) {
    const err = new Error('Email already in use');
    err.status = 400;
    throw err;
  }

  const user = await User.create({ fullName, email, passwordHash });
  return user;
};
