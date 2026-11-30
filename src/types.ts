// Auto-generated file. Do not edit.

/** @brief ErrorSeverity 
 * @details Represents the severity level of an error event. 
 */
export enum ErrorSeverity {
    /** @brief Trace 
     * @details Low level problems (debug infos that would be useful in case of problems) 
     */
    Trace = 0,
    /** @brief Warning 
     * @details When non-critical issues occur that may cause further problems 
     */
    Warning = 1,
    /** @brief Error 
     * @details When important issues occur that will degrade normal operation 
     */
    Error = 2,
    /** @brief Critical 
     * @details When critical issues occur, and the system should stop to prevent further damage 
     */
    Critical = 3,
}

/** @brief ErrorEvent 
 * @details Represents an error event that occurred in the system. 
 */
export interface ErrorEvent {
    /** @brief timestampMs (uint32) 
     * @details The timestamp of the error event in milliseconds since system start. 
     */
    timestampMs: number;
    /** @brief eventId (uint16) 
     * @details The unique event ID assigned to this error event. 
     */
    eventId: number;
    /** @brief module (uint8) 
     * @details The module ID where the error occurred (see ModuleID). 
     */
    module: number;
    /** @brief subsystem (uint8) 
     * @details The subsystem ID within the module where the error occurred. 
     */
    subsystem: number;
    /** @brief code (uint8) 
     * @details The specific error code within the subsystem. 
     */
    code: number;
    /** @brief severity (ErrorSeverity) 
     * @details The severity level of the error (see ErrorSeverity). 
     */
    severity: ErrorSeverity;
    /** @brief payloadSize (uint8) 
     * @details The size of the payload data in bytes. 
     */
    payloadSize: number;
    /** @brief payload (uint8[32]) 
     * @details The payload data associated with the error event (up to 32 bytes). 
     */
    payload: number[];
}

/** @brief Vec3f 
 * @details A 3D vector with x, y, z components represented as floats. 
 */
export interface Vec3f {
    /** @brief x (float32) 
     * @details The x component of the vector. 
     */
    x: number;
    /** @brief y (float32) 
     * @details The y component of the vector. 
     */
    y: number;
    /** @brief z (float32) 
     * @details The z component of the vector. 
     */
    z: number;
}

/** @brief Vec3i 
 * @details A 3D vector with x, y, z components represented as integers. 
 */
export interface Vec3i {
    /** @brief x (int32) 
     * @details The x component of the vector. 
     */
    x: number;
    /** @brief y (int32) 
     * @details The y component of the vector. 
     */
    y: number;
    /** @brief z (int32) 
     * @details The z component of the vector. 
     */
    z: number;
}

/** @brief Vec2f 
 * @details A 2D vector with x, y components represented as floats. 
 */
export interface Vec2f {
    /** @brief x (float32) 
     * @details The x component of the vector. 
     */
    x: number;
    /** @brief y (float32) 
     * @details The y component of the vector. 
     */
    y: number;
}

/** @brief Vec2i 
 * @details A 2D vector with x, y components represented as integers. 
 */
export interface Vec2i {
    /** @brief x (int32) 
     * @details The x component of the vector. 
     */
    x: number;
    /** @brief y (int32) 
     * @details The y component of the vector. 
     */
    y: number;
}

/** @brief Quatf 
 * @details A quaternion with x, y, z, w components represented as floats. 
 */
export interface Quatf {
    /** @brief x (float32) 
     * @details The x component of the quaternion. 
     */
    x: number;
    /** @brief y (float32) 
     * @details The y component of the quaternion. 
     */
    y: number;
    /** @brief z (float32) 
     * @details The z component of the quaternion. 
     */
    z: number;
    /** @brief w (float32) 
     * @details The w component of the quaternion. 
     */
    w: number;
}

/** @brief Transformf 
 * @details A transformation consisting of a position and rotation, represented with float components. 
 */
export interface Transformf {
    /** @brief position (Vec3f) 
     * @details The position component of the transformation. 
     */
    position: Vec3f;
    /** @brief rotation (Quatf) 
     * @details The rotation component of the transformation. 
     */
    rotation: Quatf;
}

