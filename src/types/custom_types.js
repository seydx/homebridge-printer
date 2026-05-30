'use strict';

module.exports = {
  registerWith: function (hap) {
    const { Characteristic, Formats, Perms } = hap;

    class NetworkState extends Characteristic {
      static UUID = '65ede48d-5d4e-4408-8a6f-feaa57b7320e';
      constructor() {
        super('Connection', NetworkState.UUID);
        this.setProps({
          format: Formats.BOOL,
          perms: [Perms.PAIRED_READ, Perms.PAIRED_WRITE, Perms.NOTIFY],
        });
        this.value = this.getDefaultValue();
      }
    }

    Characteristic.NetworkState = NetworkState;
    Characteristic.NetworkState.UUID = NetworkState.UUID;
  },
};
