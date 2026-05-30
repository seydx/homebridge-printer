/**
 * v1.0
 *
 * @url https://github.com/SeydX/homebridge-printer
 * @author SeydX <seyd55@outlook.de>
 *
 **/

'use strict';

module.exports = (api) => {
  const PrinterPlatform = require('./src/platform.js')(api);
  api.registerPlatform('PrinterPlatform', PrinterPlatform);
};