/** @brief Log::Level 
 * @details Log level enumeration. 
 */
export enum Log_Level {
    /** @brief Info 
     * @details Informational messages (default log level). 
     */
    Info = 0,
    /** @brief Warning 
     * @details Warning messages (indicates potential issues). 
     */
    Warning = 1,
    /** @brief Error 
     * @details Error messages (indicates failures or critical issues). 
     */
    Error = 2,
    /** @brief Debug 
     * @details Debug messages (used for development and debugging, not included in release builds). 
     */
    Debug = 3,
    /** @brief Success 
     * @details Success messages (indicates successful operations). 
     */
    Success = 4,
}

/** @brief Log::LineInfo 
 * @details Log line information structure. 
 */
export interface Log_LineInfo {
    /** @brief timestampMs (uint32) 
     * @details Timestamp in milliseconds since boot. 
     */
    timestampMs: number;
    /** @brief level (Log::Level) 
     * @details Level of the log message (see Log::Level) 
     */
    level: Log_Level;
    /** @brief indent (uint8) 
     * @details Indentation level for grouping log messages (used by LOG_SCOPE) 
     */
    indent: number;
    /** @brief tag (string) 
     * @details Tag of the log message (e.g. module name) 
     */
    tag: string;
    /** @brief message (string) 
     * @details The log message content (as a null-terminated string) 
     */
    message: string;
}

/** @brief CPUUsage 
 * @details Statistics about the CPU usage of the robot. 
 */
export interface CPUUsage {
    /** @brief core0 (float32) 
     * @details CPU usage percentage of core 0 (0-100). 
     */
    core0: number;
    /** @brief core1 (float32) 
     * @details CPU usage percentage of core 1 (0-100). 
     */
    core1: number;
}

/** @brief RAMUsage 
 * @details Statistics about the robot's memory usage. 
 */
export interface RAMUsage {
    /** @brief internal_total (uint32) 
     * @details Total number of bytes in internal RAM. 
     */
    internal_total: number;
    /** @brief internal_used (uint32) 
     * @details Number of bytes used in internal RAM. 
     */
    internal_used: number;
    /** @brief psram_total (uint32) 
     * @details Total number of bytes in PSRAM. 
     */
    psram_total: number;
    /** @brief psram_used (uint32) 
     * @details Number of bytes used in PSRAM. 
     */
    psram_used: number;
}

/** @brief IMU::CalibrationData 
 * @details Calibration data for the IMU. 
 */
export interface IMU_CalibrationData {
    /** @brief gyro_bias (Vec3f) 
     * @details Bias to apply to the raw gyro readings to compensate for drift 
     */
    gyro_bias: Vec3f;
}

/** @brief JointCalibration::CalibrationStateFlag 
 * @details Calibration state of a joint. 
 */
export enum JointCalibration_CalibrationStateFlag {
    /** @brief UNCALIBRATED 
     * @details The joint is not calibrated. Default values used. 
     */
    UNCALIBRATED = 0,
    /** @brief CALIBRATING 
     * @details The joint is currently being calibrated (see CalibrationState::progress). 
     */
    CALIBRATING = 1,
    /** @brief CALIBRATED 
     * @details The joint is calibrated. 
     */
    CALIBRATED = 2,
    /** @brief ERROR 
     * @details An error occurred during calibration (see CalibrationState::error_id). 
     */
    ERROR = 3,
}

/** @brief JointCalibration::CalibrationState 
 * @details Calibration state of a joint. 
 */
export interface JointCalibration_CalibrationState {
    /** @brief flag (JointCalibration::CalibrationStateFlag) 
     * @details Current calibration state of the joint (flag). 
     */
    flag: JointCalibration_CalibrationStateFlag;
    /** @brief progress (float32) 
     * @details Progress of the calibration (0.0 to 1.0). 
     */
    progress: number;
    /** @brief error_id (uint16) 
     * @details Error event id, only valid if an error occurred. 
     */
    error_id: number;
}

/** @brief JointCalibration::CalibrationData 
 * @details Calibration data of a motor. 
 */
