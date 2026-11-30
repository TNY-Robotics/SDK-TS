export interface DataType {
    readonly value: any;
    size(): number;
    toBytes(): Uint8Array;
    fromBytes(array: Uint8Array, offset: number): DataType;
}

function getDataView(array: Uint8Array, offset: number, size: number): DataView {
    if (!Number.isInteger(offset) || offset < 0 || offset + size > array.length) {
        throw new Error('Invalid byte array length');
    }
    return new DataView(array.buffer, array.byteOffset + offset, size);
}

export class UInt8 implements DataType {
    public readonly value: number;

    constructor(value?: number) {
        if (value === undefined) {
            this.value = 0;
            return;
        }
        if (value < 0 || value > 0xFF) {
            throw new RangeError('Value must be between 0 and 255');
        }
        this.value = value;
    }

    size(): number {
        return 1;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(1);
        bytes[0] = this.value;
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): UInt8 {
        if (array.length < offset + 1) {
            throw new Error('Invalid byte array length');
        }
        return new UInt8(array[offset]);
    }
}

export class UInt16 implements DataType {
    public readonly value: number;

    constructor(value?: number) {
        if (value === undefined) {
            this.value = 0;
            return;
        }
        if (value < 0 || value > 0xFFFF) {
            throw new RangeError('Value must be between 0 and 65535');
        }
        this.value = value;
    }

    size(): number {
        return 2;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(2);
        bytes[0] = this.value & 0xFF;
        bytes[1] = (this.value >> 8) & 0xFF;
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): UInt16 {
        if (array.length < offset + 2) {
            throw new Error('Invalid byte array length');
        }
        const value = array[offset] | (array[offset + 1] << 8);
        return new UInt16(value);
    }
}

export class UInt32 implements DataType {
    public readonly value: number;

    constructor(value?: number) {
        if (value === undefined) {
            this.value = 0;
            return;
        }
        if (value < 0 || value > 0xFFFFFFFF) {
            throw new RangeError('Value must be between 0 and 4294967295');
        }
        this.value = value;
    }

    size(): number {
        return 4;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(4);
        bytes[0] = this.value & 0xFF;
        bytes[1] = (this.value >> 8) & 0xFF;
        bytes[2] = (this.value >> 16) & 0xFF;
        bytes[3] = (this.value >> 24) & 0xFF;
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): UInt32 {
        if (array.length < offset + 4) {
            throw new Error('Invalid byte array length');
        }
        const value = array[offset] | (array[offset + 1] << 8) | (array[offset + 2] << 16) | (array[offset + 3] << 24);
        return new UInt32(value);
    }
}

export class Int8 implements DataType {
    public readonly value: number;

    constructor(value?: number) {
        if (value === undefined) {
            this.value = 0;
            return;
        }
        if (!Number.isInteger(value) || value < -0x80 || value > 0x7F) {
            throw new RangeError('Value must be between -128 and 127');
        }
        this.value = value;
    }

    size(): number {
        return 1;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(1);
        new DataView(bytes.buffer).setInt8(0, this.value);
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): Int8 {
        const value = getDataView(array, offset, 1).getInt8(0);
        return new Int8(value);
    }
}

export class Int16 implements DataType {
    public readonly value: number;

    constructor(value?: number) {
        if (value === undefined) {
            this.value = 0;
            return;
        }
        if (!Number.isInteger(value) || value < -0x8000 || value > 0x7FFF) {
            throw new RangeError('Value must be between -32768 and 32767');
        }
        this.value = value;
    }

    size(): number {
        return 2;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(2);
        new DataView(bytes.buffer).setInt16(0, this.value, true);
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): Int16 {
        const value = getDataView(array, offset, 2).getInt16(0, true);
        return new Int16(value);
    }
}

export class Int32 implements DataType {
    public readonly value: number;

    constructor(value?: number) {
        if (value === undefined) {
            this.value = 0;
            return;
        }
        if (!Number.isInteger(value) || value < -0x80000000 || value > 0x7FFFFFFF) {
            throw new RangeError('Value must be between -2147483648 and 2147483647');
        }
        this.value = value;
    }

    size(): number {
        return 4;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(4);
        new DataView(bytes.buffer).setInt32(0, this.value, true);
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): Int32 {
        const value = getDataView(array, offset, 4).getInt32(0, true);
        return new Int32(value);
    }
}

export class Float32 implements DataType {
    public readonly value: number;

    constructor(value?: number) {
        if (value === undefined) {
            this.value = 0;
            return;
        }
        this.value = value;
    }

