// Auto-generated file. Do not edit.

import { DataType } from './core/DataTypes';
import { DataReader } from './core/DataReader';
import { DataWriter } from './core/DataWriter';

import { UInt32, UInt16, UInt8, Float32, Int32, StringType, Bool, Char, Int8 } from './core/DataTypes';
import { ErrorEvent, ErrorSeverity, Vec3f, Vec3i, Vec2f, Vec2i, Quatf, Transformf, Log_LineInfo, Log_Level, CPUUsage, RAMUsage, IMU_CalibrationData, JointCalibration_CalibrationState, JointCalibration_CalibrationStateFlag, JointCalibration_CalibrationData, GaitPlanner_GaitConfig, GaitPlanner_GaitType, Version, WiFi_APDescription, WiFi_APAuthMode, JointConfig, Face_EyesInfo } from './types';

/** @brief DataType__ErrorEvent 
 * @details Represents the data type for ErrorEvent. 
 */
export class DataType__ErrorEvent implements DataType {
    public readonly value: ErrorEvent;

    constructor(value?: ErrorEvent) {
        this.value = value ?? {
            timestampMs: 0,
            eventId: 0,
            module: 0,
            subsystem: 0,
            code: 0,
            severity: ErrorSeverity.Trace,
            payloadSize: 0,
            payload: [] as number[],
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new UInt32(this.value.timestampMs).size();
        totalSize += new UInt16(this.value.eventId).size();
        totalSize += new UInt8(this.value.module).size();
        totalSize += new UInt8(this.value.subsystem).size();
        totalSize += new UInt8(this.value.code).size();
        totalSize += new UInt8(this.value.severity).size();
        totalSize += new UInt8(this.value.payloadSize).size();
        totalSize += this.value.payload.length * new UInt8().size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new UInt32(this.value.timestampMs));
        writer.write(new UInt16(this.value.eventId));
        writer.write(new UInt8(this.value.module));
        writer.write(new UInt8(this.value.subsystem));
        writer.write(new UInt8(this.value.code));
        writer.write(new UInt8(this.value.severity));
        writer.write(new UInt8(this.value.payloadSize));
        this.value.payload.forEach(item => writer.write(new UInt8(item)));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__ErrorEvent {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: ErrorEvent = {
            timestampMs: reader.read(new UInt32()).value,
            eventId: reader.read(new UInt16()).value,
            module: reader.read(new UInt8()).value,
            subsystem: reader.read(new UInt8()).value,
            code: reader.read(new UInt8()).value,
            severity: reader.read(new UInt8()).value,
            payloadSize: reader.read(new UInt8()).value,
            payload: Array.from({ length: 32 }, () => reader.read(new UInt8()).value),
        };
        return new DataType__ErrorEvent(value);
    }
}

/** @brief DataType__Vec3f 
 * @details Represents the data type for Vec3f. 
 */
export class DataType__Vec3f implements DataType {
    public readonly value: Vec3f;

    constructor(value?: Vec3f) {
        this.value = value ?? {
            x: 0,
            y: 0,
            z: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Float32(this.value.x).size();
        totalSize += new Float32(this.value.y).size();
        totalSize += new Float32(this.value.z).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Float32(this.value.x));
        writer.write(new Float32(this.value.y));
        writer.write(new Float32(this.value.z));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Vec3f {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Vec3f = {
            x: reader.read(new Float32()).value,
            y: reader.read(new Float32()).value,
            z: reader.read(new Float32()).value,
        };
        return new DataType__Vec3f(value);
    }
}

/** @brief DataType__Vec3i 
 * @details Represents the data type for Vec3i. 
 */
export class DataType__Vec3i implements DataType {
    public readonly value: Vec3i;

    constructor(value?: Vec3i) {
        this.value = value ?? {
            x: 0,
            y: 0,
            z: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Int32(this.value.x).size();
        totalSize += new Int32(this.value.y).size();
        totalSize += new Int32(this.value.z).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Int32(this.value.x));
        writer.write(new Int32(this.value.y));
        writer.write(new Int32(this.value.z));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Vec3i {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Vec3i = {
            x: reader.read(new Int32()).value,
            y: reader.read(new Int32()).value,
            z: reader.read(new Int32()).value,
        };
        return new DataType__Vec3i(value);
    }
}

/** @brief DataType__Vec2f 
 * @details Represents the data type for Vec2f. 
 */
export class DataType__Vec2f implements DataType {
    public readonly value: Vec2f;

