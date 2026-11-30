// Auto-generated file. Do not edit.

import { UInt8, Float32 } from '../core/DataTypes';
import { Module } from './Module';

export class MotorModule extends Module {
    public static readonly MODULE_ID = 0x06;

    constructor(protocol: any) {
        super(MotorModule.MODULE_ID, protocol);
    }

    /** Sets the duty cycle of a motor. 
     * @param joint_id {number} ID of the joint to set the duty cycle for. 
     * @param duty_cycle {number} Duty cycle to set in ms (between 0.0 and 5.0). 
     */
    public async setDutyCycle(joint_id: number, duty_cycle: number) {
        return await this.sendAction(0x00,
            [new UInt8(joint_id), new Float32(duty_cycle)],
            [],
        );
    }

    /** Gets the current duty cycle of a motor. 
     * @param joint_id {number} ID of the joint to get the duty cycle for. 
     * @returns {number} Current duty cycle in ms (between 0.0 and 5.0). 
     */
    public async getDutyCycle(joint_id: number) {
        return await this.sendAction(0x01,
            [new UInt8(joint_id)],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }

    /** Gets the feedback voltage of a motor. 
     * @param joint_id {number} ID of the joint to get the feedback voltage for. 
     * @returns {number} Feedback voltage in volts. 
     */
    public async getFeedbackVoltage(joint_id: number) {
        return await this.sendAction(0x02,
            [new UInt8(joint_id)],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }
}
