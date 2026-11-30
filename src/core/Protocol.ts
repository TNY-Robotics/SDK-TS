import WebSocket from 'isomorphic-ws';
import { DataWriter } from './DataWriter';
import { UInt8, UInt16 } from './DataTypes';
import { DataReader } from './DataReader';

/** @brief Protocol message types */
export enum Type {
    /**@brief Request message */
    Request = 1,
    /**@brief Response message */
    Response = 2,
    /**@brief Event message */
    Event = 3,
}

/** @brief Response status codes for protocol messages */
export enum Status {
    /**@brief Everything is OK */
    Ok,
    /**@brief Something's wrong, but we don't know what */
    UnknownError,
    /**@brief The specified module ID is unknown */
    UnknownModule,
    /**@brief The specified action ID is unknown */
    UnknownAction,
    /**@brief The provided arguments are invalid */
    InvalidArgs,
    /**@brief The request is invalid in the current state */
    InvalidState,
    /**@brief The requested resource was not found */
    NotFound,
    /**@brief The operation failed because of an internal problem (memory, hardware, etc.) */
    Failure,
    /**@brief The operation is not implemented */
    NotImplemented,
}
export const StatusStr = [
    'Ok',
    'UnknownError',
    'UnknownModule',
    'UnknownAction',
    'InvalidArgs',
    'InvalidState',
    'NotFound',
    'Failure',
    'NotImplemented',
];

class PendingRequest {
    private resolveCb: (data?: Uint8Array) => void;
    private rejectCb: (err: Error) => void;
    private timeoutId?: NodeJS.Timeout;

    constructor(resolve: (data?: Uint8Array) => void, reject: (err: Error) => void) {
        this.resolveCb = resolve;
        this.rejectCb = reject;

        this.timeoutId = setTimeout(() => {
            this.reject(new Error('Request timed out'));
        }, 2000);
    }

    resolve(data?: Uint8Array) {
        this.resolveCb(data);
        if (this.timeoutId) { clearTimeout(this.timeoutId); }
    }

    reject(err: Error) {
        this.rejectCb(err);
        if (this.timeoutId) { clearTimeout(this.timeoutId); }
    }
}

export class RequestError extends Error {
    constructor(public status: Status) {
        super('Request Error : ' + StatusStr[status as number]);
    }
}

export class Protocol {
    private ws?: WebSocket;
    private _ip: string;
    private _port: number;

    private msg_id_counter: number = 0;

    private pendingRequests: Map<number, PendingRequest> = new Map();

    private generateMsgId(): number {
        if (this.msg_id_counter++ >= 0xFFFF) {
            this.msg_id_counter = 0;
        }
        return this.msg_id_counter;
    }

    /** @brief Generate a message header */
    private generateMessageHeader(moduleId: number, actionId: number, msgId: number, length: number): Uint8Array {
        return new DataWriter()
            .write(new UInt8(Type.Request))
            .write(new UInt16(msgId))
            .write(new UInt8(moduleId))
            .write(new UInt8(actionId))
            .write(new UInt16(length))
            .toBytes();
    }

    private parseMessageHeader(bytes: Uint8Array) {
        if (bytes.length < 7) {
            throw new Error('Invalid message header');
        }

        return {
            // request header props
            type: new UInt8().fromBytes(bytes, 0).value as Type,
            msgId: new UInt16().fromBytes(bytes, 1).value,
            moduleId: new UInt8().fromBytes(bytes, 3).value,
            actionId: new UInt8().fromBytes(bytes, 4).value,
            length: new UInt16().fromBytes(bytes, 5).value,

            // Response header props
            status: new UInt16().fromBytes(bytes, 3).value as Status
        };
    }

    private async onMessage(data: WebSocket.Data) {
        let bytes: Uint8Array;
        if (data instanceof Blob) { // On web platform
            const reader = new FileReader();
            bytes = new Uint8Array(await new Promise<ArrayBuffer>((resolve, reject) => {
                reader.onload = () => { resolve(reader.result as ArrayBuffer); };
                reader.onerror = () => { reject(reader.error); };
                reader.readAsArrayBuffer(data);
            }));
        }
        else if (data instanceof Uint8Array) { // on node platform
            bytes = data;
        }
        else {
            bytes = new Uint8Array(data as ArrayBuffer);
        }
        
        if (bytes.length < 7) {
            console.warn('Received invalid message (length < 8)');
            return;
        }

        const header = this.parseMessageHeader(bytes);

        if (header.type === Type.Response) {
            const pending = this.pendingRequests.get(header.msgId);
            if (pending) {
                if (header.status === Status.Ok) {
                    pending.resolve(bytes.slice(7, header.length + 7));
                }
                else {
                    pending.reject(new RequestError(header.status));
                }
                this.pendingRequests.delete(header.msgId);
            }
            else {
                console.warn(`Received response for unknown msgId ${header.msgId}`);
            }
        }
        else {
            console.warn(`Message type ${header.type} not yet supported`);
        }
    }

    constructor(ip: string, port: number) {
        this._ip = ip;
        this._port = port;
    }

    public get ip() {
        return this._ip;
    }

    public get port() {
        return this._port;
    }

    public async connect() {
        return new Promise<void>((resolve, reject) => {
            this.ws = new WebSocket(`ws://${this._ip}:${this._port}`);
            this.ws.onmessage = (event) => { this.onMessage(event.data); };
            this.ws.onopen = () => { resolve(); };
            this.ws.onerror = (err) => { reject(err); };
        });
    }

    public async disconnect() {
        return new Promise<void>((resolve, reject) => {
            if (!this.ws) {
                resolve();
                return;
            }
            this.ws.onclose = () => { resolve(); };
            this.ws.onerror = (err) => { reject(err); };
            this.ws.close();
        });
    }

    public get connected() {
        return this.ws?.readyState === WebSocket.OPEN;
    }

    public async sendRequest(moduleId: number, actionId: number, data: Uint8Array = new Uint8Array(0)) {
        return new Promise<Uint8Array | void>((resolve, reject) => {
            if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
                return reject(new Error('Not connected'));
            }

            const msgId = this.generateMsgId();
            const header = this.generateMessageHeader(moduleId, actionId, msgId, data.length);
            const message = new Uint8Array(header.length + data.length);
            message.set(header, 0);
            message.set(data, header.length);
            this.ws.send(message);
            this.pendingRequests.set(msgId, new PendingRequest(resolve, reject));
        });
    }
}