    constructor(value?: Vec2f) {
        this.value = value ?? {
            x: 0,
            y: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Float32(this.value.x).size();
        totalSize += new Float32(this.value.y).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Float32(this.value.x));
        writer.write(new Float32(this.value.y));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Vec2f {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Vec2f = {
            x: reader.read(new Float32()).value,
            y: reader.read(new Float32()).value,
        };
        return new DataType__Vec2f(value);
    }
}

/** @brief DataType__Vec2i 
 * @details Represents the data type for Vec2i. 
 */
export class DataType__Vec2i implements DataType {
    public readonly value: Vec2i;

    constructor(value?: Vec2i) {
        this.value = value ?? {
            x: 0,
            y: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Int32(this.value.x).size();
        totalSize += new Int32(this.value.y).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Int32(this.value.x));
        writer.write(new Int32(this.value.y));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Vec2i {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Vec2i = {
            x: reader.read(new Int32()).value,
            y: reader.read(new Int32()).value,
        };
        return new DataType__Vec2i(value);
    }
}

/** @brief DataType__Quatf 
 * @details Represents the data type for Quatf. 
 */
export class DataType__Quatf implements DataType {
    public readonly value: Quatf;

    constructor(value?: Quatf) {
        this.value = value ?? {
            x: 0,
            y: 0,
            z: 0,
            w: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Float32(this.value.x).size();
        totalSize += new Float32(this.value.y).size();
        totalSize += new Float32(this.value.z).size();
        totalSize += new Float32(this.value.w).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Float32(this.value.x));
        writer.write(new Float32(this.value.y));
        writer.write(new Float32(this.value.z));
        writer.write(new Float32(this.value.w));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Quatf {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Quatf = {
            x: reader.read(new Float32()).value,
            y: reader.read(new Float32()).value,
            z: reader.read(new Float32()).value,
            w: reader.read(new Float32()).value,
        };
        return new DataType__Quatf(value);
    }
}

/** @brief DataType__Transformf 
 * @details Represents the data type for Transformf. 
 */
export class DataType__Transformf implements DataType {
    public readonly value: Transformf;

    constructor(value?: Transformf) {
        this.value = value ?? {
            position: {
                x: 0,
                y: 0,
                z: 0,
            },
            rotation: {
                x: 0,
                y: 0,
                z: 0,
                w: 0,
            },
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new DataType__Vec3f(this.value.position).size();
        totalSize += new DataType__Quatf(this.value.rotation).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new DataType__Vec3f(this.value.position));
        writer.write(new DataType__Quatf(this.value.rotation));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Transformf {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Transformf = {
            position: reader.read(new DataType__Vec3f()).value,
            rotation: reader.read(new DataType__Quatf()).value,
        };
        return new DataType__Transformf(value);
    }
}

/** @brief DataType__Log_LineInfo 
 * @details Represents the data type for Log::LineInfo. 
 */
export class DataType__Log_LineInfo implements DataType {
    public readonly value: Log_LineInfo;

    constructor(value?: Log_LineInfo) {
        this.value = value ?? {
            timestampMs: 0,
            level: Log_Level.Info,
            indent: 0,
            tag: '',
            message: '',
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new UInt32(this.value.timestampMs).size();
        totalSize += new UInt8(this.value.level).size();
        totalSize += new UInt8(this.value.indent).size();
        totalSize += new StringType(this.value.tag).size();
        totalSize += new StringType(this.value.message).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new UInt32(this.value.timestampMs));
        writer.write(new UInt8(this.value.level));
        writer.write(new UInt8(this.value.indent));
        writer.write(new StringType(this.value.tag));
        writer.write(new StringType(this.value.message));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Log_LineInfo {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Log_LineInfo = {
            timestampMs: reader.read(new UInt32()).value,
            level: reader.read(new UInt8()).value,
            indent: reader.read(new UInt8()).value,
            tag: reader.read(new StringType()).value,
            message: reader.read(new StringType()).value,
        };
        return new DataType__Log_LineInfo(value);
    }
}

/** @brief DataType__CPUUsage 
 * @details Represents the data type for CPUUsage. 
 */
export class DataType__CPUUsage implements DataType {
    public readonly value: CPUUsage;

    constructor(value?: CPUUsage) {
        this.value = value ?? {
            core0: 0,
            core1: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Float32(this.value.core0).size();
        totalSize += new Float32(this.value.core1).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Float32(this.value.core0));
        writer.write(new Float32(this.value.core1));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__CPUUsage {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: CPUUsage = {
            core0: reader.read(new Float32()).value,
            core1: reader.read(new Float32()).value,
        };
        return new DataType__CPUUsage(value);
    }
}

/** @brief DataType__RAMUsage 
 * @details Represents the data type for RAMUsage. 
 */
export class DataType__RAMUsage implements DataType {
    public readonly value: RAMUsage;

