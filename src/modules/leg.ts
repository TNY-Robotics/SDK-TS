// Auto-generated file. Do not edit.

import { UInt8, Float32, Bool } from '../core/DataTypes';
import { Vec3f } from '../types';
import { DataType__Vec3f } from '../custom_data_types';
import { Module } from './Module';

export class LegModule extends Module {
    public static readonly MODULE_ID = 0x04;

    constructor(protocol: any) {
        super(LegModule.MODULE_ID, protocol);
    }

    /** Sets the enabled state of the joints in a leg. 
     * @param leg_id {number} ID of the leg to set the enabled state for. 
     * @param enabled_flag {number} Bitfield representing the enabled state of each joint (bit 0 = hip, bit 1 = knee, bit 2 = ankle). 
     */
    public async setEnabled(leg_id: number, enabled_flag: number) {
        return await this.sendAction(0x00,
            [new UInt8(leg_id), new UInt8(enabled_flag)],
            [],
        );
    }

    /** Gets the enabled state of the joints in a leg. 
     * @param leg_id {number} ID of the leg to get the enabled state for. 
     * @returns {number} Bitfield representing the enabled state of each joint (bit 0 = hip, bit 1 = knee, bit 2 = ankle). 
     */
    public async getEnabled(leg_id: number) {
        return await this.sendAction(0x01,
            [new UInt8(leg_id)],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Sets the target position of a leg. 
     * @param leg_id {number} ID of the leg to set the position for. 
     * @param x_m {number} X coordinate of the target position in meters. 
     * @param y_m {number} Y coordinate of the target position in meters. 
     * @param z_m {number} Z coordinate of the target position in meters. 
     */
    public async setTargetPosition(leg_id: number, x_m: number, y_m: number, z_m: number) {
        return await this.sendAction(0x02,
            [new UInt8(leg_id), new Float32(x_m), new Float32(y_m), new Float32(z_m)],
            [],
        );
    }

    /** Gets the target position of a leg. 
     * @param leg_id {number} ID of the leg to get the target position for. 
     * @returns {Vec3f} Target position of the leg in meters. 
     */
    public async getTargetPosition(leg_id: number) {
        return await this.sendAction(0x03,
            [new UInt8(leg_id)],
            [new DataType__Vec3f()],
        ).then((res: any) => res[0] as Vec3f);
    }

    /** Gets the current position of a leg. 
     * @param leg_id {number} ID of the leg to get the current position for. 
     * @returns {Vec3f} Current position of the leg in meters. 
     */
    public async getCurrentPosition(leg_id: number) {
        return await this.sendAction(0x04,
            [new UInt8(leg_id)],
            [new DataType__Vec3f()],
        ).then((res: any) => res[0] as Vec3f);
    }

    /** Gets whether a leg is currently grounded. 
     * @param leg_id {number} ID of the leg to get the grounded state for. 
     * @returns {boolean} Whether the leg is currently grounded. 
     */
    public async getGrounded(leg_id: number) {
        return await this.sendAction(0x05,
            [new UInt8(leg_id)],
            [new Bool()],
        ).then((res: any) => res[0] as boolean);
    }

    /** Gets the voltage of the ground sensor for a leg. 
     * @param leg_id {number} ID of the leg to get the ground sensor voltage for. 
     * @returns {number} The voltage of the ground sensor in volts. 
     */
    public async getGroundSensorVoltage(leg_id: number) {
        return await this.sendAction(0x06,
            [new UInt8(leg_id)],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }
}
