// Auto-generated file. Do not edit.

import { UInt8, Bool, Float32, ArrayOf } from '../core/DataTypes';
import { JointConfig, JointCalibration_CalibrationState, JointCalibration_CalibrationData } from '../types';
import { DataType__JointConfig, DataType__JointCalibration_CalibrationState, DataType__JointCalibration_CalibrationData } from '../custom_data_types';
import { Module } from './Module';

export class JointModule extends Module {
    public static readonly MODULE_ID = 0x05;

    constructor(protocol: any) {
        super(JointModule.MODULE_ID, protocol);
    }

    /** Sets the enabled state of a joint. 
     * @param joint_id {number} ID of the joint to set the enabled state for. 
     * @param enabled {boolean} Whether to enable (true) or disable (false) the joint. 
     */
    public async setEnabled(joint_id: number, enabled: boolean) {
        return await this.sendAction(0x00,
            [new UInt8(joint_id), new Bool(enabled)],
            [],
        );
    }

    /** Gets the enabled state of a joint. 
     * @param joint_id {number} ID of the joint to get the enabled state for. 
     * @returns {boolean} Whether the joint is currently enabled. 
     */
    public async getEnabled(joint_id: number) {
        return await this.sendAction(0x01,
            [new UInt8(joint_id)],
            [new Bool()],
        ).then((res: any) => res[0] as boolean);
    }

    /** Sets the target angle of a joint. 
     * @param joint_id {number} ID of the joint to set the target angle for. 
     * @param angle {number} Target angle in radians. 
     */
    public async setTargetAngle(joint_id: number, angle: number) {
        return await this.sendAction(0x02,
            [new UInt8(joint_id), new Float32(angle)],
            [],
        );
    }

    /** Gets the target angle of a joint. 
     * @param joint_id {number} ID of the joint to get the target angle for. 
     * @returns {number} Target angle in radians. 
     */
    public async getTargetAngle(joint_id: number) {
        return await this.sendAction(0x03,
            [new UInt8(joint_id)],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }

    /** Gets the current angle of a joint. 
     * @param joint_id {number} ID of the joint to get the current angle for. 
     * @returns {number} current angle in radians. 
     */
    public async getCurrentAngle(joint_id: number) {
        return await this.sendAction(0x04,
            [new UInt8(joint_id)],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }

    /** Gets the configuration of a joint. 
     * @param joint_id {number} ID of the joint to get the configuration for. 
     * @returns {JointConfig} Configuration of the joint. 
     */
    public async getConfig(joint_id: number) {
        return await this.sendAction(0x05,
            [new UInt8(joint_id)],
            [new DataType__JointConfig()],
        ).then((res: any) => res[0] as JointConfig);
    }

    /** Sets the target angles of all joints at once. 
     * @param angles {number[]} Target angles for all joints in radians (order: see Joint::Id enum). 
     */
    public async setTargetAngles(angles: number[]) {
        return await this.sendAction(0x06,
            [...Array.from(angles, item => new Float32(item))],
            [],
        );
    }

    /** Gets the target angles of all joints at once. 
     * @returns {number} Target angles for all joints in radians (order: see Joint::Id enum). 
     */
    public async getTargetAngles() {
        return await this.sendAction(0x07,
            [],
            [new ArrayOf<Float32, number>( new Float32() )],
        ).then((res: any) => res[0] as number[]);
    }

    /** Gets the feedback angles of all joints at once. 
     * @returns {number} Feedback angles for all joints in radians (order: see Joint::Id enum). 
     */
    public async getCurrentAngles() {
        return await this.sendAction(0x08,
            [],
            [new ArrayOf<Float32, number>( new Float32() )],
        ).then((res: any) => res[0] as number[]);
    }

    /** Get the current calibration state of a joint. 
     * @param joint_id {number} ID of the joint to get the calibration state for. 
     * @returns {JointCalibration_CalibrationState} Current calibration state of the joint. 
     */
    public async getCalibrationState(joint_id: number) {
        return await this.sendAction(0x09,
            [new UInt8(joint_id)],
            [new DataType__JointCalibration_CalibrationState()],
        ).then((res: any) => res[0] as JointCalibration_CalibrationState);
    }

    /** Get the calibration data of a joint. 
     * @param joint_id {number} ID of the joint to get the calibration data for. 
     * @returns {JointCalibration_CalibrationData} Calibration data of the joint. 
     */
    public async getCalibrationData(joint_id: number) {
        return await this.sendAction(0x0A,
            [new UInt8(joint_id)],
            [new DataType__JointCalibration_CalibrationData()],
        ).then((res: any) => res[0] as JointCalibration_CalibrationData);
    }

    /** Set the calibration data of a joint (NOTE : For manual calibration only). 
     * @param joint_id {number} ID of the joint to set the calibration data for. 
     * @param data {JointCalibration_CalibrationData} The new calibration data for the joint. 
     */
    public async setCalibrationData(joint_id: number, data: JointCalibration_CalibrationData) {
        return await this.sendAction(0x0B,
            [new UInt8(joint_id), new DataType__JointCalibration_CalibrationData(data)],
            [],
        );
    }

    /** Delete the calibration data of a joint. 
     * @param joint_id {number} ID of the joint to delete the calibration data for. 
     */
    public async deleteCalibrationData(joint_id: number) {
        return await this.sendAction(0x0C,
            [new UInt8(joint_id)],
            [],
        );
    }

    /** Start the calibration process for a joint (NOTE : Use getCalibrationState to follow the progress). 
     * @param joint_id {number} ID of the joint to start the calibration process for. 
     */
    public async startCalibration(joint_id: number) {
        return await this.sendAction(0x0D,
            [new UInt8(joint_id)],
            [],
        );
    }

    /** Stop any ongoing calibration process for a joint 
     */
    public async stopCalibration() {
        return await this.sendAction(0x0E,
            [],
            [],
        );
    }
}
