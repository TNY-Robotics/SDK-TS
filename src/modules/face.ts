// Auto-generated file. Do not edit.

import { Face_EyesInfo } from '../types';
import { DataType__Face_EyesInfo } from '../custom_data_types';
import { Module } from './Module';

export class FaceModule extends Module {
    public static readonly MODULE_ID = 0x0B;

    constructor(protocol: any) {
        super(FaceModule.MODULE_ID, protocol);
    }

    /** Sets the current eyes infos for the robot's face. 
     * @param eyes_info {Face_EyesInfo} The eyes infos to set. 
     */
    public async setEyesInfos(eyes_info: Face_EyesInfo) {
        return await this.sendAction(0x00,
            [new DataType__Face_EyesInfo(eyes_info)],
            [],
        );
    }
}