    size(): number {
        return 4;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(4);
        const floatArray = new Float32Array([this.value]);
        const uint8Array = new Uint8Array(floatArray.buffer);
        bytes.set(uint8Array);
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): Float32 {
        if (array.length < offset + 4) {
            throw new Error('Invalid byte array length');
        }
        const floatArray = new Float32Array(1);
        const uint8Array = new Uint8Array(floatArray.buffer);
        uint8Array[0] = array[offset];
        uint8Array[1] = array[offset + 1];
        uint8Array[2] = array[offset + 2];
        uint8Array[3] = array[offset + 3];
        return new Float32(floatArray[0]);
    }
}

export class Bool implements DataType {
    public readonly value: boolean;

    constructor(value?: boolean) {
        if (value === undefined) {
            this.value = false;
            return;
        }
        this.value = value;
    }

    size(): number {
        return 1;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(1);
        bytes[0] = this.value ? 1 : 0;
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): Bool {
        if (array.length < offset + 1) {
            throw new Error('Invalid byte array length');
        }
        return new Bool(array[offset] !== 0);
    }
}

export class Char implements DataType {
    public readonly value: string;

    constructor(value?: string) {
        if (value === undefined) {
            this.value = '';
            return;
        }
        if (value.length !== 1) {
            throw new RangeError('Char must be a single character');
        }
        if (value.charCodeAt(0) > 0xFF) {
            throw new RangeError('Char must be an ASCII character');
        }
        this.value = value;
    }

    size(): number {
        return 1;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(1);
        bytes[0] = this.value.charCodeAt(0);
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): Char {
        if (array.length < offset + 1) {
            throw new Error('Invalid byte array length');
        }
        return new Char(String.fromCharCode(array[offset]));
    }
}

export class Byte implements DataType {
    public readonly value: number;

    constructor(value?: number) {
        if (value === undefined) {
            this.value = 0;
            return;
        }
        if (value < 0 || value > 255) {
            throw new RangeError('Byte must be a value between 0 and 255');
        }
        this.value = value;
    }

    size(): number {
        return 1;
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(1);
        bytes[0] = this.value;
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): Byte {
        if (array.length < offset + 1) {
            throw new Error('Invalid byte array length');
        }
        return new Byte(array[offset]);
    }
}

export class StringType implements DataType {
    public readonly value: string;

    constructor(value?: string) {
        if (value === undefined) {
            this.value = '';
            return;
        }
        if (value.length > 0xFFFF) {
            throw new RangeError('String length must be between 0 and 65535');
        }
        for (let i = 0; i < value.length; i++) {
            if (value.charCodeAt(i) > 0xFF) {
                throw new RangeError('String must contain only ASCII characters');
            }
        }
        this.value = value;
    }

    size(): number {
        return this.value.length + 2; // 2 bytes for length prefix
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(this.value.length + 2);
        bytes[0] = this.value.length & 0xFF;
        bytes[1] = (this.value.length >> 8) & 0xFF;
        for (let i = 0; i < this.value.length; i++) {
            bytes[i + 2] = this.value.charCodeAt(i);
        }
        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): StringType {
        if (array.length < offset + 2) {
            throw new Error('Invalid byte array length (missing length prefix)');
        }
        const length = array[offset] | (array[offset + 1] << 8);
        if (array.length < offset + 2 + length) {
            throw new Error('Invalid byte array length (incomplete string)');
        }
        let string = '';
        for (let i = 0; i < length; i++)
        {
            string += String.fromCharCode(array[offset + 2 + i]);
        }
        return new StringType(string);
    }
}

export class ArrayOf<T extends DataType, V = any> implements DataType {
    public readonly value: V[];

    constructor(
        private readonly elementType: T,
        private readonly items: DataType[] = [],
    ) {
        this.value = items.map(item => item.value);
    }

    size(): number {
        return this.items.reduce((total, item) => total + item.size(), 0);
    }

    toBytes(): Uint8Array {
        const bytes = new Uint8Array(this.size());
        let offset = 0;

        for (const item of this.items) {
            const itemBytes = item.toBytes();
            bytes.set(itemBytes, offset);
            offset += itemBytes.length;
        }

        return bytes;
    }

    fromBytes(array: Uint8Array, offset: number): ArrayOf<T, V> {
        const items: DataType[] = [];
        let cursor = offset;

        while (cursor < array.length) {
            const item = this.elementType.fromBytes(array, cursor);
            const itemSize = item.size();

            if (itemSize <= 0 || cursor + itemSize > array.length) {
                throw new Error('Invalid array element size');
            }

            items.push(item);
            cursor += itemSize;
        }

        return new ArrayOf<T, V>(this.elementType, items);
    }
}