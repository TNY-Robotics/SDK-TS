import * as api_ref from './api_ref';
import * as fs from 'fs';
import { get } from 'https';
import * as path from 'path';

declare const process: any;

const TYPE_MAP: any = {
    uint8: 'UInt8',
    uint16: 'UInt16',
    uint32: 'UInt32',
    int8: 'Int8',
    int16: 'Int16',
    int32: 'Int32',
    float32: 'Float32',
    float64: 'Float64',
    string: 'StringType',
    char: 'Char',
    bool: 'Bool',
    byte: 'Byte',
    arrayOf: 'ArrayOf',
}

const TYPE_JS: any = {
    uint8: 'number',
    uint16: 'number',
    uint32: 'number',
    int8: 'number',
    int16: 'number',
    int32: 'number',
    float32: 'number',
    float64: 'number',
    string: 'string',
    char: 'string',
    bool: 'boolean',
    byte: 'number',
}

const BASE_VALUES: any = {
    number: 0,
    string: "''",
    boolean: false,
}

function resolveType(type: string): string {
    // format uint8
    if (TYPE_MAP[type]) return TYPE_MAP[type];

    // format uint8[32] or uint[]
    if (type.endsWith(']')) {
        const match = type.match(/(\w+)\[(\d*)\]/);
        if (match) {
            const baseType = match[1];
            const resolvedBaseType = resolveType(baseType);
            return `${resolvedBaseType}[]`;
        }
    }

    // custom time, use the type name as is
    return type.replace(/::/g, '_');
}

function resolveDataType(type: string): string {
    // basic data type
    if (TYPE_MAP[type]) return TYPE_MAP[type];
    return `DataType__${type.replace(/::/g, '_')}`;
}

function sanatizeType(type: string): string {
    return type.split('[')[0].replace(/::/g, '_');
}