export interface JointCalibration_CalibrationData {
    /** @brief dc_min (float32) 
     * @details Minimum Duty Cycle value corresponding to the minimum physical position of the motor. 
     */
    dc_min: number;
    /** @brief dc_max (float32) 
     * @details Maximum Duty Cycle value corresponding to the maximum physical position of the motor. 
     */
    dc_max: number;
    /** @brief dc_deadband (float32) 
     * @details Deadband width in Duty Cycle unit. 
     */
    dc_deadband: number;
    /** @brief fb_min (float32) 
     * @details Feedback value corresponding to the minimum physical position of the motor. 
     */
    fb_min: number;
    /** @brief fb_max (float32) 
     * @details Feedback value corresponding to the maximum physical position of the motor. 
     */
    fb_max: number;
    /** @brief fb_noise (float32) 
     * @details Feedback noise level in Volt (standard deviation). 
     */
    fb_noise: number;
    /** @brief fb_latency_ms (float32) 
     * @details Latency between command and movement in ms. 
     */
    fb_latency_ms: number;
    /** @brief fb_inverted (bool) 
     * @details Flag indicating whether the feedback is inverted or not. 
     */
    fb_inverted: boolean;
    /** @brief max_speed (float32) 
     * @details Maximum speed of the motor in range/s (range = [max bound - min bound]). 
     */
    max_speed: number;
}

/** @brief ControlMode 
 * @details The control mode for the robot. 
 */
export enum ControlMode {
    /** @brief Unknown 
     * @details Unknown control mode, used for special cases or errors 
     */
    Unknown = 0,
    /** @brief Body 
     * @details High-level control mode, using body velocity and pose (body pose) 
     */
    Body = 1,
    /** @brief Legs 
     * @details Medium-level control mode, using legs target position (foot position) 
     */
    Legs = 2,
    /** @brief Joints 
     * @details Low-level control mode, using joints target position (joint angles) 
     */
    Joints = 3,
    /** @brief Motors 
     * @details Hardware-level control mode, using pwm duty cycle for motors (direct control) 
     */
    Motors = 4,
}

/** @brief GaitPlanner::GaitType 
 * @details Type of gait to base the movements of. 
 */
export enum GaitPlanner_GaitType {
    /** @brief Creep 
     * @details One leg at a time (safe) [note : duty_factor > 0.75f] 
     */
    Creep = 0,
    /** @brief Walk 
     * @details Two legs at a time (X pattern) 
     */
    Walk = 1,
    /** @brief Run 
     * @details Two legs at a time (front vs back) 
     */
    Run = 2,
}

/** @brief GaitPlanner::GaitConfig 
 * @details Configuration parameters for the gait planner. 
 */
export interface GaitPlanner_GaitConfig {
    /** @brief step_freq_hz (float32) 
     * @details Step frequency in Hz. 
     */
    step_freq_hz: number;
    /** @brief duty_factor (float32) 
     * @details Duty factor (portion of the gait cycle spent in stance). 
     */
    duty_factor: number;
    /** @brief step_height_m (float32) 
     * @details Step height in meters. 
     */
    step_height_m: number;
    /** @brief stance_depth_m (float32) 
     * @details Distance pushed by feet into the ground in meters. 
     */
    stance_depth_m: number;
    /** @brief leg_spread_m (Vec2f) 
     * @details Spread of each leg (X and Y in meters) from body center. 
     */
    leg_spread_m: Vec2f;
    /** @brief gait_type (GaitPlanner::GaitType) 
     * @details Type of gait to base the movements of. 
     */
    gait_type: GaitPlanner_GaitType;
}

/** @brief Version 
 * @details Version information. 
 */
export interface Version {
    /** @brief major (uint8) 
     * @details Major version number. 
     */
    major: number;
    /** @brief minor (uint8) 
     * @details Minor version number. 
     */
    minor: number;
    /** @brief patch (uint8) 
     * @details Patch version number. 
     */
    patch: number;
}

/** @brief WiFi::APAuthMode 
 * @details The authentication mode used by a Wi-Fi access point. 
 */
