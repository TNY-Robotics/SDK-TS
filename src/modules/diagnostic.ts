// Auto-generated file. Do not edit.

import { Bool, UInt8 } from '../core/DataTypes';
import { Module } from './Module';

export class DiagnosticModule extends Module {
    public static readonly MODULE_ID = 0x02;

    constructor(protocol: any) {
        super(DiagnosticModule.MODULE_ID, protocol);
    }

    /** Returns if the robot is currently in diagnostic mode. 
     * @returns {boolean} Whether diagnostic mode is enabled. 
     */
    public async isEnabled() {
        return await this.sendAction(0x00,
            [],
            [new Bool()],
        ).then((res: any) => res[0] as boolean);
    }

    /** Reboots the robot in diagnostic mode. 
     */
    public async rebootInDiagnosticMode() {
        return await this.sendAction(0x01,
            [],
            [],
        );
    }

    /** Reboots the robot in normal mode. 
     */
    public async rebootInNormalMode() {
        return await this.sendAction(0x02,
            [],
            [],
        );
    }

    /** Checks the status of the LED module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkLED() {
        return await this.sendAction(0x03,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the I2C module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkI2C() {
        return await this.sendAction(0x04,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Speaker module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkSpeaker() {
        return await this.sendAction(0x05,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Microphone module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkMicrophone() {
        return await this.sendAction(0x06,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Camera module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkCamera() {
        return await this.sendAction(0x07,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Laser module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkLaser() {
        return await this.sendAction(0x08,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the IMU module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkIMU() {
        return await this.sendAction(0x09,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Power module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkPower() {
        return await this.sendAction(0x0A,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Motor Driver module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkMotorDriver() {
        return await this.sendAction(0x0B,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Analog Reader module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkAnalogReader() {
        return await this.sendAction(0x0C,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Control Loop module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkControlLoop() {
        return await this.sendAction(0x0D,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Checks the status of the Decision Loop module. 
     * @returns {number} 0 in case of success, error id otherwise. 
     */
    public async checkDecisionLoop() {
        return await this.sendAction(0x0E,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }
}