function main() {
    if (process.argv.length < 4) {
        console.error('Usage: node sdk_gen.js <path_to_api_ref.json> <path_to_src_folder>');
        process.exit(1);
    }

    const apiRefPath = process.argv[2];
    const apiRef = api_ref.loadApiRefFile(apiRefPath);

    const srcFolder = process.argv[3];
    const modulesFolder = path.join(srcFolder, 'modules');
    const typesFile = path.join(srcFolder, 'types.ts');
    const customDataTypesFile = path.join(srcFolder, 'custom_data_types.ts');

    /// Types
    {
        let typesContent = '';
        let importedTypes = new Set<string|undefined>();
        apiRef.types.forEach((type) => {
            typesContent += `/** @brief ${type.name} \n * @details ${type.desc} \n */\n`;
            if (type.fields !== undefined) { // struct
                typesContent += `export interface ${type.name.replace(/::/g, '_')} {\n`;
                type.fields.forEach((field) => {
                    typesContent += `    /** @brief ${field.name} (${field.type}) \n     * @details ${field.desc} \n     */\n`;
                    const hasBaseType = (TYPE_JS[field.type] || (TYPE_JS[sanatizeType(field.type)] ? TYPE_JS[sanatizeType(field.type)]+'[]' : undefined));
                    typesContent += `    ${field.name}: ${hasBaseType || resolveType(field.type)};\n`;
                    if (!hasBaseType) importedTypes.add(TYPE_MAP[field.type] ?? TYPE_MAP[sanatizeType(field.type)]);
                });
                typesContent += `}\n\n`;
            } else if (type.values !== undefined) { // enum
                typesContent += `export enum ${type.name.replace(/::/g, '_')} {\n`;
                type.values.forEach((value, index) => {
                    typesContent += `    /** @brief ${value.name} \n     * @details ${value.desc} \n     */\n`;
                    typesContent += `    ${value.name} = ${index},\n`;
                });
                typesContent += `}\n\n`;
            }
        });
        // Add import statements for the imported types
        importedTypes.delete(undefined);
        const importList = Array.from(importedTypes);
        typesContent = (importList.length > 0 ? `import { ${importList.join(', ')} } from './core/DataTypes';\n\n` : '') + typesContent;
        typesContent = `// Auto-generated file. Do not edit.\n\n` + typesContent;
        fs.writeFileSync(typesFile, typesContent);
    }

    /// Custom Data Types (from types)
    {
        let importedBaseTypes = new Set<string|undefined>();
        let importedCustomTypes = new Set<string|undefined>();

        function handleTypeImport(type: string) {
            const baseType = TYPE_MAP[type] ?? TYPE_MAP[sanatizeType(type)];
            if (baseType !== undefined) {
                importedBaseTypes.add(baseType); // base type, import from DataTypes
            } else {
                importedCustomTypes.add(resolveType(type)); // Custom type, import from types.ts
            }
        }

        function defaultValues(type: string, indent: number = 0): string {
            const baseType = Object.keys(TYPE_MAP).find(key => TYPE_MAP[key] === type);
            if (baseType !== undefined) {
                const jsType = TYPE_JS[baseType] || TYPE_JS[sanatizeType(baseType)];
                return BASE_VALUES[jsType] ?? 'ERROR';
            }
            const isEnum = apiRef.types.find(t => t.name.replace(/::/g, '_') === type && t.values !== undefined) !== undefined;
            if (isEnum) {
                handleTypeImport(type);
                return `${type}.${apiRef.types.find(t => t.name.replace(/::/g, '_') === type)?.values?.[0]?.name}`;
            }
            const isList = type.endsWith(']');
            if (isList) {
                const typePart = type.split('[')[0];
                const baseType = Object.keys(TYPE_MAP).find(key => TYPE_MAP[key] === typePart) ?? 'ERROR';
                return `[] as ${TYPE_JS[baseType] || TYPE_JS[sanatizeType(baseType) || 'any']}[]`;
            }
            const fields = apiRef.types.find(t => t.name.replace(/::/g, '_') === type)?.fields;
            if (!fields) {
                console.error(`No fields found for type ${type}`);
                return 'ERROR';
            }
            let defaultValue = '{\n';
            fields.forEach((field) => {
                const fieldType = field.type;
                defaultValue += `            ${'    '.repeat(indent)}${field.name}: ${defaultValues(resolveType(fieldType), indent+1)},\n`;
            });
            defaultValue += `        ${'    '.repeat(indent)}}`;
            return defaultValue;
        }

        let typesContent = '';
        apiRef.types.forEach((type) => {
            if (type.fields === undefined || type.values !== undefined) return; // this is an enum, skip

            const sanitizedTypeName = type.name.replace(/::/g, '_');
            handleTypeImport(sanitizedTypeName);

            typesContent += `/** @brief DataType__${sanitizedTypeName} \n * @details Represents the data type for ${type.name}. \n */\n`;
            typesContent += `export class DataType__${sanitizedTypeName} implements DataType {\n`;
            typesContent += `    public readonly value: ${sanitizedTypeName};\n\n`;
            typesContent += `    constructor(value?: ${sanitizedTypeName}) {\n`;
            typesContent += `        this.value = value ?? ${defaultValues(sanitizedTypeName)}\n`;
            typesContent += `    }\n\n`;
            typesContent += `    size(): number {\n`;
            typesContent += `        let totalSize = 0;\n`;
            type.fields.forEach((field) => {
                const fieldType = resolveType(field.type);
                const isList = fieldType.endsWith(']');
                const isEnum = apiRef.types.find(t => sanatizeType(t.name) === sanatizeType(field.type) && t.values !== undefined) !== undefined;
                const baseType = TYPE_MAP[field.type] ?? TYPE_MAP[sanatizeType(field.type)];
                if (isList) {
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `        totalSize += this.value.${field.name}.length * new ${baseType || resolveDataType(sanatizeType(field.type))}().size();\n`;
                } else if (isEnum) {
                    handleTypeImport(sanatizeType('uint8'));
                    typesContent += `        totalSize += new UInt8(this.value.${field.name}).size();\n`;
                } else if (baseType !== undefined) {
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `        totalSize += new ${baseType}(this.value.${field.name}).size();\n`;
                } else {
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `        totalSize += new DataType__${sanatizeType(fieldType)}(this.value.${field.name}).size();\n`;
                }
            });
            typesContent += `        return totalSize;\n`;
            typesContent += `    }\n\n`;
            typesContent += `    toBytes(): Uint8Array {\n`;
            typesContent += `        const writer = new DataWriter();\n`;
            type.fields.forEach((field) => {
                const fieldType = resolveType(field.type);
                const isList = fieldType.endsWith(']');
                const isEnum = apiRef.types.find(t => sanatizeType(t.name) === sanatizeType(field.type) && t.values !== undefined) !== undefined;
                const baseType = TYPE_MAP[field.type] ?? TYPE_MAP[sanatizeType(field.type)];
                if (isList) {
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `        this.value.${field.name}.forEach(item => writer.write(new ${baseType || resolveDataType(sanatizeType(field.type))}(item)));\n`;
                } else if (isEnum) {
                    handleTypeImport(sanatizeType('uint8'));
                    typesContent += `        writer.write(new UInt8(this.value.${field.name}));\n`;
                } else if (baseType !== undefined) {
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `        writer.write(new ${baseType}(this.value.${field.name}));\n`;
                } else {
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `        writer.write(new DataType__${sanatizeType(fieldType)}(this.value.${field.name}));\n`;
                }
            });
            typesContent += `        return writer.toBytes();\n`;
            typesContent += `    }\n\n`;
            typesContent += `    fromBytes(array: Uint8Array, offset: number): DataType__${sanitizedTypeName} {\n`;
            typesContent += `        const reader = new DataReader(new Uint8Array(array.buffer, array.byteOffset + offset, array.byteLength - offset));\n`;
            typesContent += `        const value: ${sanitizedTypeName} = {\n`;
            type.fields.forEach((field) => {
                const fieldType = resolveType(field.type);
                const isList = fieldType.endsWith(']');
                const isEnum = apiRef.types.find(t => sanatizeType(t.name) === sanatizeType(field.type) && t.values !== undefined) !== undefined;
                const baseType = TYPE_MAP[field.type] ?? TYPE_MAP[sanatizeType(field.type)];
                if (isList) {
                    handleTypeImport(sanatizeType(field.type));
                    const listLength = parseInt(field.type.match(/\[(\d*)\]/)?.[1] || '0', 10);
                    if (listLength === 0) {
                        console.error(`List type with unspecified length is not supported for field ${field.name} of type ${field.type}`);
                    }
                    const listType = resolveType(sanatizeType(field.type));
                    const isListTypeBaseType = TYPE_MAP[sanatizeType(field.type)] !== undefined;
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `            ${field.name}: Array.from({ length: ${listLength} }, () => reader.read(new ${isListTypeBaseType ? baseType : `DataType__${sanatizeType(listType)}`}()).value),\n`;
                } else if (isEnum) {
                    handleTypeImport(sanatizeType('uint8'));
                    typesContent += `            ${field.name}: reader.read(new UInt8()).value,\n`;
                } else if (baseType !== undefined) {
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `            ${field.name}: reader.read(new ${baseType}()).value,\n`;
                } else {
                    handleTypeImport(sanatizeType(field.type));
                    typesContent += `            ${field.name}: reader.read(new DataType__${sanatizeType(fieldType)}()).value,\n`;
                }
            });
            typesContent += `        };\n`;
            typesContent += `        return new DataType__${sanitizedTypeName}(value);\n`;
            typesContent += `    }\n`;
            typesContent += `}\n\n`;
        });

        importedBaseTypes.delete(undefined);
        importedCustomTypes.delete(undefined);

        const importBaseStatement = importedBaseTypes.size > 0 ? `import { ${Array.from(importedBaseTypes).join(', ')} } from './core/DataTypes';\n` : '';
        const importCustomStatement = importedCustomTypes.size > 0 ? `import { ${Array.from(importedCustomTypes).join(', ')} } from './types';\n` : '';

        let fileContent = `// Auto-generated file. Do not edit.\n\n`;
        fileContent += `import { DataType } from './core/DataTypes';\n`;
        fileContent += `import { DataReader } from './core/DataReader';\n`;
        fileContent += `import { DataWriter } from './core/DataWriter';\n\n`;
        fileContent += importBaseStatement;
        fileContent += importCustomStatement;
        fileContent += '\n';
        fileContent += typesContent;
        fs.writeFileSync(customDataTypesFile, fileContent);
    }

    /// Modules
    {
        apiRef.modules.forEach((module) => {
            const moduleFile = path.join(modulesFolder, module.name + '.ts');
            if (fs.existsSync(moduleFile)) {
            fs.rmSync(moduleFile);
            }

            let importedBaseTypes = new Set<string|undefined>();
            let importedCustomTypes = new Set<string|undefined>();
            let importedCustomDataTypes = new Set<string|undefined>();

            function handleTypeImport(type: string) {
                const baseType = TYPE_MAP[type] ?? TYPE_MAP[sanatizeType(type)];
                if (baseType !== undefined) {
                    importedBaseTypes.add(baseType); // base type, import from DataTypes
                } else {
                    importedCustomTypes.add(resolveType(type)); // Custom type, import from types.ts
                }
            }

            function handleDataTypeImport(type: string) {
                const baseType = TYPE_MAP[type] ?? TYPE_MAP[sanatizeType(type)];
                if (baseType === undefined) {
                    importedCustomDataTypes.add(`DataType__${sanatizeType(type)}`); // Custom data type, import from custom_data_types.ts
                } else handleTypeImport(type);
            }

            let moduleActions = '';
            module.actions.forEach((action) => {
                // doc generation
                moduleActions += `\n    /** ${action.desc} \n`;
                action.args.forEach((arg) => {
                    moduleActions += `     * @param ${arg.name} {${TYPE_JS[arg.type] || (arg.type.indexOf('[') !== -1 ? TYPE_JS[sanatizeType(arg.type)]+'[]' : resolveType(arg.type))}} ${arg.desc} \n`;
                });
                action.results.forEach((result) => {
                    moduleActions += `     * @returns {${TYPE_JS[result.type] || TYPE_JS[sanatizeType(result.type)] || (resolveType(sanatizeType(result.type))+(result.type.indexOf('[') !== -1 ? '[]' : ''))}} ${result.desc} \n`;
                });
                moduleActions += `     */\n`;

                // function header
                moduleActions += `    public async ${action.name}(`
                moduleActions += action.args.map(arg => {
                    handleTypeImport(arg.type.replace(/::/g, '_'));
                    return `${arg.name}: ${TYPE_JS[arg.type] || (arg.type.indexOf('[') !== -1 ? TYPE_JS[sanatizeType(arg.type)]+'[]' : resolveType(arg.type))}`;
                }).join(', ');
                moduleActions += `) {\n`;

                // function body
                moduleActions += `        return await this.sendAction(${action.id},\n            [`;
                moduleActions += action.args.map(arg => {
                    const isList = arg.type.endsWith(']');
                    const isEnum = apiRef.types.find(t => t.name === arg.type && t.values !== undefined) !== undefined;
                    if (isEnum) {
                        handleTypeImport('uint8');
                        return `new UInt8(${arg.name})`;
                    }
                    if (isList) {
                        return `...Array.from(${arg.name}, item => new ${resolveType(sanatizeType(arg.type))}(item))`;
                    }
                    handleDataTypeImport(sanatizeType(arg.type.replace(/::/g, '_')));
                    return `new ${resolveDataType(sanatizeType(arg.type.replace(/::/g, '_')))}(${arg.name})`;
                }).join(', ');
                moduleActions += `],\n            [`;
                moduleActions += action.results.map(result => {
                    const isList = result.type.endsWith(']');
                    const isEnum = apiRef.types.find(t => t.name === result.type && t.values !== undefined) !== undefined;
                    if (isEnum) {
                        handleTypeImport('uint8');
                        return `new UInt8()`;
                    }
                    if (isList) {
                        handleTypeImport('arrayOf');
                        const isBaseType = TYPE_MAP[sanatizeType(result.type)] !== undefined;
                        const dataTypeName = (isBaseType? '' : 'DataType__') + resolveType(sanatizeType(result.type));
                        handleDataTypeImport(sanatizeType(result.type));
                        return `new ArrayOf<${dataTypeName}, ${isBaseType? TYPE_JS[sanatizeType(result.type)]: resolveType(sanatizeType(result.type))}>( new ${dataTypeName}() )`;
                    }
                    handleDataTypeImport(sanatizeType(result.type));
                    return `new ${resolveDataType(sanatizeType(result.type))}()`;
                }).join(', ');
                moduleActions += `],\n        )`;

                if (action.results.length === 0) {
                    moduleActions += `;\n`;
                } else if (action.results.length === 1) {
                    handleTypeImport(sanatizeType(action.results[0].type));
                    moduleActions += `.then((res: any) => res[0] as ${TYPE_JS[action.results[0].type] || (action.results[0].type.indexOf('[') !== -1 ? TYPE_JS[sanatizeType(action.results[0].type)]+'[]' : resolveType(action.results[0].type.replace(/::/g, '_')))});\n`;
                } else {
                    moduleActions += `.then((res: any) => ({\n`;
                    action.results.forEach((result, index) => {
                        handleTypeImport(sanatizeType(result.type));
                        moduleActions += `            ${result.name}: res[${index}] as ${TYPE_JS[result.type] || TYPE_JS[sanatizeType(result.type)] || (resolveType(sanatizeType(result.type))+(result.type.indexOf('[') !== -1 ? '[]' : ''))},\n`;
                    });
                    moduleActions += `        }));\n`;
                }

                // function end
                moduleActions += `    }\n`;
            });

            const upFirstLetter = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);
            
            importedBaseTypes.delete(undefined);
            importedCustomTypes.delete(undefined);
            importedCustomDataTypes.delete(undefined);

            const importBaseStatement = importedBaseTypes.size > 0 ? `import { ${Array.from(importedBaseTypes).join(', ')} } from '../core/DataTypes';\n` : '';
            const importCustomStatement = importedCustomTypes.size > 0 ? `import { ${Array.from(importedCustomTypes).join(', ')} } from '../types';\n` : '';
            const importCustomDataStatement = importedCustomDataTypes.size > 0 ? `import { ${Array.from(importedCustomDataTypes).join(', ')} } from '../custom_data_types';\n` : '';
            const importStatement = importBaseStatement + importCustomStatement + importCustomDataStatement;
            const autoGenComment = `// Auto-generated file. Do not edit.\n\n`;
            const imports = `import { Module } from './Module';\n`;
            const classname = upFirstLetter(module.name)+'Module';
            const moduleDeclarationStart = `export class ${classname} extends Module {\n    public static readonly MODULE_ID = ${module.id};\n\n    constructor(protocol: any) {\n        super(${classname}.MODULE_ID, protocol);\n    }\n`; 
            const moduleDeclarationEnd = `}\n`;
            const moduleContent = autoGenComment + importStatement + imports + '\n' + moduleDeclarationStart + moduleActions + moduleDeclarationEnd;
            fs.writeFileSync(moduleFile, moduleContent);
        });

        // Main modules file
        const mainModulesFile = path.join(modulesFolder, 'index.ts');
        let mainModulesContent = `// Auto-generated file. Do not edit.\n\n`;

        apiRef.modules.forEach((module) => {
            const classname = module.name.charAt(0).toUpperCase() + module.name.slice(1) + 'Module';
            mainModulesContent += `import { ${classname} } from './${module.name}';\n`;
        });
        mainModulesContent += `\nexport {\n`;
        apiRef.modules.forEach((module) => {
            const classname = module.name.charAt(0).toUpperCase() + module.name.slice(1) + 'Module';
            mainModulesContent += `    ${classname},\n`;
        });
        mainModulesContent += `}\n`;
        fs.writeFileSync(mainModulesFile, mainModulesContent);
    }

    // TNY-360 main file
    const tny360File = path.join(srcFolder, 'TNY-360.ts');
    let tny360Content = `// Auto-generated file. Do not edit.\n\n`;
    tny360Content += `import * as modules from './modules';\n`;
    tny360Content += `import { Protocol } from './core/Protocol';\n\n`;
    tny360Content += `export * from './types';\n`;
    tny360Content += `export * from './core/DataTypes';\n\n`;
    tny360Content += `type TNY360Event = 'connected'|'disconnected';\n\n`;
    tny360Content += `export class TNY360 {\n`;
    // internal variables
    tny360Content += `    private _events: { [K in TNY360Event]: (() => void)[] } = { connected: [], disconnected: [] };\n\n`;
    tny360Content += `    private _protocol: Protocol;\n`;
    tny360Content += `    private _latency: number = 0;\n`;
    tny360Content += `    private _latency_loop?: NodeJS.Timeout;\n\n`;
    // modules
    apiRef.modules.forEach((module) => {
        const classname = module.name.charAt(0).toUpperCase() + module.name.slice(1) + 'Module';
        tny360Content += `    public ${module.name}: modules.${classname};\n`;
    });
    // other
    tny360Content += `\n    private emit(event: TNY360Event) {\n`;
    tny360Content += `        this._events[event].forEach((listener) => listener());\n`;
    tny360Content += `    }\n`;
    tny360Content += `\n    private async checkProtocolVersion() {\n`;
    const versionParts = apiRef.version.split('.').map(part => parseInt(part, 10));
    tny360Content += `        const SDK_VERSION = {major: ${versionParts[0]}, minor: ${versionParts[1]}, patch: ${versionParts[2]}};\n`;
    tny360Content += `        const ROBOT_VERSION = (await this.system.ping()).protocol_version;\n`;
    tny360Content += `        const sdk_v_nbr = SDK_VERSION.major * 10000 + SDK_VERSION.minor * 100 + SDK_VERSION.patch;\n`;
    tny360Content += `        const robot_v_nbr = ROBOT_VERSION.major * 10000 + ROBOT_VERSION.minor * 100 + ROBOT_VERSION.patch;\n`;
    tny360Content += `        const robot_older = robot_v_nbr < sdk_v_nbr;\n`;
    tny360Content += `        const sdk_older = sdk_v_nbr < robot_v_nbr;\n`;
    tny360Content += `        const has_major_mismatch = SDK_VERSION.major !== ROBOT_VERSION.major;\n`;
    tny360Content += `        const has_minor_mismatch = SDK_VERSION.minor !== ROBOT_VERSION.minor;\n`;
    tny360Content += `        const has_patch_mismatch = SDK_VERSION.patch !== ROBOT_VERSION.patch;\n`;
    tny360Content += `        let message = undefined as string|undefined;\n`;
    tny360Content += `        let messageColor = '\\x1b[33m';\n`;
    tny360Content += `        if (has_major_mismatch) {\n`;
    tny360Content += `            if (robot_older) message = \`PROTOCOL VERSION MISMATCH: Robot protocol version (\${ROBOT_VERSION.major}.\${ROBOT_VERSION.minor}.\${ROBOT_VERSION.patch}) is older than SDK version (\${SDK_VERSION.major}.\${SDK_VERSION.minor}.\${SDK_VERSION.patch}). Please update the robot's firmware to match the SDK version.\`;\n`;
    tny360Content += `            else if (sdk_older) message = \`PROTOCOL VERSION MISMATCH: Robot protocol version (\${ROBOT_VERSION.major}.\${ROBOT_VERSION.minor}.\${ROBOT_VERSION.patch}) is newer than SDK version (\${SDK_VERSION.major}.\${SDK_VERSION.minor}.\${SDK_VERSION.patch}). Please update the SDK to match the robot's firmware version.\`;\n`;
    tny360Content += `            messageColor = '\\x1b[31m';\n`;
    tny360Content += `        }\n`;
    tny360Content += `        else if (has_minor_mismatch) {\n`;
    tny360Content += `            if (robot_older) message = \`PROTOCOL VERSION MISMATCH: Robot protocol version (\${ROBOT_VERSION.major}.\${ROBOT_VERSION.minor}.\${ROBOT_VERSION.patch}) is older than SDK version (\${SDK_VERSION.major}.\${SDK_VERSION.minor}.\${SDK_VERSION.patch}). Some features may not be available. Please update the robot's firmware to match the SDK version.\`;\n`;
    tny360Content += `            else if (sdk_older) message = \`PROTOCOL VERSION MISMATCH: Robot protocol version (\${ROBOT_VERSION.major}.\${ROBOT_VERSION.minor}.\${ROBOT_VERSION.patch}) is newer than SDK version (\${SDK_VERSION.major}.\${SDK_VERSION.minor}.\${SDK_VERSION.patch}). Some features may not be available. Please update the SDK to match the robot's firmware version.\`;\n`;
    tny360Content += `        }\n`;
    tny360Content += `        else if (has_patch_mismatch) {\n`;
    tny360Content += `            if (robot_older) message = \`PROTOCOL VERSION MISMATCH: Robot protocol version (\${ROBOT_VERSION.major}.\${ROBOT_VERSION.minor}.\${ROBOT_VERSION.patch}) is older than SDK version (\${SDK_VERSION.major}.\${SDK_VERSION.minor}.\${SDK_VERSION.patch}). If you encounter issues, please update the robot's firmware to match the SDK version.\`;\n`;
    tny360Content += `            else if (sdk_older) message = \`PROTOCOL VERSION MISMATCH: Robot protocol version (\${ROBOT_VERSION.major}.\${ROBOT_VERSION.minor}.\${ROBOT_VERSION.patch}) is newer than SDK version (\${SDK_VERSION.major}.\${SDK_VERSION.minor}.\${SDK_VERSION.patch}). If you encounter issues, please update the SDK to match the robot's firmware version.\`;\n`;
    tny360Content += `        }\n`;
    tny360Content += `        if (message) {\n`;
    tny360Content += `            const COLOR_RESET = '\\x1b[0m';\n`;
    tny360Content += `            console.warn(\`\${messageColor}\${message}\${COLOR_RESET}\`);\n`;
    tny360Content += `        }\n`;
    tny360Content += `    }\n`;
    // constructor
    tny360Content += `\n    constructor(ip: string = '192.168.4.1', port: number = 5621) {\n`;
    tny360Content += `        this._protocol = new Protocol(ip, port);\n\n`;
    apiRef.modules.forEach((module) => {
        const classname = module.name.charAt(0).toUpperCase() + module.name.slice(1) + 'Module';
        tny360Content += `        this.${module.name} = new modules.${classname}(this._protocol);\n`;
    });
    tny360Content += `    }\n\n`;
    tny360Content += `    public async connect() {\n`;
    tny360Content += `        await this._protocol.connect();\n`;
    tny360Content += `        await this.checkProtocolVersion();\n`;
    tny360Content += `        this.emit('connected');\n`;
    tny360Content += `        this._latency_loop = setInterval(async () => {\n`;
    tny360Content += `            const start = Date.now();\n`;
    tny360Content += `            try { await this.system.ping(); } catch (e) {}\n`;
    tny360Content += `            const end = Date.now();\n`;
    tny360Content += `            const latency = end - start;\n`;
    tny360Content += `            if (this._latency === 0) this._latency = latency;\n`;
    tny360Content += `            else this._latency = this._latency * 0.8 + (latency) * 0.2;\n`;
    tny360Content += `        }, 2000);\n`;
    tny360Content += `    }\n\n`;
    tny360Content += `    public async disconnect() {\n`;
    tny360Content += `        if (this._latency_loop) {\n`;
    tny360Content += `            clearInterval(this._latency_loop);\n`;
    tny360Content += `        }\n`;
    tny360Content += `        await this._protocol.disconnect();\n`;
    tny360Content += `        this.emit('disconnected');\n`;
    tny360Content += `    }\n\n`;
    tny360Content += `    public on(event: TNY360Event, listener: () => void) {\n`;
    tny360Content += `        this._events[event].push(listener);\n`;
    tny360Content += `        return this;\n`;
    tny360Content += `    }\n\n`;
    tny360Content += `    public get connected() { return this._protocol.connected; }\n`;
    tny360Content += `    public get ip() { return this._protocol.ip; }\n`;
    tny360Content += `    public get port() { return this._protocol.port; }\n`;
    tny360Content += `    public get latency() { return this._latency; }\n`;
    tny360Content += `}\n`;
    fs.writeFileSync(tny360File, tny360Content);
}

main();