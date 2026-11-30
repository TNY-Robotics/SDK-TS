// Auto-generated file. Do not edit.

import * as modules from './modules';
import { Protocol } from './core/Protocol';

export * from './types';
export * from './core/DataTypes';

type TNY360Event = 'connected'|'disconnected';

export class TNY360 {
    private _events: { [K in TNY360Event]: (() => void)[] } = { connected: [], disconnected: [] };

    private _protocol: Protocol;
    private _latency: number = 0;
    private _latency_loop?: NodeJS.Timeout;

    public body: modules.BodyModule;
    public diagnostic: modules.DiagnosticModule;
    public error: modules.ErrorModule;
    public face: modules.FaceModule;
    public i2c: modules.I2cModule;
    public imu: modules.ImuModule;
    public joint: modules.JointModule;
    public leg: modules.LegModule;
    public motor: modules.MotorModule;
    public power: modules.PowerModule;
    public system: modules.SystemModule;
    public wifi: modules.WifiModule;

    private emit(event: TNY360Event) {
        this._events[event].forEach((listener) => listener());
    }

    private async checkProtocolVersion() {
        const SDK_VERSION = {major: 2, minor: 0, patch: 0};
        const ROBOT_VERSION = (await this.system.ping()).protocol_version;
        const sdk_v_nbr = SDK_VERSION.major * 10000 + SDK_VERSION.minor * 100 + SDK_VERSION.patch;
        const robot_v_nbr = ROBOT_VERSION.major * 10000 + ROBOT_VERSION.minor * 100 + ROBOT_VERSION.patch;
        const robot_older = robot_v_nbr < sdk_v_nbr;
        const sdk_older = sdk_v_nbr < robot_v_nbr;
        const has_major_mismatch = SDK_VERSION.major !== ROBOT_VERSION.major;
        const has_minor_mismatch = SDK_VERSION.minor !== ROBOT_VERSION.minor;
        const has_patch_mismatch = SDK_VERSION.patch !== ROBOT_VERSION.patch;
        let message = undefined as string|undefined;
        let messageColor = '\x1b[33m';
        if (has_major_mismatch) {
            if (robot_older) message = `PROTOCOL VERSION MISMATCH: Robot protocol version (${ROBOT_VERSION.major}.${ROBOT_VERSION.minor}.${ROBOT_VERSION.patch}) is older than SDK version (${SDK_VERSION.major}.${SDK_VERSION.minor}.${SDK_VERSION.patch}). Please update the robot's firmware to match the SDK version.`;
            else if (sdk_older) message = `PROTOCOL VERSION MISMATCH: Robot protocol version (${ROBOT_VERSION.major}.${ROBOT_VERSION.minor}.${ROBOT_VERSION.patch}) is newer than SDK version (${SDK_VERSION.major}.${SDK_VERSION.minor}.${SDK_VERSION.patch}). Please update the SDK to match the robot's firmware version.`;
            messageColor = '\x1b[31m';
        }
        else if (has_minor_mismatch) {
            if (robot_older) message = `PROTOCOL VERSION MISMATCH: Robot protocol version (${ROBOT_VERSION.major}.${ROBOT_VERSION.minor}.${ROBOT_VERSION.patch}) is older than SDK version (${SDK_VERSION.major}.${SDK_VERSION.minor}.${SDK_VERSION.patch}). Some features may not be available. Please update the robot's firmware to match the SDK version.`;
            else if (sdk_older) message = `PROTOCOL VERSION MISMATCH: Robot protocol version (${ROBOT_VERSION.major}.${ROBOT_VERSION.minor}.${ROBOT_VERSION.patch}) is newer than SDK version (${SDK_VERSION.major}.${SDK_VERSION.minor}.${SDK_VERSION.patch}). Some features may not be available. Please update the SDK to match the robot's firmware version.`;
        }
        else if (has_patch_mismatch) {
            if (robot_older) message = `PROTOCOL VERSION MISMATCH: Robot protocol version (${ROBOT_VERSION.major}.${ROBOT_VERSION.minor}.${ROBOT_VERSION.patch}) is older than SDK version (${SDK_VERSION.major}.${SDK_VERSION.minor}.${SDK_VERSION.patch}). If you encounter issues, please update the robot's firmware to match the SDK version.`;
            else if (sdk_older) message = `PROTOCOL VERSION MISMATCH: Robot protocol version (${ROBOT_VERSION.major}.${ROBOT_VERSION.minor}.${ROBOT_VERSION.patch}) is newer than SDK version (${SDK_VERSION.major}.${SDK_VERSION.minor}.${SDK_VERSION.patch}). If you encounter issues, please update the SDK to match the robot's firmware version.`;
        }
        if (message) {
            const COLOR_RESET = '\x1b[0m';
            console.warn(`${messageColor}${message}${COLOR_RESET}`);
        }
    }

    constructor(ip: string = '192.168.4.1', port: number = 5621) {
        this._protocol = new Protocol(ip, port);

        this.body = new modules.BodyModule(this._protocol);
        this.diagnostic = new modules.DiagnosticModule(this._protocol);
        this.error = new modules.ErrorModule(this._protocol);
        this.face = new modules.FaceModule(this._protocol);
        this.i2c = new modules.I2cModule(this._protocol);
        this.imu = new modules.ImuModule(this._protocol);
        this.joint = new modules.JointModule(this._protocol);
        this.leg = new modules.LegModule(this._protocol);
        this.motor = new modules.MotorModule(this._protocol);
        this.power = new modules.PowerModule(this._protocol);
        this.system = new modules.SystemModule(this._protocol);
        this.wifi = new modules.WifiModule(this._protocol);
    }

    public async connect() {
        await this._protocol.connect();
        await this.checkProtocolVersion();
        this.emit('connected');
        this._latency_loop = setInterval(async () => {
            const start = Date.now();
            try { await this.system.ping(); } catch (e) {}
            const end = Date.now();
            const latency = end - start;
            if (this._latency === 0) this._latency = latency;
            else this._latency = this._latency * 0.8 + (latency) * 0.2;
        }, 2000);
    }

    public async disconnect() {
        if (this._latency_loop) {
            clearInterval(this._latency_loop);
        }
        await this._protocol.disconnect();
        this.emit('disconnected');
    }

    public on(event: TNY360Event, listener: () => void) {
        this._events[event].push(listener);
        return this;
    }

    public get connected() { return this._protocol.connected; }
    public get ip() { return this._protocol.ip; }
    public get port() { return this._protocol.port; }
    public get latency() { return this._latency; }
}
