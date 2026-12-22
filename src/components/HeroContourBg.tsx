/**
 * Static, whisper-soft topographic contour background inspired by
 * Matplotlib elevation plots and fine architectural prints.
 * Zero dots, zero motion, razor-sharp vector lines.
 */
export function HeroContourBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage:
          'radial-gradient(ellipse 92% 86% at 50% 50%, rgba(0,0,0,0.45) 0%, #000 58%, rgba(0,0,0,0.18) 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 92% 86% at 50% 50%, rgba(0,0,0,0.45) 0%, #000 58%, rgba(0,0,0,0.18) 100%)',
      }}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="h-full w-full"
      >
        {/* Left-edge organic contour elevation rings */}
        <g stroke="#111113" strokeWidth="1">
          <path
            d="M-180 620 C-40 520, 60 390, 210 340 C 370 286, 460 150, 390 10 C 340 -90, 120 -130, -140 -90"
            strokeOpacity="0.065"
          />
          <path
            d="M-160 560 C-35 470, 50 355, 175 310 C 315 260, 390 140, 330 20 C 285 -68, 95 -95, -120 -60"
            strokeOpacity="0.08"
          />
          <path
            d="M-140 500 C-30 420, 42 320, 145 280 C 260 235, 322 135, 274 34 C 236 -42, 72 -62, -100 -34"
            strokeOpacity="0.095"
          />
          <path
            d="M-120 440 C-24 370, 34 285, 114 250 C 208 210, 256 128, 218 48 C 188 -16, 48 -32, -80 -8"
            stroke="#881F35"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
          <path
            d="M-98 378 C-16 322, 28 248, 86 218 C 156 182, 192 120, 164 62 C 142 16, 30 0, -60 18"
            strokeOpacity="0.09"
          />
          <path
            d="M-76 314 C-10 272, 22 212, 60 188 C 108 158, 132 114, 112 74 C 98 44, 14 34, -42 46"
            strokeOpacity="0.075"
          />
        </g>

        {/* Right-bottom sweeping elevation field */}
        <g stroke="#111113" strokeWidth="1">
          <path
            d="M 1620 260 C 1460 320, 1340 430, 1190 480 C 1010 540, 910 690, 980 860 C 1040 1000, 1320 1030, 1600 960"
            strokeOpacity="0.06"
          />
          <path
            d="M 1600 325 C 1455 378, 1345 478, 1218 522 C 1062 575, 978 708, 1038 852 C 1090 976, 1330 1000, 1575 935"
            strokeOpacity="0.078"
          />
          <path
            d="M 1580 390 C 1450 438, 1352 526, 1244 564 C 1112 610, 1042 724, 1094 844 C 1138 946, 1340 965, 1550 910"
            stroke="#881F35"
            strokeOpacity="0.17"
            strokeWidth="1.2"
          />
          <path
            d="M 1560 456 C 1444 498, 1360 572, 1270 606 C 1162 645, 1106 740, 1148 836 C 1184 916, 1348 932, 1525 884"
            strokeOpacity="0.095"
          />
          <path
            d="M 1538 522 C 1438 558, 1368 620, 1296 648 C 1210 680, 1168 756, 1202 828 C 1230 886, 1356 898, 1498 858"
            strokeOpacity="0.08"
          />
          <path
            d="M 1516 590 C 1432 618, 1378 666, 1322 688 C 1258 712, 1228 770, 1254 820 C 1274 858, 1362 866, 1472 832"
            strokeOpacity="0.065"
          />
        </g>

        {/* Long subtle hairline cross-contour sweeping horizon */}
        <path
          d="M -60 720 C 260 640, 480 790, 790 680 C 1070 580, 1220 430, 1520 470"
          stroke="#111113"
          strokeOpacity="0.055"
          strokeWidth="1"
        />
        <path
          d="M -40 160 C 290 250, 560 70, 880 180 C 1140 270, 1290 120, 1500 150"
          stroke="#111113"
          strokeOpacity="0.05"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