    constructor(value?: RAMUsage) {
        this.value = value ?? {
            internal_total: 0,
            internal_used: 0,
            psram_total: 0,
            psram_used: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new UInt32(this.value.internal_total).size();
        totalSize += new UInt32(this.value.internal_used).size();
        totalSize += new UInt32(this.value.psram_total).size();
        totalSize += new UInt32(this.value.psram_used).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new UInt32(this.value.internal_total));
        writer.write(new UInt32(this.value.internal_used));
        writer.write(new UInt32(this.value.psram_total));
        writer.write(new UInt32(this.value.psram_used));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__RAMUsage {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: RAMUsage = {
            internal_total: reader.read(new UInt32()).value,
            internal_used: reader.read(new UInt32()).value,
            psram_total: reader.read(new UInt32()).value,
            psram_used: reader.read(new UInt32()).value,
        };
        return new DataType__RAMUsage(value);
    }
}

/** @brief DataType__IMU_CalibrationData 
 * @details Represents the data type for IMU::CalibrationData. 
 */
export class DataType__IMU_CalibrationData implements DataType {
    public readonly value: IMU_CalibrationData;

    constructor(value?: IMU_CalibrationData) {
        this.value = value ?? {
            gyro_bias: {
                x: 0,
                y: 0,
                z: 0,
            },
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new DataType__Vec3f(this.value.gyro_bias).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new DataType__Vec3f(this.value.gyro_bias));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__IMU_CalibrationData {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: IMU_CalibrationData = {
            gyro_bias: reader.read(new DataType__Vec3f()).value,
        };
        return new DataType__IMU_CalibrationData(value);
    }
}

/** @brief DataType__JointCalibration_CalibrationState 
 * @details Represents the data type for JointCalibration::CalibrationState. 
 */
export class DataType__JointCalibration_CalibrationState implements DataType {
    public readonly value: JointCalibration_CalibrationState;

    constructor(value?: JointCalibration_CalibrationState) {
        this.value = value ?? {
            flag: JointCalibration_CalibrationStateFlag.UNCALIBRATED,
            progress: 0,
            error_id: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new UInt8(this.value.flag).size();
        totalSize += new Float32(this.value.progress).size();
        totalSize += new UInt16(this.value.error_id).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new UInt8(this.value.flag));
        writer.write(new Float32(this.value.progress));
        writer.write(new UInt16(this.value.error_id));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__JointCalibration_CalibrationState {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: JointCalibration_CalibrationState = {
            flag: reader.read(new UInt8()).value,
            progress: reader.read(new Float32()).value,
            error_id: reader.read(new UInt16()).value,
        };
        return new DataType__JointCalibration_CalibrationState(value);
    }
}

/** @brief DataType__JointCalibration_CalibrationData 
 * @details Represents the data type for JointCalibration::CalibrationData. 
 */
export class DataType__JointCalibration_CalibrationData implements DataType {
    public readonly value: JointCalibration_CalibrationData;

    constructor(value?: JointCalibration_CalibrationData) {
        this.value = value ?? {
            dc_min: 0,
            dc_max: 0,
            dc_deadband: 0,
            fb_min: 0,
            fb_max: 0,
            fb_noise: 0,
            fb_latency_ms: 0,
            fb_inverted: false,
            max_speed: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Float32(this.value.dc_min).size();
        totalSize += new Float32(this.value.dc_max).size();
        totalSize += new Float32(this.value.dc_deadband).size();
        totalSize += new Float32(this.value.fb_min).size();
        totalSize += new Float32(this.value.fb_max).size();
        totalSize += new Float32(this.value.fb_noise).size();
        totalSize += new Float32(this.value.fb_latency_ms).size();
        totalSize += new Bool(this.value.fb_inverted).size();
        totalSize += new Float32(this.value.max_speed).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Float32(this.value.dc_min));
        writer.write(new Float32(this.value.dc_max));
        writer.write(new Float32(this.value.dc_deadband));
        writer.write(new Float32(this.value.fb_min));
        writer.write(new Float32(this.value.fb_max));
        writer.write(new Float32(this.value.fb_noise));
        writer.write(new Float32(this.value.fb_latency_ms));
        writer.write(new Bool(this.value.fb_inverted));
        writer.write(new Float32(this.value.max_speed));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__JointCalibration_CalibrationData {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: JointCalibration_CalibrationData = {
            dc_min: reader.read(new Float32()).value,
            dc_max: reader.read(new Float32()).value,
            dc_deadband: reader.read(new Float32()).value,
            fb_min: reader.read(new Float32()).value,
            fb_max: reader.read(new Float32()).value,
            fb_noise: reader.read(new Float32()).value,
            fb_latency_ms: reader.read(new Float32()).value,
            fb_inverted: reader.read(new Bool()).value,
            max_speed: reader.read(new Float32()).value,
        };
        return new DataType__JointCalibration_CalibrationData(value);
    }
}

/** @brief DataType__GaitPlanner_GaitConfig 
 * @details Represents the data type for GaitPlanner::GaitConfig. 
 */
export class DataType__GaitPlanner_GaitConfig implements DataType {
    public readonly value: GaitPlanner_GaitConfig;

