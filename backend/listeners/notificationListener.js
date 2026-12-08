const parcelEvents = require('../events/parcelEvents');

let registered = false;

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const registerNotificationListeners = () => {
  if (registered) return;
  registered = true;

  parcelEvents.on('parcel-booked', async (payload) => {
    const { trackingId, destinationCity, customerEmail } = payload || {};
    try {
      console.log(
        `[NOTIFY] start ${new Date().toISOString()} trackingId=${trackingId} destination=${destinationCity} email=${customerEmail}`
      );
      await delay(2000);
      console.log(
        `[NOTIFY] done ${new Date().toISOString()} trackingId=${trackingId}`
      );
    } catch (error) {
      console.error(`[NOTIFY] error trackingId=${trackingId}: ${error.message}`);
    }
  });
};

module.exports = registerNotificationListeners;
