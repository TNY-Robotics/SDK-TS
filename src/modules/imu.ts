// Auto-generated file. Do not edit.

import { UInt8, ArrayOf, Byte } from '../core/DataTypes';
import { Vec3f, Quatf } from '../types';
import { DataType__Vec3f, DataType__Quatf } from '../custom_data_types';
import { Module } from './Module';

export class ImuModule extends Module {
    public static readonly MODULE_ID = 0x07;

    constructor(protocol: any) {
        super(ImuModule.MODULE_ID, protocol);
    }

    /** Gets the current acceleration vector from the IMU. 
     * @returns {Vec3f} Acceleration vector in m/s^2 (x, y, z). 
     */
    public async getAcceleration() {
        return await this.sendAction(0x00,
            [],
            [new DataType__Vec3f()],
        ).then((res: any) => res[0] as Vec3f);
    }

    /** Gets the current angular velocity vector from the IMU. 
     * @returns {Vec3f} Angular velocity vector in rad/s (x, y, z). 
     */
    public async getAngularVelocity() {
        return await this.sendAction(0x01,
            [],
            [new DataType__Vec3f()],
        ).then((res: any) => res[0] as Vec3f);
    }

    /** Gets the current down vector of the robot. 
     * @returns {Vec3f} Down vector in body frame. 
     */
    public async getDownVector() {
        return await this.sendAction(0x02,
            [],
            [new DataType__Vec3f()],
        ).then((res: any) => res[0] as Vec3f);
    }

    /** Gets the current orientation of the robot as a rotation quaternion. 
     * @returns {Quatf} Rotation quaternion representing the robot's orientation (world frame). 
     */
    public async getOrientation() {
        return await this.sendAction(0x03,
            [],
            [new DataType__Quatf()],
        ).then((res: any) => res[0] as Quatf);
    }

    /** Gets the current calibration state of the IMU. 
     * @returns {number} Calibration state (0 = not calibrated, 1 = calibrating, 2 = calibrated). 
     */
    public async getCalibrationState() {
        return await this.sendAction(0x04,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Gets the current calibration data of the IMU. 
     * @returns {number} Calibration data blob (format TBD). 
     */
    public async getCalibrationData() {
        return await this.sendAction(0x05,
            [],
            [new ArrayOf<Byte, number>( new Byte() )],
        ).then((res: any) => res[0] as number[]);
    }

    /** Sets the calibration data of the IMU. 
     * @param data {number[]} Calibration data blob (format TBD). 
     */
    public async setCalibrationData(data: number[]) {
        return await this.sendAction(0x06,
            [...Array.from(data, item => new Byte(item))],
            [],
        );
    }

    /** Deletes the current calibration data of the IMU. 
     */
    public async deleteCalibrationData() {
        return await this.sendAction(0x07,
            [],
            [],
        );
    }

    /** Starts the calibration process for the IMU. 
     */
    public async startCalibration() {
        return await this.sendAction(0x08,
            [],
            [],
        );
    }

    /** Stops the calibration process for the IMU. 
     */
    public async stopCalibration() {
        return await this.sendAction(0x09,
            [],
            [],
        );
    }
}