    constructor(value?: GaitPlanner_GaitConfig) {
        this.value = value ?? {
            step_freq_hz: 0,
            duty_factor: 0,
            step_height_m: 0,
            stance_depth_m: 0,
            leg_spread_m: {
                x: 0,
                y: 0,
            },
            gait_type: GaitPlanner_GaitType.Creep,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Float32(this.value.step_freq_hz).size();
        totalSize += new Float32(this.value.duty_factor).size();
        totalSize += new Float32(this.value.step_height_m).size();
        totalSize += new Float32(this.value.stance_depth_m).size();
        totalSize += new DataType__Vec2f(this.value.leg_spread_m).size();
        totalSize += new UInt8(this.value.gait_type).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Float32(this.value.step_freq_hz));
        writer.write(new Float32(this.value.duty_factor));
        writer.write(new Float32(this.value.step_height_m));
        writer.write(new Float32(this.value.stance_depth_m));
        writer.write(new DataType__Vec2f(this.value.leg_spread_m));
        writer.write(new UInt8(this.value.gait_type));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__GaitPlanner_GaitConfig {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: GaitPlanner_GaitConfig = {
            step_freq_hz: reader.read(new Float32()).value,
            duty_factor: reader.read(new Float32()).value,
            step_height_m: reader.read(new Float32()).value,
            stance_depth_m: reader.read(new Float32()).value,
            leg_spread_m: reader.read(new DataType__Vec2f()).value,
            gait_type: reader.read(new UInt8()).value,
        };
        return new DataType__GaitPlanner_GaitConfig(value);
    }
}

/** @brief DataType__Version 
 * @details Represents the data type for Version. 
 */
export class DataType__Version implements DataType {
    public readonly value: Version;

    constructor(value?: Version) {
        this.value = value ?? {
            major: 0,
            minor: 0,
            patch: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new UInt8(this.value.major).size();
        totalSize += new UInt8(this.value.minor).size();
        totalSize += new UInt8(this.value.patch).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new UInt8(this.value.major));
        writer.write(new UInt8(this.value.minor));
        writer.write(new UInt8(this.value.patch));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Version {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Version = {
            major: reader.read(new UInt8()).value,
            minor: reader.read(new UInt8()).value,
            patch: reader.read(new UInt8()).value,
        };
        return new DataType__Version(value);
    }
}

/** @brief DataType__WiFi_APDescription 
 * @details Represents the data type for WiFi::APDescription. 
 */
export class DataType__WiFi_APDescription implements DataType {
    public readonly value: WiFi_APDescription;

