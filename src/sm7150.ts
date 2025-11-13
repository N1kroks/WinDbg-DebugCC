import { GCCMux, DebugMux, MeasureClk, measureGCC, measureLeaf } from "./index";

export const gcc: GCCMux = {
    mux: {
        base: 0x100000,
        size: 0x1f0000,
        block_name: "gcc",

        measure: measureGCC,

        enable_reg: 0x62004,
        enable_mask: (1 << 0),

        mux_reg: 0x62008,
        mux_mask: 0x3ff,

        div_reg: 0x62000,
        div_mask: 0xf,
        div_val: 4,
    },

    xo_div4_reg: 0x43008,
    debug_ctl_reg: 0x62024,
    debug_status_reg: 0x62028,
}

const gpu_cc: DebugMux = {
    base: 0x5090000,
    size: 0x9000,
    block_name: "gpu",

    measure: measureLeaf,
    parent: gcc.mux,
    parent_mux_val: 0x144,

    enable_reg: 0x1100,
    enable_mask: (1 << 0),

    mux_reg: 0x1568,
    mux_mask: 0xff,

    div_reg: 0x10fc,
    div_mask: 0x3,
    div_val: 2
}

const npu_cc: DebugMux = {
    base: 0x9910000,
    size: 0x10000,
    block_name: "npu",

    measure: measureLeaf,
    parent: gcc.mux,
    parent_mux_val: 0x16f,

    enable_reg: 0x3008,
    enable_mask: (1 << 0),

    mux_reg: 0x4000,
    mux_mask: 0xff,

    div_reg: 0x3004,
    div_mask: 0x3,
    div_val: 2
}

const video_cc: DebugMux = {
    base: 0xab00000,
    size: 0x10000,
    block_name: "video",

    measure: measureLeaf,
    parent: gcc.mux,
    parent_mux_val: 0x48,

    enable_reg: 0x940,
    enable_mask: (1 << 0),

    mux_reg: 0xacc,
    mux_mask: 0x3f,

    div_reg: 0x938,
    div_mask: 0x7,
    div_val: 5
}

const cam_cc: DebugMux = {
    base: 0xad00000,
    size: 0x10000,
    block_name: "cam",

    measure: measureLeaf,
    parent: gcc.mux,
    parent_mux_val: 0x46,

    enable_reg: 0xd008,
    enable_mask: (1 << 0),

    mux_reg: 0xd000,
    mux_mask: 0xff,

    div_reg: 0xd004,
    div_mask: 0xf,
    div_val: 4
}

const disp_cc: DebugMux = {
    base: 0xaf00000,
    size: 0x20000,
    block_name: "disp",

    measure: measureLeaf,
    parent: gcc.mux,
    parent_mux_val: 0x47,

    enable_reg: 0x500c,
    enable_mask: (1 << 0),

    mux_reg: 0x7000,
    mux_mask: 0xff,

    div_reg: 0x5008,
    div_mask: 0x3,
    div_val: 4
}

