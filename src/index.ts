import { u32 } from "./u32"
import { gcc, sc7180_clocks as clocks } from "./sc7180"
// import { gcc, sm7150_clocks as clocks } from "./sm7150"

type MeasureFn = (clk: MeasureClk, mux: DebugMux) => number;

export interface DebugMux {
    base: number;
    size: number;
    block_name: string;

    parent?: DebugMux;
    parent_mux_val?: number;

    enable_reg: number;
    enable_mask: number;

    mux_reg: number;
    mux_mask?: number;
    mux_shift?: number;

    div_reg: number;
    div_shift?: number;
    div_mask?: number;
    div_val: number;

    measure: MeasureFn;
};

export interface MeasureClk {
    name: string;
    clk_mux: DebugMux;
    mux: number;

    fixed_div?: number;
};

export interface GCCMux {
    mux: DebugMux;

    xo_rate?: number;

    xo_div4_reg: number;
    xo_div4_val?: number;

    debug_ctl_reg: number;
    debug_status_reg: number;
};

function read32(addr: number) {
    var offset = host.memory.physicalAddress(addr);
    return host.memory.readMemoryValues(offset, 1, 4, false)[0];
}

function write32(addr: number, value: number) {
    var offset = host.memory.physicalAddress(addr);
    return host.memory.writeMemoryValues(offset, 1, value, 4, false);
}

function measureTicks(gcc: GCCMux, ticks: number): number
{
    var val = 0;

    write32(gcc.mux.base + gcc.debug_ctl_reg, ticks);
    do {
        val = read32(gcc.mux.base + gcc.debug_status_reg);
    } while (u32.and(val, u32.bit(25)));

    write32(gcc.mux.base + gcc.debug_ctl_reg, u32.or(ticks, u32.bit(20)));
    do {
        val = read32(gcc.mux.base + gcc.debug_status_reg);
    } while (!u32.and(val, u32.bit(25)));

    val = u32.and(val, 0x1ffffff);

    write32(gcc.mux.base + gcc.debug_ctl_reg, ticks);

    return val;
}

function muxPrepareEnable (mux: DebugMux, selector: number)
{
    var val = 0;

    if (mux.mux_mask) {
        val = read32(mux.base + mux.mux_reg)
        val = u32.and(val, u32.not(mux.mux_mask));
        val = u32.or(val, selector << (mux.mux_shift ?? 0));
        write32(mux.base + mux.mux_reg, val);
    }

    if (mux.div_mask) {
        val = read32(mux.base + mux.div_reg)
        val = u32.and(val, u32.not(mux.div_mask));
        val = u32.or(val, (mux.div_val - 1) << (mux.div_shift ?? 0));
        write32(mux.base + mux.div_reg, val);
    }

    muxEnable(mux);

    if (mux.parent)
        muxPrepareEnable(mux.parent, mux.parent_mux_val ?? 0);
}

function muxEnable (mux: DebugMux)
{
    if (mux.enable_mask)
    {
        var val = read32(mux.base + mux.enable_reg);
        val = u32.or(val, mux.enable_mask);
        write32(mux.base + mux.enable_reg, val);
    }
}

function muxDisable (mux: DebugMux)
{
    if (mux.parent)
        muxDisable(mux.parent)

    if (mux.enable_mask)
    {
        var val = read32(mux.base + mux.enable_reg);
        val = u32.and(val, u32.not(mux.enable_mask));
        write32(mux.base + mux.enable_reg, val);
    }
}

export function measureGCC(clk: MeasureClk, mux: DebugMux): number {
    var xo_rate = 4800000;

    if (gcc.xo_rate)
        xo_rate = gcc.xo_rate;

    var xo_div4 = read32(mux.base + gcc.xo_div4_reg);
    if (gcc.xo_div4_val)
        write32(mux.base + gcc.xo_div4_reg, u32.or(xo_div4, gcc.xo_div4_val));
    else
        write32(mux.base + gcc.xo_div4_reg, u32.or(xo_div4, 1));

    var raw_count_short = measureTicks(gcc, 0x1000);
    var raw_count_full = measureTicks(gcc, 0x10000);

    write32(mux.base + gcc.xo_div4_reg, xo_div4);

    if (raw_count_full == raw_count_short)
    {
        return 0;
    }

    raw_count_full = ((raw_count_full * 10) + 15) * xo_rate;
    raw_count_full = raw_count_full / ((0x10000 * 10) + 35);

    if (mux.div_val)
        raw_count_full *= mux.div_val;

    return raw_count_full;
}

export function measureLeaf(clk: MeasureClk, mux: DebugMux): number {
    if (!mux.parent) {
        host.diagnostics.debugLog(`No parent in mux ${mux.block_name}\n`);
        return 0;
    }

    var count = mux.parent.measure(clk, mux.parent);

    if (mux.div_val)
        count *= mux.div_val;

    return count;
}

function measure (clk: MeasureClk)
{
    muxPrepareEnable (clk.clk_mux, clk.mux);

    var clk_rate = clk.clk_mux.measure(clk, clk.clk_mux);

    if (clk.fixed_div)
        clk_rate *= clk.fixed_div;

    muxDisable (clk.clk_mux);

    if (clk_rate == 0) {
        host.diagnostics.debugLog(`  ${clk.clk_mux.block_name}: ${clk.name}: off\n`);
    } else {
        host.diagnostics.debugLog(`  ${clk.clk_mux.block_name}: ${clk.name}: ${clk_rate / 1000000.0}MHz (${clk_rate}Hz)\n`);
    }
}

function debugCC(block: any) {
    host.diagnostics.debugLog("Clocks:\n");
    for (var clock of clocks)
    {
        if (block) {
            if (clock.clk_mux.block_name === block)
                measure(clock)
        } else {
            measure(clock)
        }
    }
}

export function initializeScript() {
    return [new host.apiVersionSupport(1, 9), new host.functionAlias(debugCC, "DebugCC")];
}