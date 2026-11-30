// Auto-generated file. Do not edit.

import { Float32 } from '../core/DataTypes';
import { Module } from './Module';

export class PowerModule extends Module {
    public static readonly MODULE_ID = 0x08;

    constructor(protocol: any) {
        super(PowerModule.MODULE_ID, protocol);
    }

    /** Gets the current voltage of the robot. 
     * @returns {number} Current voltage in volts. 
     */
    public async getVoltage() {
        return await this.sendAction(0x00,
            [],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }

    /** Gets the current current of the robot. 
     * @returns {number} Current current in amps. 
     */
    public async getCurrent() {
        return await this.sendAction(0x01,
            [],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }

    /** Gets the current power consumption of the robot. 
     * @returns {number} Current power consumption in watts. 
     */
    public async getPower() {
        return await this.sendAction(0x02,
            [],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }
}
