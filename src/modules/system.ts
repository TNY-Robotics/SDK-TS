// Auto-generated file. Do not edit.

import { Float32, UInt8 } from '../core/DataTypes';
import { Version, CPUUsage, RAMUsage, Log_LineInfo, ControlMode } from '../types';
import { DataType__Version, DataType__CPUUsage, DataType__RAMUsage, DataType__Log_LineInfo } from '../custom_data_types';
import { Module } from './Module';

export class SystemModule extends Module {
    public static readonly MODULE_ID = 0x00;

    constructor(protocol: any) {
        super(SystemModule.MODULE_ID, protocol);
    }

    /** Pings the robot to check connection status. 
     * @returns {Version} Protocol version (major, minor, patch). 
     * @returns {Version} Firmware version (major, minor, patch). 
     */
    public async ping() {
        return await this.sendAction(0x00,
            [],
            [new DataType__Version(), new DataType__Version()],
        ).then((res: any) => ({
            protocol_version: res[0] as Version,
            firmware_version: res[1] as Version,
        }));
    }

    /** Gets system statistics including temperature, CPU usage, and RAM usage. 
     * @returns {number} Current temperature in Celsius. 
     * @returns {CPUUsage} Current CPU usage statistics. 
     * @returns {RAMUsage} Current RAM usage statistics. 
     */
    public async getStatistics() {
        return await this.sendAction(0x01,
            [],
            [new Float32(), new DataType__CPUUsage(), new DataType__RAMUsage()],
        ).then((res: any) => ({
            temp_c: res[0] as number,
            cpu_usage: res[1] as CPUUsage,
            ram_usage: res[2] as RAMUsage,
        }));
    }

    /** Reboots the robot. 
     */
    public async reboot() {
        return await this.sendAction(0x02,
            [],
            [],
        );
    }

    /** Gets the number of log lines. 
     * @returns {number} Number of log lines. 
     */
    public async getNbLogLines() {
        return await this.sendAction(0x03,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as number);
    }

    /** Gets a specific log line by index. 
     * @param index {number} Index of the log line to retrieve (0-based). 
     * @returns {Log_LineInfo} Log line structure (see Log::LineInfo). 
     */
    public async getLogLine(index: number) {
        return await this.sendAction(0x04,
            [new UInt8(index)],
            [new DataType__Log_LineInfo()],
        ).then((res: any) => res[0] as Log_LineInfo);
    }

    /** Set the control mode of the robot (e.g., body, leg, joint, motor). 
     * @param mode {ControlMode} Control mode to set for the robot. 
     */
    public async setControlMode(mode: ControlMode) {
        return await this.sendAction(0x05,
            [new UInt8(mode)],
            [],
        );
    }

    /** Gets the current control mode of the robot. 
     * @returns {ControlMode} The current control mode of the robot. 
     */
    public async getControlMode() {
        return await this.sendAction(0x06,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as ControlMode);
    }
}
