// Auto-generated file. Do not edit.

import { UInt8, Bool, Byte, ArrayOf } from '../core/DataTypes';
import { Module } from './Module';

export class I2cModule extends Module {
    public static readonly MODULE_ID = 0x0E;

    constructor(protocol: any) {
        super(I2cModule.MODULE_ID, protocol);
    }

    /** Pings an I2C device at the specified address to check if it is present on the bus. 
     * @param address {number} I2C address of the device to ping. 
     * @returns {boolean} Whether a device responded at the specified address. 
     */
    public async pingDevice(address: number) {
        return await this.sendAction(0x00,
            [new UInt8(address)],
            [new Bool()],
        ).then((res: any) => res[0] as boolean);
    }

    /** Writes a sequence of bytes to a register of an I2C device. 
     * @param address {number} I2C address of the device to write to. 
     * @param reg_address {number} Register address to write to. 
     * @param length {number} Number of bytes to write. 
     * @param data {number[]} Data bytes to write to the register. 
     */
    public async writeRegisters(address: number, reg_address: number, length: number, data: number[]) {
        return await this.sendAction(0x01,
            [new UInt8(address), new UInt8(reg_address), new UInt8(length), ...Array.from(data, item => new Byte(item))],
            [],
        );
    }

    /** Reads a sequence of bytes from a register of an I2C device. 
     * @param address {number} I2C address of the device to read from. 
     * @param reg_address {number} Register address to read from. 
     * @param length {number} Number of bytes to read. 
     * @returns {number} Read data bytes (of specified length). 
     */
    public async readRegisters(address: number, reg_address: number, length: number) {
        return await this.sendAction(0x02,
            [new UInt8(address), new UInt8(reg_address), new UInt8(length)],
            [new ArrayOf<Byte, number>( new Byte() )],
        ).then((res: any) => res[0] as number[]);
    }
}
