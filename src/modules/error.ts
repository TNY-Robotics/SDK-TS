// Auto-generated file. Do not edit.

import { UInt16 } from '../core/DataTypes';
import { ErrorEvent } from '../types';
import { DataType__ErrorEvent } from '../custom_data_types';
import { Module } from './Module';

export class ErrorModule extends Module {
    public static readonly MODULE_ID = 0x01;

    constructor(protocol: any) {
        super(ErrorModule.MODULE_ID, protocol);
    }

    /** Gets the number of errors. 
     * @returns {number} The number of errors. 
     */
    public async getErrorCount() {
        return await this.sendAction(0x00,
            [],
            [new UInt16()],
        ).then((res: any) => res[0] as number);
    }

    /** Gets the error event at the specified index. 
     * @param index {number} The index of the error event to retrieve (0 is the most recent event). 
     * @returns {ErrorEvent} The error event at the specified index. 
     */
    public async getErrorEventByIndex(index: number) {
        return await this.sendAction(0x01,
            [new UInt16(index)],
            [new DataType__ErrorEvent()],
        ).then((res: any) => res[0] as ErrorEvent);
    }

    /** Gets the error event with the specified event ID. 
     * @param event_id {number} The event ID of the error event to retrieve. 
     * @returns {ErrorEvent} The error event with the specified event ID. 
     */
    public async getErrorEventById(event_id: number) {
        return await this.sendAction(0x02,
            [new UInt16(event_id)],
            [new DataType__ErrorEvent()],
        ).then((res: any) => res[0] as ErrorEvent);
    }

    /** Clears all error events. 
     */
    public async clearErrorEvents() {
        return await this.sendAction(0x03,
            [],
            [],
        );
    }
}