export const sm7150_clocks: MeasureClk[] = [   
    { name: "gcc_aggre_noc_pcie_tbu_clk", clk_mux: gcc.mux, mux: 0x2d },
    { name: "gcc_aggre_ufs_phy_axi_clk", clk_mux: gcc.mux, mux: 0x11d },
    { name: "gcc_aggre_usb3_prim_axi_clk", clk_mux: gcc.mux, mux: 0x11b },
    { name: "gcc_apc_vs_clk", clk_mux: gcc.mux, mux: 0x113 },
    { name: "gcc_boot_rom_ahb_clk", clk_mux: gcc.mux, mux: 0x94 },
    { name: "gcc_camera_ahb_clk", clk_mux: gcc.mux, mux: 0x3a },
    { name: "gcc_camera_hf_axi_clk", clk_mux: gcc.mux, mux: 0x40 },
    { name: "gcc_camera_sf_axi_clk", clk_mux: gcc.mux, mux: 0x176 },
    { name: "gcc_camera_xo_clk", clk_mux: gcc.mux, mux: 0x43 },
    { name: "gcc_ce1_ahb_clk", clk_mux: gcc.mux, mux: 0xa9 },
    { name: "gcc_ce1_axi_clk", clk_mux: gcc.mux, mux: 0xa8 },
    { name: "gcc_ce1_clk", clk_mux: gcc.mux, mux: 0xa7 },
    { name: "gcc_cfg_noc_usb3_prim_axi_clk", clk_mux: gcc.mux, mux: 0x1d },
    { name: "gcc_cpuss_ahb_clk", clk_mux: gcc.mux, mux: 0xce },
    { name: "gcc_cpuss_gnoc_clk", clk_mux: gcc.mux, mux: 0xcf },
    { name: "gcc_cpuss_rbcpr_clk", clk_mux: gcc.mux, mux: 0xd0 },
    { name: "gcc_ddrss_gpu_axi_clk", clk_mux: gcc.mux, mux: 0xbb },
    { name: "gcc_disp_ahb_clk", clk_mux: gcc.mux, mux: 0x3b },
    { name: "gcc_disp_gpll0_clk_src", clk_mux: gcc.mux, mux: 0x4c },
    { name: "gcc_disp_gpll0_div_clk_src", clk_mux: gcc.mux, mux: 0x4d },
    { name: "gcc_disp_hf_axi_clk", clk_mux: gcc.mux, mux: 0x41 },
    { name: "gcc_disp_sf_axi_clk", clk_mux: gcc.mux, mux: 0x177 },
    { name: "gcc_disp_xo_clk", clk_mux: gcc.mux, mux: 0x44 },
    { name: "gcc_gp1_clk", clk_mux: gcc.mux, mux: 0xde },
    { name: "gcc_gp2_clk", clk_mux: gcc.mux, mux: 0xdf },
    { name: "gcc_gp3_clk", clk_mux: gcc.mux, mux: 0xe0 },
    { name: "gcc_gpu_cfg_ahb_clk", clk_mux: gcc.mux, mux: 0x142 },
    { name: "gcc_gpu_gpll0_clk_src", clk_mux: gcc.mux, mux: 0x148 },
    { name: "gcc_gpu_gpll0_div_clk_src", clk_mux: gcc.mux, mux: 0x149 },
    { name: "gcc_gpu_memnoc_gfx_clk", clk_mux: gcc.mux, mux: 0x145 },
    { name: "gcc_gpu_snoc_dvm_gfx_clk", clk_mux: gcc.mux, mux: 0x147 },
    { name: "gcc_gpu_vs_clk", clk_mux: gcc.mux, mux: 0x112 },
    { name: "gcc_npu_axi_clk", clk_mux: gcc.mux, mux: 0x16a },
    { name: "gcc_npu_cfg_ahb_clk", clk_mux: gcc.mux, mux: 0x169 },
    { name: "gcc_npu_gpll0_clk_src", clk_mux: gcc.mux, mux: 0x16d },
    { name: "gcc_npu_gpll0_div_clk_src", clk_mux: gcc.mux, mux: 0x16e },
    { name: "gcc_pcie_0_aux_clk", clk_mux: gcc.mux, mux: 0xe5 },
    { name: "gcc_pcie_0_cfg_ahb_clk", clk_mux: gcc.mux, mux: 0xe4 },
    { name: "gcc_pcie_0_mstr_axi_clk", clk_mux: gcc.mux, mux: 0xe3 },
    { name: "gcc_pcie_0_pipe_clk", clk_mux: gcc.mux, mux: 0xe6 },
    { name: "gcc_pcie_0_slv_axi_clk", clk_mux: gcc.mux, mux: 0xe2 },
    { name: "gcc_pcie_0_slv_q2a_axi_clk", clk_mux: gcc.mux, mux: 0xe1 },
    { name: "gcc_pcie_phy_aux_clk", clk_mux: gcc.mux, mux: 0xef },
    { name: "gcc_pcie_phy_refgen_clk", clk_mux: gcc.mux, mux: 0x160 },
    { name: "gcc_pdm2_clk", clk_mux: gcc.mux, mux: 0x8e },
    { name: "gcc_pdm_ahb_clk", clk_mux: gcc.mux, mux: 0x8c },
    { name: "gcc_pdm_xo4_clk", clk_mux: gcc.mux, mux: 0x8d },
    { name: "gcc_prng_ahb_clk", clk_mux: gcc.mux, mux: 0x8f },
    { name: "gcc_qupv3_wrap0_core_2x_clk", clk_mux: gcc.mux, mux: 0x77 },
    { name: "gcc_qupv3_wrap0_core_clk", clk_mux: gcc.mux, mux: 0x76 },
    { name: "gcc_qupv3_wrap0_s0_clk", clk_mux: gcc.mux, mux: 0x78 },
    { name: "gcc_qupv3_wrap0_s1_clk", clk_mux: gcc.mux, mux: 0x79 },
    { name: "gcc_qupv3_wrap0_s2_clk", clk_mux: gcc.mux, mux: 0x7a },
    { name: "gcc_qupv3_wrap0_s3_clk", clk_mux: gcc.mux, mux: 0x7b },
    { name: "gcc_qupv3_wrap0_s4_clk", clk_mux: gcc.mux, mux: 0x7c },
    { name: "gcc_qupv3_wrap0_s5_clk", clk_mux: gcc.mux, mux: 0x7d },
    { name: "gcc_qupv3_wrap0_s6_clk", clk_mux: gcc.mux, mux: 0x7e },
    { name: "gcc_qupv3_wrap0_s7_clk", clk_mux: gcc.mux, mux: 0x7f },
    { name: "gcc_qupv3_wrap1_core_2x_clk", clk_mux: gcc.mux, mux: 0x80 },
    { name: "gcc_qupv3_wrap1_core_clk", clk_mux: gcc.mux, mux: 0x81 },
    { name: "gcc_qupv3_wrap1_s0_clk", clk_mux: gcc.mux, mux: 0x84 },
    { name: "gcc_qupv3_wrap1_s1_clk", clk_mux: gcc.mux, mux: 0x85 },
    { name: "gcc_qupv3_wrap1_s2_clk", clk_mux: gcc.mux, mux: 0x86 },
    { name: "gcc_qupv3_wrap1_s3_clk", clk_mux: gcc.mux, mux: 0x87 },
    { name: "gcc_qupv3_wrap1_s4_clk", clk_mux: gcc.mux, mux: 0x88 },
    { name: "gcc_qupv3_wrap1_s5_clk", clk_mux: gcc.mux, mux: 0x89 },
    { name: "gcc_qupv3_wrap1_s6_clk", clk_mux: gcc.mux, mux: 0x8a },
    { name: "gcc_qupv3_wrap1_s7_clk", clk_mux: gcc.mux, mux: 0x8b },
    { name: "gcc_qupv3_wrap_0_m_ahb_clk", clk_mux: gcc.mux, mux: 0x74 },
    { name: "gcc_qupv3_wrap_0_s_ahb_clk", clk_mux: gcc.mux, mux: 0x75 },
    { name: "gcc_qupv3_wrap_1_m_ahb_clk", clk_mux: gcc.mux, mux: 0x82 },
    { name: "gcc_qupv3_wrap_1_s_ahb_clk", clk_mux: gcc.mux, mux: 0x83 },
    { name: "gcc_sdcc1_ahb_clk", clk_mux: gcc.mux, mux: 0x15c },
    { name: "gcc_sdcc1_apps_clk", clk_mux: gcc.mux, mux: 0x15b },
    { name: "gcc_sdcc1_ice_core_clk", clk_mux: gcc.mux, mux: 0x15d },
    { name: "gcc_sdcc2_ahb_clk", clk_mux: gcc.mux, mux: 0x71 },
    { name: "gcc_sdcc2_apps_clk", clk_mux: gcc.mux, mux: 0x70 },
    { name: "gcc_sdcc4_ahb_clk", clk_mux: gcc.mux, mux: 0x73 },
    { name: "gcc_sdcc4_apps_clk", clk_mux: gcc.mux, mux: 0x72 },
    { name: "gcc_sys_noc_cpuss_ahb_clk", clk_mux: gcc.mux, mux: 0xc },
    { name: "gcc_tsif_ahb_clk", clk_mux: gcc.mux, mux: 0x90 },
    { name: "gcc_tsif_inactivity_timers_clk", clk_mux: gcc.mux, mux: 0x92 },
    { name: "gcc_tsif_ref_clk", clk_mux: gcc.mux, mux: 0x91 },
    { name: "gcc_ufs_phy_ahb_clk", clk_mux: gcc.mux, mux: 0xfc },
    { name: "gcc_ufs_phy_axi_clk", clk_mux: gcc.mux, mux: 0xfb },
    { name: "gcc_ufs_phy_ice_core_clk", clk_mux: gcc.mux, mux: 0x102 },
    { name: "gcc_ufs_phy_phy_aux_clk", clk_mux: gcc.mux, mux: 0x103 },
    { name: "gcc_ufs_phy_rx_symbol_0_clk", clk_mux: gcc.mux, mux: 0xfe },
    { name: "gcc_ufs_phy_tx_symbol_0_clk", clk_mux: gcc.mux, mux: 0xfd },
    { name: "gcc_ufs_phy_unipro_core_clk", clk_mux: gcc.mux, mux: 0x101 },
    { name: "gcc_usb30_prim_master_clk", clk_mux: gcc.mux, mux: 0x5f },
    { name: "gcc_usb30_prim_mock_utmi_clk", clk_mux: gcc.mux, mux: 0x61 },
    { name: "gcc_usb30_prim_sleep_clk", clk_mux: gcc.mux, mux: 0x60 },
    { name: "gcc_usb3_prim_phy_aux_clk", clk_mux: gcc.mux, mux: 0x62 },
    { name: "gcc_usb3_prim_phy_com_aux_clk", clk_mux: gcc.mux, mux: 0x63 },
    { name: "gcc_usb3_prim_phy_pipe_clk", clk_mux: gcc.mux, mux: 0x64 },
    { name: "gcc_usb_phy_cfg_ahb2phy_clk", clk_mux: gcc.mux, mux: 0x6f },
    { name: "gcc_vdda_vs_clk", clk_mux: gcc.mux, mux: 0x10e },
    { name: "gcc_vddcx_vs_clk", clk_mux: gcc.mux, mux: 0x10c },
    { name: "gcc_vddmx_vs_clk", clk_mux: gcc.mux, mux: 0x10d },
    { name: "gcc_video_ahb_clk", clk_mux: gcc.mux, mux: 0x39 },
    { name: "gcc_video_axi_clk", clk_mux: gcc.mux, mux: 0x3f },
    { name: "gcc_video_xo_clk", clk_mux: gcc.mux, mux: 0x42 },
    { name: "gcc_vs_ctrl_ahb_clk", clk_mux: gcc.mux, mux: 0x110 },
    { name: "gcc_vs_ctrl_clk", clk_mux: gcc.mux, mux: 0x10f },

    { name: "gpu_cc_acd_ahb_clk", clk_mux: gpu_cc, mux: 0x20 },
    { name: "gpu_cc_acd_cxo_clk", clk_mux: gpu_cc, mux: 0x1f },
    { name: "gpu_cc_ahb_clk", clk_mux: gpu_cc, mux: 0x11 },
    { name: "gpu_cc_crc_ahb_clk", clk_mux: gpu_cc, mux: 0x12 },
    { name: "gpu_cc_cx_apb_clk", clk_mux: gpu_cc, mux: 0x15 },
    { name: "gpu_cc_cx_gfx3d_clk", clk_mux: gpu_cc, mux: 0x1a },
    { name: "gpu_cc_cx_gfx3d_slv_clk", clk_mux: gpu_cc, mux: 0x1b },
    { name: "gpu_cc_cx_gmu_clk", clk_mux: gpu_cc, mux: 0x19 },
    { name: "gpu_cc_cx_qdss_at_clk", clk_mux: gpu_cc, mux: 0x13 },
    { name: "gpu_cc_cx_qdss_trig_clk", clk_mux: gpu_cc, mux: 0x18 },
    { name: "gpu_cc_cx_qdss_tsctr_clk", clk_mux: gpu_cc, mux: 0x14 },
    { name: "gpu_cc_cx_snoc_dvm_clk", clk_mux: gpu_cc, mux: 0x16 },
    { name: "gpu_cc_cxo_aon_clk", clk_mux: gpu_cc, mux: 0xb },
    { name: "gpu_cc_cxo_clk", clk_mux: gpu_cc, mux: 0xa },
    { name: "gpu_cc_gx_cxo_clk", clk_mux: gpu_cc, mux: 0xf },
    { name: "gpu_cc_gx_gfx3d_clk", clk_mux: gpu_cc, mux: 0xc },
    { name: "gpu_cc_gx_gmu_clk", clk_mux: gpu_cc, mux: 0x10 },
    { name: "gpu_cc_gx_qdss_tsctr_clk", clk_mux: gpu_cc, mux: 0xe },
    { name: "gpu_cc_gx_vsense_clk", clk_mux: gpu_cc, mux: 0xd },
    { name: "gpu_cc_rbcpr_ahb_clk", clk_mux: gpu_cc, mux: 0x1d },
    { name: "gpu_cc_rbcpr_clk", clk_mux: gpu_cc, mux: 0x1c },
    { name: "gpu_cc_sleep_clk", clk_mux: gpu_cc, mux: 0x17 },

    { name: "video_cc_apb_clk", clk_mux: video_cc, mux: 0xe },
    { name: "video_cc_at_clk", clk_mux: video_cc, mux: 0x11 },
    { name: "video_cc_qdss_trig_clk", clk_mux: video_cc, mux: 0xd },
    { name: "video_cc_qdss_tsctr_div8_clk", clk_mux: video_cc, mux: 0x10 },
    { name: "video_cc_sleep_clk", clk_mux: video_cc, mux: 0x9 },
    { name: "video_cc_iris_ahb_clk", clk_mux: video_cc, mux: 0x7 },
    { name: "video_cc_mvs0_axi_clk", clk_mux: video_cc, mux: 0xb },
    { name: "video_cc_mvs0_core_clk", clk_mux: video_cc, mux: 0x3 },
    { name: "video_cc_mvs1_axi_clk", clk_mux: video_cc, mux: 0xc },
    { name: "video_cc_mvs1_core_clk", clk_mux: video_cc, mux: 0x5 },
    { name: "video_cc_mvsc_core_clk", clk_mux: video_cc, mux: 0x1 },
    { name: "video_cc_mvsc_ctl_axi_clk", clk_mux: video_cc, mux: 0xa },
    { name: "video_cc_venus_ahb_clk", clk_mux: video_cc, mux: 0xf },
    { name: "video_cc_xo_clk", clk_mux: video_cc, mux: 0x8 },
];
