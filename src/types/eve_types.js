'use strict';

module.exports = {
  registerWith: function (hap) {
    const { Characteristic, Service, Formats, Perms, Units } = hap;

    // ── EVE Custom Characteristics ───────────────────────────────────────────

    class ResetTotal extends Characteristic {
      static UUID = 'E863F112-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('Reset Total', ResetTotal.UUID);
        this.setProps({
          format: Formats.UINT32,
          unit: Units.SECONDS,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY, Perms.PAIRED_WRITE],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.ResetTotal = ResetTotal;
    Characteristic.ResetTotal.UUID = ResetTotal.UUID;

    class HistoryStatus extends Characteristic {
      static UUID = 'E863F116-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('History Status', HistoryStatus.UUID);
        this.setProps({
          format: Formats.DATA,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY, Perms.PAIRED_WRITE],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.HistoryStatus = HistoryStatus;
    Characteristic.HistoryStatus.UUID = HistoryStatus.UUID;

    class HistoryEntries extends Characteristic {
      static UUID = 'E863F117-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('History Entries', HistoryEntries.UUID);
        this.setProps({
          format: Formats.DATA,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY, Perms.PAIRED_WRITE],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.HistoryEntries = HistoryEntries;
    Characteristic.HistoryEntries.UUID = HistoryEntries.UUID;

    class HistoryRequest extends Characteristic {
      static UUID = 'E863F11C-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('History Request', HistoryRequest.UUID);
        this.setProps({
          format: Formats.DATA,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY, Perms.PAIRED_WRITE],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.HistoryRequest = HistoryRequest;
    Characteristic.HistoryRequest.UUID = HistoryRequest.UUID;

    class SetTime extends Characteristic {
      static UUID = 'E863F121-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('Set Time', SetTime.UUID);
        this.setProps({
          format: Formats.DATA,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY, Perms.PAIRED_WRITE],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.SetTime = SetTime;
    Characteristic.SetTime.UUID = SetTime.UUID;

    class LastActivation extends Characteristic {
      static UUID = 'E863F11A-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('Last Activation', LastActivation.UUID);
        this.setProps({
          format: Formats.UINT32,
          unit: Units.SECONDS,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.LastActivation = LastActivation;
    Characteristic.LastActivation.UUID = LastActivation.UUID;

    class TimesOpened extends Characteristic {
      static UUID = 'E863F129-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('Times Opened', TimesOpened.UUID);
        this.setProps({
          format: Formats.UINT32,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.TimesOpened = TimesOpened;
    Characteristic.TimesOpened.UUID = TimesOpened.UUID;

    class OpenDuration extends Characteristic {
      static UUID = 'E863F118-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('Open Duration', OpenDuration.UUID);
        this.setProps({
          format: Formats.UINT32,
          unit: Units.SECONDS,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY, Perms.PAIRED_WRITE],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.OpenDuration = OpenDuration;
    Characteristic.OpenDuration.UUID = OpenDuration.UUID;

    class ClosedDuration extends Characteristic {
      static UUID = 'E863F119-079E-48FF-8F27-9C2605A29F52';
      constructor() {
        super('Closed Duration', ClosedDuration.UUID);
        this.setProps({
          format: Formats.UINT32,
          unit: Units.SECONDS,
          perms: [Perms.PAIRED_READ, Perms.NOTIFY, Perms.PAIRED_WRITE],
        });
        this.value = this.getDefaultValue();
      }
    }
    Characteristic.ClosedDuration = ClosedDuration;
    Characteristic.ClosedDuration.UUID = ClosedDuration.UUID;

    // ── EVE ContactSensor Service ────────────────────────────────────────────
    class ContactSensorService extends Service {
      static UUID = '00000080-0000-1000-8000-0026BB765291';
      constructor(displayName, subtype) {
        super(displayName, ContactSensorService.UUID, subtype);
        this.addCharacteristic(Characteristic.ContactSensorState);
        this.addOptionalCharacteristic(Characteristic.TimesOpened);
        this.addOptionalCharacteristic(Characteristic.OpenDuration);
        this.addOptionalCharacteristic(Characteristic.ClosedDuration);
        this.addOptionalCharacteristic(Characteristic.LastActivation);
        this.addOptionalCharacteristic(Characteristic.StatusActive);
        this.addOptionalCharacteristic(Characteristic.StatusFault);
        this.addOptionalCharacteristic(Characteristic.StatusTampered);
        this.addOptionalCharacteristic(Characteristic.StatusLowBattery);
        this.addOptionalCharacteristic(Characteristic.Name);
      }
    }
    Service.ContactSensor = ContactSensorService;
    Service.ContactSensor.UUID = ContactSensorService.UUID;
  },
};
