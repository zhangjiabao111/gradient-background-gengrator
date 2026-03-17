// 色彩推荐服务

// 颜色转换工具函数
const hexToHsl = (hex: string): [number, number, number] => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [0, 0, 0];

  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }

    h /= 6;
  }

  return [h * 360, s * 100, l * 100];
};

const hslToHex = (h: number, s: number, l: number): string => {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

// 色彩推荐算法
export const getRecommendedColors = (baseColor: string): string[] => {
  const [h, s, l] = hexToHsl(baseColor);
  const recommendations: string[] = [];

  // 1. 单色组合 - 不同明度和饱和度
  const monochromatic = [
    hslToHex(h, s, Math.min(90, l + 20)), // 更亮
    hslToHex(h, s, Math.max(10, l - 20)), // 更暗
    hslToHex(h, Math.min(100, s + 20), l), // 更饱和
    hslToHex(h, Math.max(20, s - 20), l), // 更不饱和
  ];
  recommendations.push(...monochromatic);

  // 2. 类似色组合 - 色相相差30度左右
  const analogous = [
    hslToHex((h + 30) % 360, s, l),
    hslToHex((h - 30 + 360) % 360, s, l),
  ];
  recommendations.push(...analogous);

  // 3. 互补色组合 - 色相相差180度
  const complementary = [
    hslToHex((h + 180) % 360, s, l),
  ];
  recommendations.push(...complementary);

  // 4. 三色组合 - 色相相差120度
  const triadic = [
    hslToHex((h + 120) % 360, s, l),
    hslToHex((h + 240) % 360, s, l),
  ];
  recommendations.push(...triadic);

  // 去重并限制数量
  return [...new Set(recommendations)].slice(0, 8);
};

// 生成渐变色彩组合
export const generateGradientColors = (baseColor: string, count: number = 2): string[] => {
  const [h, s, l] = hexToHsl(baseColor);
  const colors: string[] = [baseColor];

  // 生成均匀分布的色彩
  for (let i = 1; i < count; i++) {
    const hue = (h + (i * 360) / count) % 360;
    colors.push(hslToHex(hue, s, l));
  }

  return colors;
};