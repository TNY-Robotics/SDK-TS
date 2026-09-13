import { Bool, StringType, UInt8, ByteArray, UInt16 } from "../../core/DataTypes";
import { Flag } from "../../core/Protocol";
import { Module } from "./Module";

/** Current state of the WiFiManager. */
export enum WiFiState {
    /** The WiFiManager is initializing. Will transition to Initialized or Error state after initialization. */
    Initializing,
    /** The WiFiManager is ready to be used, no STA or AP configured. */
    Initialized,
    /** The WiFiManager is in an error state. */
    Error,
    /** The WiFiManager is attempting to connect to an AP. Will transition to Connected or ConnectFailed state after attempting to connect. */
    Connecting,
    /** The WiFiManager is connected to an AP. */
    Connected,
    /** The WiFiManager failed to connect to an AP. */
    ConnectFailed,
    /** The WiFiManager is disconnecting from an AP. Will transition to Initialized state after disconnecting. */
    Disconnecting,
    /** The WiFiManager is starting an AP. Will transition to Started or StartFailed state after attempting to start. */
    Starting,
    /** The WiFiManager has started an AP. */
    Started,
    /** The WiFiManager failed to start an AP. */
    StartFailed,
    /** The WiFiManager is stopping an AP. Will transition to Initialized state after stopping. */
    Stopping,
}

/** Current mode of the WiFiManager, deduced from the current state. */
export enum WiFiMode {
    /** The WiFiManager is in Station mode. connecting, connected, or disconnecting from an AP (or in failure state). */
    STA,
    /** The WiFiManager is in Access Point mode. Starting, started, or stopping his AP (or in failure state). */
    AP,
    /** The WiFiManager is in an unknown mode, in case of error or uninitialized state. */
    None
}

export enum APAuthMode {
    OPEN = 0,
    WEP,
    WPA_PSK,
    WPA2_PSK,
    WPA_WPA2_PSK,
    ENTERPRISE,
    WPA2_ENTERPRISE = ENTERPRISE,
    WPA3_PSK,
    WPA2_WPA3_PSK,
    WAPI_PSK,
    OWE,
    WPA3_ENT_192,
    WPA3_EXT_PSK,
    WPA3_EXT_PSK_MIXED_MODE,
    DPP,
    WPA3_ENTERPRISE,
    WPA2_WPA3_ENTERPRISE,
    MAX
}

export interface APDescription {
    /** The SSID of the AP. */
    ssid: string;
    /** The RSSI of the AP. */
    rssi: number;
    /** The encryption type of the AP. */
    APAuthMode: APAuthMode;
}

export class WiFiModule extends Module {
    public static readonly MODULE_ID = 0x10;

    constructor(protocol: any) {
        super(WiFiModule.MODULE_ID, protocol);
    }

    public async connectToAP(ssid: string, password: string, waitResponse = false) {
        return await this.sendAction(0x00, [new StringType(ssid), new StringType(password)], [], waitResponse ? Flag.RequireAck : Flag.None);
    }

    public async disconnectFromAP(waitResponse = false) {
        return await this.sendAction(0x01, [], [], waitResponse ? Flag.RequireAck : Flag.None);
    }

    public async hasStoredAPCredentials() {
        return await this.sendAction(0x02, [], [new Bool()]).then(res => res?.[0] as boolean);
    }

    public async forgetStoredAPCredentials(waitResponse = false) {
        return await this.sendAction(0x03, [], [], waitResponse ? Flag.RequireAck : Flag.None);
    }

    public async startAP(waitResponse = false) {
        return await this.sendAction(0x04, [], [], waitResponse ? Flag.RequireAck : Flag.None);
    }

    public async stopAP(waitResponse = false) {
        return await this.sendAction(0x05, [], [], waitResponse ? Flag.RequireAck : Flag.None);
    }

    public async getState() {
        return await this.sendAction(0x06, [], [new UInt8()]).then(res => res?.[0] as WiFiState);
    }

    public async getMode() {
        return await this.sendAction(0x07, [], [new UInt8()]).then(res => res?.[0] as WiFiMode);
    }

    public async getSSID() {
        return await this.sendAction(0x08, [], [new StringType()]).then(res => res?.[0] as string);
    }

    public async getIPAddr() {
        return await this.sendAction(0x09, [], [new StringType()]).then(res => res?.[0] as string);
    }

    public async getMACAddr() {
        return await this.sendAction(0x0A, [], [new StringType()]).then(res => res?.[0] as string);
    }
    
    public async scanAP() {
        return await this.sendAction(0x0B, [], [new ByteArray()]).then(res => {
            const data = res?.[0];
            const length = new UInt16().fromBytes(data as Uint8Array, 0).value;
            const ap_descriptions: APDescription[] = [];
            const APDescriptionSize = 34; // 32 bytes for SSID, 1 byte for RSSI, 1 byte for APAuthMode
            for (let i = 0; i < length; i++) {
                const offset = 2 + i * APDescriptionSize;
                const ssidBytes = (data as Uint8Array).slice(offset, offset + 32);
                const ssid = new TextDecoder().decode(ssidBytes).replace(/\0/g, ''); // Remove null characters
                const rssi = new UInt8().fromBytes(data as Uint8Array, offset + 32).value;
                const authMode = new UInt8().fromBytes(data as Uint8Array, offset + 33).value as APAuthMode;
                ap_descriptions.push({ ssid, rssi, APAuthMode: authMode });
            }
            return ap_descriptions;
        });
    }
}
