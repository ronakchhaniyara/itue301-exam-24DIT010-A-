const cache = require('../config/cache');
const Hub = require('../models/Hub');

const HUBS_CACHE_KEY = 'hubs:all';

const getHubs = async (req, res, next) => {
  try {
    const cachedHubs = cache.get(HUBS_CACHE_KEY);

    if (cachedHubs !== undefined) {
      res.set('X-Cache', 'HIT');
      return res.status(200).json({
        success: true,
        data: cachedHubs,
      });
    }

    const hubs = await Hub.find().sort({ name: 1 }).lean();
    cache.set(HUBS_CACHE_KEY, hubs, 60);

    res.set('X-Cache', 'MISS');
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

    cache.del(HUBS_CACHE_KEY);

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
