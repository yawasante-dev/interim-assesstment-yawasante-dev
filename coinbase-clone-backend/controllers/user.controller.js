// @desc    Get logged-in user's profile
// @route   GET /user/profile
// @access  Private
const getProfile = async (req, res) => {
  // req.user is attached by the protect middleware
  const { _id, name, email, createdAt } = req.user;
  res.status(200).json({
    success: true,
    data: { id: _id, name, email, memberSince: createdAt },
  });
};

module.exports = { getProfile };
