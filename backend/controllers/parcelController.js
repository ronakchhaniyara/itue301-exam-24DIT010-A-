const mongoose = require('mongoose');
const parcelEvents = require('../events/parcelEvents');
const Customer = require('../models/Customer');
const Hub = require('../models/Hub');
const Parcel = require('../models/Parcel');

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

const generateTrackingId = () => {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SP${Date.now()}${randomDigits}`;
};

const createParcel = async (req, res, next) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType } = req.body;

    if (!mongoose.Types.ObjectId.isValid(originHubId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid originHubId.',
      });
    }

    const originHub = await Hub.findById(originHubId);

    if (!originHub || !originHub.isOperational) {
      return res.status(400).json({
        success: false,
        message: 'Origin hub does not exist or is not operational.',
      });
    }

    const parsedWeight = Number(weightKg);
    const charge = Math.round(
      (50 + 20 * parsedWeight) * (serviceType === 'express' ? 1.5 : 1)
    );

    const parcel = await Parcel.create({
      trackingId: generateTrackingId(),
      customerId: req.user.id,
      originHubId: originHub._id,
      destinationCity: destinationCity.trim(),
      weightKg: parsedWeight,
      serviceType,
      charge,
      status: 'booked',
    });

    const customer = await Customer.findById(req.user.id).select('email').lean();
    parcelEvents.emit('parcel-booked', {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      customerEmail: customer ? customer.email : '',
    });

    return res.status(201).json({
      success: true,
      data: parcel,
    });
  } catch (error) {
    return next(error);
  }
};

const getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city');

    return res.status(200).json({
      success: true,
      data: parcels,
    });
  } catch (error) {
    return next(error);
  }
};

const cancelParcel = async (req, res, next) => {
  try {
    const existingParcel = await Parcel.findById(req.params.id);

    if (!existingParcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    if (existingParcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden. You can only cancel your own parcels.',
      });
    }

    if (existingParcel.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Only parcels with status "booked" can be cancelled.',
      });
    }

    const updatedParcel = await Parcel.findOneAndUpdate(
      { _id: req.params.id, customerId: req.user.id, status: 'booked' },
      { $set: { status: 'cancelled' } },
      { returnDocument: 'after' }
    );

    if (!updatedParcel) {
      return res.status(400).json({
        success: false,
        message: 'Parcel status changed concurrently and cannot be cancelled.',
      });
    }

    return res.status(200).json({
      success: true,
      data: updatedParcel,
    });
  } catch (error) {
    return next(error);
  }
};

const updateParcelStatus = async (req, res, next) => {
  try {
    const { status } = req.body || {};

    if (!status || !FLOW.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid target parcel status.',
      });
    }

    const existingParcel = await Parcel.findById(req.params.id);

    if (!existingParcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found.',
      });
    }

    const currentIndex = FLOW.indexOf(existingParcel.status);
    const nextIndex = FLOW.indexOf(status);

    if (
      currentIndex === -1 ||
      currentIndex === FLOW.length - 1 ||
      nextIndex !== currentIndex + 1
    ) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from "${existingParcel.status}" to "${status}".`,
      });
    }

    const updatedParcel = await Parcel.findOneAndUpdate(
      { _id: req.params.id, status: existingParcel.status },
      { $set: { status } },
      { returnDocument: 'after' }
    );

    if (!updatedParcel) {
      return res.status(400).json({
        success: false,
        message: 'Parcel status changed concurrently. Please retry.',
      });
    }

    return res.status(200).json({
      success: true,
      data: updatedParcel,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus,
};
