// Auto-generated file. Do not edit.

import { UInt16, Float32 } from '../core/DataTypes';
import { Vec3f, GaitPlanner_GaitConfig } from '../types';
import { DataType__Vec3f, DataType__GaitPlanner_GaitConfig } from '../custom_data_types';
import { Module } from './Module';

export class BodyModule extends Module {
    public static readonly MODULE_ID = 0x03;

    constructor(protocol: any) {
        super(BodyModule.MODULE_ID, protocol);
    }

    /** Sets the enabled state of the body joints. 
     * @param enabled_flag {number} Bitfield representing the enabled state of each joint (see JointId). 
     */
    public async setEnabled(enabled_flag: number) {
        return await this.sendAction(0x00,
            [new UInt16(enabled_flag)],
            [],
        );
    }

    /** Gets the enabled state of the body joints. 
     * @returns {number} Bitfield representing the enabled state of each joint (see JointId). 
     */
    public async getEnabled() {
        return await this.sendAction(0x01,
            [],
            [new UInt16()],
        ).then((res: any) => res[0] as number);
    }

    /** Enables the whole body smoothly, going slowly into stand position. 
     * @returns {number} Estimated time in seconds for the smooth enable to complete. 
     */
    public async enableSmooth() {
        return await this.sendAction(0x02,
            [],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }

    /** Disables the whole body smoothly, going slowly to a rest position before disabling all joints. 
     * @returns {number} Estimated time in seconds for the smooth disable to complete. 
     */
    public async disableSmooth() {
        return await this.sendAction(0x03,
            [],
            [new Float32()],
        ).then((res: any) => res[0] as number);
    }

    /** Sets the target velocity of the robot's body. 
     * @param vel {Vec3f} Target velocity of the body (x[m/s], y[m/s], z[rad/s]). 
     */
    public async setTargetVelocity(vel: Vec3f) {
        return await this.sendAction(0x04,
            [new DataType__Vec3f(vel)],
            [],
        );
    }

    /** Gets the target velocity of the robot's body. 
     * @returns {Vec3f} Target velocity of the body (x[m/s], y[m/s], z[rad/s]). 
     */
    public async getTargetVelocity() {
        return await this.sendAction(0x05,
            [],
            [new DataType__Vec3f()],
        ).then((res: any) => res[0] as Vec3f);
    }

    /** Gets the current velocity of the robot's body (odometry). 
     * @returns {number} X velocity in meters per second. 
     * @returns {number} Y velocity in meters per second. 
     * @returns {number} Rotational velocity around Z axis in radians per second. 
     */
    public async getCurrentVelocity() {
        return await this.sendAction(0x06,
            [],
            [new Float32(), new Float32(), new Float32()],
        ).then((res: any) => ({
            x_ms: res[0] as number,
            y_ms: res[1] as number,
            z_rads: res[2] as number,
        }));
    }

    /** Sets the target posture of the robot's body. 
     * @param pos {Vec3f} position in meters (in ground frame). 
     * @param rot {Vec3f} rotation in radians (Euler XYZ). 
     */
    public async setTargetPosture(pos: Vec3f, rot: Vec3f) {
        return await this.sendAction(0x07,
            [new DataType__Vec3f(pos), new DataType__Vec3f(rot)],
            [],
        );
    }

    /** Gets the target posture of the robot's body. 
     * @returns {Vec3f} position of the body in meters (in ground frame). 
     * @returns {Vec3f} rotation of the body in radians (Euler XYZ). 
     */
    public async getTargetPosture() {
        return await this.sendAction(0x08,
            [],
            [new DataType__Vec3f(), new DataType__Vec3f()],
        ).then((res: any) => ({
            pos: res[0] as Vec3f,
            rot: res[1] as Vec3f,
        }));
    }

    /** Gets the current posture of the robot's body. 
     * @returns {Vec3f} position of the body in meters. 
     * @returns {Vec3f} rotation of the body in radians (Euler XYZ). 
     */
    public async getCurrentPosture() {
        return await this.sendAction(0x09,
            [],
            [new DataType__Vec3f(), new DataType__Vec3f()],
        ).then((res: any) => ({
            pos: res[0] as Vec3f,
            rot: res[1] as Vec3f,
        }));
    }

    /** Sets the gait configuration for body movements. 
     * @param gait_config {GaitPlanner_GaitConfig} The gait configuration to set. 
     */
    public async setGaitConfig(gait_config: GaitPlanner_GaitConfig) {
        return await this.sendAction(0x0A,
            [new DataType__GaitPlanner_GaitConfig(gait_config)],
            [],
        );
    }

    /** Gets the gait configuration for body movements. 
     * @param gait_config {GaitPlanner_GaitConfig} The gait configuration to get. 
     */
    public async getGaitConfig(gait_config: GaitPlanner_GaitConfig) {
        return await this.sendAction(0x0B,
            [new DataType__GaitPlanner_GaitConfig(gait_config)],
            [],
        );
    }
}
