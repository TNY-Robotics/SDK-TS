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
