// Auto-generated file. Do not edit.

import { StringType, Bool, UInt8, UInt16, ArrayOf } from '../core/DataTypes';
import { WiFi_State, WiFi_Mode, WiFi_APDescription } from '../types';
import { DataType__WiFi_APDescription } from '../custom_data_types';
import { Module } from './Module';

export class WifiModule extends Module {
    public static readonly MODULE_ID = 0x10;

    constructor(protocol: any) {
        super(WifiModule.MODULE_ID, protocol);
    }

    /** Connects to a Wi-Fi access point with the given SSID and password. 
     * @param ssid {string} The SSID of the access point to connect to. 
     * @param password {string} The password of the access point to connect to. 
     */
    public async ConnectToAP(ssid: string, password: string) {
        return await this.sendAction(0x00,
            [new StringType(ssid), new StringType(password)],
            [],
        );
    }

    /** Disconnects from the currently connected access point. 
     */
    public async DisconnectFromAP() {
        return await this.sendAction(0x01,
            [],
            [],
        );
    }

    /** Returns whether a known access point is stored in the robot's memory. 
     * @returns {boolean} Whether a known access point is stored in the robot's memory 
     */
    public async HasStoredAPCredentials() {
        return await this.sendAction(0x02,
            [],
            [new Bool()],
        ).then((res: any) => res[0] as boolean);
    }

    /** Forgets the stored access point credentials in the robot's memory. 
     */
    public async ForgetStoredAPCredentials() {
        return await this.sendAction(0x03,
            [],
            [],
        );
    }

    /** Starts the robot's access point. 
     */
    public async StartAP() {
        return await this.sendAction(0x04,
            [],
            [],
        );
    }

    /** Stops the robot's access point. 
     */
    public async StopAP() {
        return await this.sendAction(0x05,
            [],
            [],
        );
    }

    /** Returns the current state of the WiFiManager, see WiFiManager::State for more details. 
     * @returns {WiFi_State} Current state of the WiFiManager. 
     */
    public async GetState() {
        return await this.sendAction(0x06,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as WiFi_State);
    }

    /** Returns the current mode of the WiFiManager, see WiFiManager::Mode for more details. 
     * @returns {WiFi_Mode} Current mode of the WiFiManager, deduced from the current state. 
     */
    public async GetMode() {
        return await this.sendAction(0x07,
            [],
            [new UInt8()],
        ).then((res: any) => res[0] as WiFi_Mode);
    }

    /** Returns the SSID of the currently connected WiFi network. 
     * @returns {string} The SSID of the currently connected WiFi network. 
     */
    public async GetSSID() {
        return await this.sendAction(0x08,
            [],
            [new StringType()],
        ).then((res: any) => res[0] as string);
    }

    /** Returns the IP address of the robot on the currently connected WiFi network. 
     * @returns {string} The IP address of the robot. 
     */
    public async GetIPAddr() {
        return await this.sendAction(0x09,
            [],
            [new StringType()],
        ).then((res: any) => res[0] as string);
    }

    /** Returns the MAC address of the robot. 
     * @returns {string} The MAC address of the robot. 
     */
    public async GetMACAddr() {
        return await this.sendAction(0x0A,
            [],
            [new StringType()],
        ).then((res: any) => res[0] as string);
    }

    /** Scans for available Wi-Fi access points and returns them as a list. 
     * @returns {number} The number of access points found. 
     * @returns {WiFi_APDescription[]} An array of WiFi::APDescription structures, each containing the SSID, RSSI, and encryption type of an access point. 
     */
    public async ScanAP() {
        return await this.sendAction(0x0B,
            [],
            [new UInt16(), new ArrayOf<DataType__WiFi_APDescription, WiFi_APDescription>( new DataType__WiFi_APDescription() )],
        ).then((res: any) => ({
            nb_aps: res[0] as number,
            aps: res[1] as WiFi_APDescription[],
        }));
    }
}