export enum WiFi_APAuthMode {
    /** @brief OPEN 
     * @details No authentication. 
     */
    OPEN = 0,
    /** @brief WEP 
     * @details WEP authentication. 
     */
    WEP = 1,
    /** @brief WPA_PSK 
     * @details WPA-PSK authentication. 
     */
    WPA_PSK = 2,
    /** @brief WPA2_PSK 
     * @details WPA2-PSK authentication. 
     */
    WPA2_PSK = 3,
    /** @brief WPA_WPA2_PSK 
     * @details WPA/WPA2-PSK authentication. 
     */
    WPA_WPA2_PSK = 4,
    /** @brief ENTERPRISE 
     * @details Enterprise authentication (WPA/WPA2-Enterprise). 
     */
    ENTERPRISE = 5,
    /** @brief WPA2_ENTERPRISE 
     * @details WPA2-Enterprise authentication. 
     */
    WPA2_ENTERPRISE = 6,
    /** @brief WPA3_PSK 
     * @details WPA3-PSK authentication. 
     */
    WPA3_PSK = 7,
    /** @brief WPA2_WPA3_PSK 
     * @details WPA2/WPA3-PSK authentication. 
     */
    WPA2_WPA3_PSK = 8,
    /** @brief WAPI_PSK 
     * @details WAPI-PSK authentication. 
     */
    WAPI_PSK = 9,
    /** @brief OWE 
     * @details OWE authentication. 
     */
    OWE = 10,
    /** @brief WPA3_ENT_192 
     * @details WPA3-Enterprise 192-bit authentication. 
     */
    WPA3_ENT_192 = 11,
    /** @brief WPA3_EXT_PSK 
     * @details WPA3-PSK with external authentication. 
     */
    WPA3_EXT_PSK = 12,
    /** @brief WPA3_EXT_PSK_MIXED_MODE 
     * @details WPA3-PSK with external authentication in mixed mode. 
     */
    WPA3_EXT_PSK_MIXED_MODE = 13,
    /** @brief DPP 
     * @details DPP authentication. 
     */
    DPP = 14,
    /** @brief WPA3_ENTERPRISE 
     * @details WPA3-Enterprise authentication. 
     */
    WPA3_ENTERPRISE = 15,
    /** @brief WPA2_WPA3_ENTERPRISE 
     * @details WPA2/WPA3-Enterprise authentication. 
     */
    WPA2_WPA3_ENTERPRISE = 16,
}

/** @brief WiFi::APDescription 
 * @details A description of a Wi-Fi access point. 
 */
export interface WiFi_APDescription {
    /** @brief ssid (char[32]) 
     * @details The SSID of the access point. 
     */
    ssid: string[];
    /** @brief rssi (int8) 
     * @details The signal strength of the access point. 
     */
    rssi: number;
    /** @brief authmode (WiFi::APAuthMode) 
     * @details The authentication mode used by the access point. 
     */
    authmode: WiFi_APAuthMode;
}

/** @brief WiFi::State 
 * @details The current state of the WiFiManager. 
 */
export enum WiFi_State {
    /** @brief Initializing 
     * @details The WiFiManager is initializing. Will transition to Initialized or Error state after initialization. 
     */
    Initializing = 0,
    /** @brief Initialized 
     * @details The WiFiManager is ready to be used, no STA or AP configured. 
     */
    Initialized = 1,
    /** @brief Error 
     * @details The WiFiManager is in an error state. 
     */
    Error = 2,
    /** @brief Connecting 
     * @details The WiFiManager is attempting to connect to an AP. Will transition to Connected or ConnectFailed state after attempting to connect. 
     */
    Connecting = 3,
    /** @brief Connected 
     * @details The WiFiManager is connected to an AP. 
     */
    Connected = 4,
    /** @brief ConnectFailed 
     * @details The WiFiManager failed to connect to an AP. 
     */
    ConnectFailed = 5,
    /** @brief Disconnecting 
     * @details The WiFiManager is disconnecting from an AP. Will transition to Initialized state after disconnecting. 
     */
    Disconnecting = 6,
    /** @brief Starting 
     * @details The WiFiManager is starting an AP. Will transition to Started or StartFailed state after attempting to start. 
     */
    Starting = 7,
    /** @brief Started 
     * @details The WiFiManager has started an AP. 
     */
    Started = 8,
    /** @brief StartFailed 
     * @details The WiFiManager failed to start an AP. 
     */
    StartFailed = 9,
    /** @brief Stopping 
     * @details The WiFiManager is stopping an AP. Will transition to Initialized state after stopping. 
     */
    Stopping = 10,
}

