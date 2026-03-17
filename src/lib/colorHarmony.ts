/**
 * 色彩和谐理论 - 色彩推荐算法
 * 基于色轮的色彩关系计算最佳配色方案
 */

export type HarmonyType = 
  | 'complementary'      // 互补色 (180°)
  | 'analogous'          // 类似色 (±30°)
  | 'triadic'            // 三角色 (120°)
  | 'split-complementary' // 分裂互补色 (150° & 210°)
  | 'tetradic'           // 四角色 (90° 间隔)
  | 'monochromatic';     // 单色 (相同色相)

export interface HarmonyRule {
  type: HarmonyType;
  name: string;
  description: string;
  angles: number[]; // 相对于基色的角度偏移
}

export const harmonyRules: HarmonyRule[] = [
  {
    type: 'complementary',
    name: '互补色',
    description: '色轮上相对的颜色，产生强烈对比',
    angles: [0, 180]
  },
  {
    type: 'analogous',
    name: '类似色',
    description: '色轮上相邻的颜色，和谐统一',
    angles: [-30, 0, 30]
  },
  {
    type: 'triadic',
    name: '三角色',
    description: '色轮上等距的三种颜色，平衡且丰富',
    angles: [0, 120, 240]
  },
  {
    type: 'split-complementary',
    name: '分裂互补色',
    description: '基色和互补色两侧的颜色，对比但柔和',
    angles: [0, 150, 210]
  },
  {
    type: 'tetradic',
    name: '四角色',
    description: '色轮上形成矩形的四种颜色，丰富多彩',
    angles: [0, 90, 180, 270]
  },
  {
    type: 'monochromatic',
    name: '单色',
    description: '相同色相的不同明度和饱和度',
    angles: [0, 0, 0]
  }
];

/**
 * HSL 颜色接口
 */
export interface HSLColor {
  h: number; // 色相 0-360
  s: number; // 饱和度 0-100
  l: number; // 明度 0-100
}

/**
 * 将 Hex 颜色转换为 HSL
 */
export function hexToHsl(hex: string): HSLColor {
  // 移除 # 号
  hex = hex.replace(/^#/, '');
  
  // 解析 RGB
  let r: number, g: number, b: number;
  
  if (hex.length === 3) {
    r = parseInt(hex[0] + hex[0], 16) / 255;
    g = parseInt(hex[1] + hex[1], 16) / 255;
    b = parseInt(hex[2] + hex[2], 16) / 255;
  } else {
    r = parseInt(hex.substring(0, 2), 16) / 255;
    g = parseInt(hex.substring(2, 4), 16) / 255;
    b = parseInt(hex.substring(4, 6), 16) / 255;
  }
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

/**
 * 将 HSL 颜色转换为 Hex
 */
export function hslToHex(hsl: HSLColor): string {
  const h = hsl.h / 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;
  
  let r: number, g: number, b: number;
  
  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  
  const toHex = (c: number) => {
    const hex = Math.round(c * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/**
 * 根据色彩和谐规则生成配色方案
 */
export function generateHarmonyColors(
  baseColor: string, 
  harmonyType: HarmonyType,
  count: number = 2
): string[] {
  const baseHsl = hexToHsl(baseColor);
  const rule = harmonyRules.find(r => r.type === harmonyType);
  
  if (!rule) return [baseColor];
  
  const colors: string[] = [];
  
  for (let i = 0; i < count; i++) {
    if (harmonyType === 'monochromatic') {
      // 单色模式：调整明度和饱和度
      const l = Math.max(20, Math.min(80, baseHsl.l + (i - count/2) * 20));
      const s = Math.max(30, Math.min(100, baseHsl.s + (i % 2) * 20));
      colors.push(hslToHex({ h: baseHsl.h, s, l }));
    } else {
      // 其他模式：基于角度偏移
      const angleIndex = i % rule.angles.length;
      const h = (baseHsl.h + rule.angles[angleIndex] + 360) % 360;
      colors.push(hslToHex({ h, s: baseHsl.s, l: baseHsl.l }));
    }
  }
  
  return colors;
}

/**
 * 获取推荐的配色方案（智能选择最佳和谐类型）
 */
export function getRecommendedHarmony(baseColor: string): {
  type: HarmonyType;
  colors: string[];
  name: string;
  description: string;
} {
  const hsl = hexToHsl(baseColor);
  
  // 根据基色特性推荐最佳和谐类型
  let recommendedType: HarmonyType = 'complementary';
  
  // 饱和度较低的颜色适合类似色或单色
  if (hsl.s < 30) {
    recommendedType = 'analogous';
  } 
  // 明度适中的颜色适合三角色
  else if (hsl.l >= 30 && hsl.l <= 70 && hsl.s >= 50) {
    recommendedType = 'triadic';
  }
  // 鲜艳的颜色适合分裂互补色
  else if (hsl.s >= 70) {
    recommendedType = 'split-complementary';
  }
  
  const rule = harmonyRules.find(r => r.type === recommendedType)!;
  const colors = generateHarmonyColors(baseColor, recommendedType, 2);
  
  return {
    type: recommendedType,
    colors,
    name: rule.name,
    description: rule.description
  };
}

/**
 * 获取所有和谐类型的配色预览
 */
export function getAllHarmonyPreviews(baseColor: string): {
  type: HarmonyType;
  name: string;
  description: string;
  colors: string[];
}[] {
  return harmonyRules.map(rule => ({
    type: rule.type,
    name: rule.name,
    description: rule.description,
    colors: generateHarmonyColors(baseColor, rule.type, 2)
  }));
}

/**
 * 计算两种颜色的和谐度评分 (0-100)
 */
export function calculateHarmonyScore(color1: string, color2: string): number {
  const hsl1 = hexToHsl(color1);
  const hsl2 = hexToHsl(color2);
  
  // 计算色相差异
  let hueDiff = Math.abs(hsl1.h - hsl2.h);
  if (hueDiff > 180) hueDiff = 360 - hueDiff;
  
  // 基于色彩和谐理论评分
  const idealAngles = [0, 30, 60, 90, 120, 150, 180];
  const minAngleDiff = Math.min(...idealAngles.map(a => Math.abs(hueDiff - a)));
  
  // 色相评分 (70%)
  const hueScore = Math.max(0, 100 - minAngleDiff * 2);
  
  // 饱和度相似度评分 (15%)
  const satScore = 100 - Math.abs(hsl1.s - hsl2.s);
  
  // 明度对比度评分 (15%)
  const lightDiff = Math.abs(hsl1.l - hsl2.l);
  const lightScore = lightDiff > 30 ? 100 : lightDiff * 3.33;
  
  return Math.round(hueScore * 0.7 + satScore * 0.15 + lightScore * 0.15);
}

/**
 * 在色轮上获取指定角度的颜色
 */
export function getColorOnWheel(centerColor: string, angle: number): string {
  const hsl = hexToHsl(centerColor);
  const newHue = (hsl.h + angle + 360) % 360;
  return hslToHex({ h: newHue, s: hsl.s, l: hsl.l });
}
