export namespace u32 {
    export function or(a: number, b: number): number {
        return (a | b) >>> 0;
    }

    export function not(a: number): number {
        return (~a) >>> 0;
    }

    export function and(a: number, b: number): number {
        return (a & b) >>> 0;
    }

    export function bit(a: number): number {
        return (1 << a) >>> 0;
    }
};