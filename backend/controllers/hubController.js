const Hub = require('../models/Hub');

const getHubs = async (req, res, next) => {
  try {
    const hubs = await Hub.find().sort({ name: 1 });
    return res.status(200).json({
      success: true,
      data: hubs,
    });
  } catch (error) {
    return next(error);
  }
};

const toggleHubOperational = async (req, res, next) => {
  try {
    const hub = await Hub.findById(req.params.id);

    if (!hub) {
      return res.status(404).json({
        success: false,
        message: 'Hub not found.',
      });
    }

    hub.isOperational = !hub.isOperational;
    const updatedHub = await hub.save();

    return res.status(200).json({
      success: true,
      data: updatedHub,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getHubs,
  toggleHubOperational,
};