/** @brief WiFi::Mode 
 * @details The current mode of the WiFiManager, deduced from the current state. 
 */
export enum WiFi_Mode {
    /** @brief STA 
     * @details The WiFiManager is in Station mode. connecting, connected, or disconnecting from an AP (or in failure state). 
     */
    STA = 0,
    /** @brief AP 
     * @details The WiFiManager is in Access Point mode. Starting, started, or stopping his AP (or in failure state). 
     */
    AP = 1,
    /** @brief None 
     * @details The WiFiManager is in an unknown mode, in case of error or uninitialized state. 
     */
    None = 2,
}

/** @brief JointConfig 
 * @details Configuration for a single joint. 
 */
export interface JointConfig {
    /** @brief motor_driver_index (int32) 
     * @details Channel index of the motor on the motor driver. 
     */
    motor_driver_index: number;
    /** @brief analog_reader_index (int32) 
     * @details Channel index of the motor feedback on the analog reader. 
     */
    analog_reader_index: number;
    /** @brief min_angle_rad (float32) 
     * @details Minimum angle of the joint in radians. 
     */
    min_angle_rad: number;
    /** @brief max_angle_rad (float32) 
     * @details Maximum angle of the joint in radians. 
     */
    max_angle_rad: number;
    /** @brief is_inverted (bool) 
     * @details Flag indicating whether the joint is inverted or not. 
     */
    is_inverted: boolean;
    /** @brief has_feedback (bool) 
     * @details Flag indicating whether the joint has feedback or not. 
     */
    has_feedback: boolean;
    /** @brief has_mechanical_stops (bool) 
     * @details Flag indicating whether the joint has mechanical stops or not. 
     */
    has_mechanical_stops: boolean;
    /** @brief min_stop_rad (float32) 
     * @details Minimum angle of the joint's mechanical stop in radians. 
     */
    min_stop_rad: number;
    /** @brief max_stop_rad (float32) 
     * @details Maximum angle of the joint's mechanical stop in radians. 
     */
    max_stop_rad: number;
}

/** @brief Face::EyesInfo 
 * @details A structure representing the state of the robot's eyes. 
 */
export interface Face_EyesInfo {
    /** @brief look_x (float32) 
     * @details The x component of the look vector. 
     */
    look_x: number;
    /** @brief look_y (float32) 
     * @details The y component of the look vector. 
     */
    look_y: number;
    /** @brief skew (float32) 
     * @details The skew of the eyes. 
     */
    skew: number;
    /** @brief size (float32) 
     * @details The size multiplier for the eyes. 
     */
    size: number;
    /** @brief open_left (float32) 
     * @details The open ratio of the left eye. 
     */
    open_left: number;
    /** @brief open_right (float32) 
     * @details The open ratio of the right eye. 
     */
    open_right: number;
    /** @brief lid_in_left (float32) 
     * @details The inner lid ratio of the left eye. 
     */
    lid_in_left: number;
    /** @brief lid_in_right (float32) 
     * @details The inner lid ratio of the right eye. 
     */
    lid_in_right: number;
    /** @brief lid_out_left (float32) 
     * @details The outer lid ratio of the left eye. 
     */
    lid_out_left: number;
    /** @brief lid_out_right (float32) 
     * @details The outer lid ratio of the right eye. 
     */
    lid_out_right: number;
    /** @brief lid_bottom_left (float32) 
     * @details The bottom lid ratio of the left eye. 
     */
    lid_bottom_left: number;
    /** @brief lid_bottom_right (float32) 
     * @details The bottom lid ratio of the right eye. 
     */
    lid_bottom_right: number;
}