    constructor(value?: WiFi_APDescription) {
        this.value = value ?? {
            ssid: [] as string[],
            rssi: 0,
            authmode: WiFi_APAuthMode.OPEN,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += this.value.ssid.length * new Char().size();
        totalSize += new Int8(this.value.rssi).size();
        totalSize += new UInt8(this.value.authmode).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        this.value.ssid.forEach(item => writer.write(new Char(item)));
        writer.write(new Int8(this.value.rssi));
        writer.write(new UInt8(this.value.authmode));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__WiFi_APDescription {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: WiFi_APDescription = {
            ssid: Array.from({ length: 32 }, () => reader.read(new Char()).value),
            rssi: reader.read(new Int8()).value,
            authmode: reader.read(new UInt8()).value,
        };
        return new DataType__WiFi_APDescription(value);
    }
}

/** @brief DataType__JointConfig 
 * @details Represents the data type for JointConfig. 
 */
export class DataType__JointConfig implements DataType {
    public readonly value: JointConfig;

    constructor(value?: JointConfig) {
        this.value = value ?? {
            motor_driver_index: 0,
            analog_reader_index: 0,
            min_angle_rad: 0,
            max_angle_rad: 0,
            is_inverted: false,
            has_feedback: false,
            has_mechanical_stops: false,
            min_stop_rad: 0,
            max_stop_rad: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Int32(this.value.motor_driver_index).size();
        totalSize += new Int32(this.value.analog_reader_index).size();
        totalSize += new Float32(this.value.min_angle_rad).size();
        totalSize += new Float32(this.value.max_angle_rad).size();
        totalSize += new Bool(this.value.is_inverted).size();
        totalSize += new Bool(this.value.has_feedback).size();
        totalSize += new Bool(this.value.has_mechanical_stops).size();
        totalSize += new Float32(this.value.min_stop_rad).size();
        totalSize += new Float32(this.value.max_stop_rad).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Int32(this.value.motor_driver_index));
        writer.write(new Int32(this.value.analog_reader_index));
        writer.write(new Float32(this.value.min_angle_rad));
        writer.write(new Float32(this.value.max_angle_rad));
        writer.write(new Bool(this.value.is_inverted));
        writer.write(new Bool(this.value.has_feedback));
        writer.write(new Bool(this.value.has_mechanical_stops));
        writer.write(new Float32(this.value.min_stop_rad));
        writer.write(new Float32(this.value.max_stop_rad));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__JointConfig {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: JointConfig = {
            motor_driver_index: reader.read(new Int32()).value,
            analog_reader_index: reader.read(new Int32()).value,
            min_angle_rad: reader.read(new Float32()).value,
            max_angle_rad: reader.read(new Float32()).value,
            is_inverted: reader.read(new Bool()).value,
            has_feedback: reader.read(new Bool()).value,
            has_mechanical_stops: reader.read(new Bool()).value,
            min_stop_rad: reader.read(new Float32()).value,
            max_stop_rad: reader.read(new Float32()).value,
        };
        return new DataType__JointConfig(value);
    }
}

/** @brief DataType__Face_EyesInfo 
 * @details Represents the data type for Face::EyesInfo. 
 */
export class DataType__Face_EyesInfo implements DataType {
    public readonly value: Face_EyesInfo;

    constructor(value?: Face_EyesInfo) {
        this.value = value ?? {
            look_x: 0,
            look_y: 0,
            skew: 0,
            size: 0,
            open_left: 0,
            open_right: 0,
            lid_in_left: 0,
            lid_in_right: 0,
            lid_out_left: 0,
            lid_out_right: 0,
            lid_bottom_left: 0,
            lid_bottom_right: 0,
        }
    }

    size(): number {
        let totalSize = 0;
        totalSize += new Float32(this.value.look_x).size();
        totalSize += new Float32(this.value.look_y).size();
        totalSize += new Float32(this.value.skew).size();
        totalSize += new Float32(this.value.size).size();
        totalSize += new Float32(this.value.open_left).size();
        totalSize += new Float32(this.value.open_right).size();
        totalSize += new Float32(this.value.lid_in_left).size();
        totalSize += new Float32(this.value.lid_in_right).size();
        totalSize += new Float32(this.value.lid_out_left).size();
        totalSize += new Float32(this.value.lid_out_right).size();
        totalSize += new Float32(this.value.lid_bottom_left).size();
        totalSize += new Float32(this.value.lid_bottom_right).size();
        return totalSize;
    }

    toBytes(): Uint8Array {
        const writer = new DataWriter();
        writer.write(new Float32(this.value.look_x));
        writer.write(new Float32(this.value.look_y));
        writer.write(new Float32(this.value.skew));
        writer.write(new Float32(this.value.size));
        writer.write(new Float32(this.value.open_left));
        writer.write(new Float32(this.value.open_right));
        writer.write(new Float32(this.value.lid_in_left));
        writer.write(new Float32(this.value.lid_in_right));
        writer.write(new Float32(this.value.lid_out_left));
        writer.write(new Float32(this.value.lid_out_right));
        writer.write(new Float32(this.value.lid_bottom_left));
        writer.write(new Float32(this.value.lid_bottom_right));
        return writer.toBytes();
    }

    fromBytes(array: Uint8Array, offset: number): DataType__Face_EyesInfo {
        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));
        const value: Face_EyesInfo = {
            look_x: reader.read(new Float32()).value,
            look_y: reader.read(new Float32()).value,
            skew: reader.read(new Float32()).value,
            size: reader.read(new Float32()).value,
            open_left: reader.read(new Float32()).value,
            open_right: reader.read(new Float32()).value,
            lid_in_left: reader.read(new Float32()).value,
            lid_in_right: reader.read(new Float32()).value,
            lid_out_left: reader.read(new Float32()).value,
            lid_out_right: reader.read(new Float32()).value,
            lid_bottom_left: reader.read(new Float32()).value,
            lid_bottom_right: reader.read(new Float32()).value,
        };
        return new DataType__Face_EyesInfo(value);
    }
}

