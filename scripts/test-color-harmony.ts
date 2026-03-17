/**
 * 色彩和谐算法测试脚本
 * 运行: npx ts-node scripts/test-color-harmony.ts
 */

import {
  hexToHsl,
  hslToHex,
  generateHarmonyColors,
  getRecommendedHarmony,
  getAllHarmonyPreviews,
  calculateHarmonyScore,
  getColorOnWheel,
  harmonyRules,
  type HarmonyType
} from '../src/lib/colorHarmony';

// 简单的测试框架
let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function describe(name: string, fn: () => void) {
  console.log(`\n📦 ${name}`);
  fn();
}

function it(name: string, fn: () => void) {
  totalTests++;
  try {
    fn();
    passedTests++;
    console.log(`  ✅ ${name}`);
  } catch (error) {
    failedTests++;
    console.log(`  ❌ ${name}`);
    console.error(`     ${error}`);
  }
}

function expect(actual: any) {
  return {
    toBe(expected: any) {
      if (actual !== expected) {
        throw new Error(`Expected ${expected} but got ${actual}`);
      }
    },
    toEqual(expected: any) {
      if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        throw new Error(`Expected ${JSON.stringify(expected)} but got ${JSON.stringify(actual)}`);
      }
    },
    toBeGreaterThan(expected: number) {
      if (!(actual > expected)) {
        throw new Error(`Expected ${actual} to be greater than ${expected}`);
      }
    },
    toBeGreaterThanOrEqual(expected: number) {
      if (!(actual >= expected)) {
        throw new Error(`Expected ${actual} to be greater than or equal to ${expected}`);
      }
    },
    toBeLessThan(expected: number) {
      if (!(actual < expected)) {
        throw new Error(`Expected ${actual} to be less than ${expected}`);
      }
    },
    toBeDefined() {
      if (actual === undefined) {
        throw new Error(`Expected value to be defined`);
      }
    },
    toHaveLength(expected: number) {
      if (actual.length !== expected) {
        throw new Error(`Expected length ${expected} but got ${actual.length}`);
      }
    }
  };
}

// 运行测试
console.log('🧪 色彩和谐算法测试开始...\n');

describe('hexToHsl', () => {
  it('应该正确转换红色', () => {
    const result = hexToHsl('#FF0000');
    expect(result.h).toBe(0);
    expect(result.s).toBe(100);
    expect(result.l).toBe(50);
  });

  it('应该正确转换绿色', () => {
    const result = hexToHsl('#00FF00');
    expect(result.h).toBe(120);
    expect(result.s).toBe(100);
    expect(result.l).toBe(50);
  });

  it('应该正确转换蓝色', () => {
    const result = hexToHsl('#0000FF');
    expect(result.h).toBe(240);
    expect(result.s).toBe(100);
    expect(result.l).toBe(50);
  });

  it('应该正确转换白色', () => {
    const result = hexToHsl('#FFFFFF');
    expect(result.l).toBe(100);
  });

  it('应该正确转换黑色', () => {
    const result = hexToHsl('#000000');
    expect(result.l).toBe(0);
  });
});

describe('hslToHex', () => {
  it('应该正确转换回红色', () => {
    const result = hslToHex({ h: 0, s: 100, l: 50 });
    expect(result).toBe('#FF0000');
  });

  it('应该正确转换回绿色', () => {
    const result = hslToHex({ h: 120, s: 100, l: 50 });
    expect(result).toBe('#00FF00');
  });

  it('应该正确转换回蓝色', () => {
    const result = hslToHex({ h: 240, s: 100, l: 50 });
    expect(result).toBe('#0000FF');
  });
});

describe('颜色转换往返', () => {
  it('应该保持颜色一致性', () => {
    const testColors = ['#FF5733', '#33FF57', '#3357FF', '#FF33F5', '#F5FF33'];
    testColors.forEach(color => {
      const hsl = hexToHsl(color);
      const backToHex = hslToHex(hsl);
      // 允许小误差
      const original = parseInt(color.slice(1), 16);
      const converted = parseInt(backToHex.slice(1), 16);
      const diff = Math.abs(original - converted);
      if (diff > 100) {
        throw new Error(`Color conversion failed for ${color}, got ${backToHex}`);
      }
    });
  });
});

describe('generateHarmonyColors', () => {
  it('应该生成互补色', () => {
    const colors = generateHarmonyColors('#FF0000', 'complementary', 2);
    expect(colors).toHaveLength(2);
    expect(colors[0]).toBe('#FF0000');
    expect(colors[1]).toBeDefined();
  });

  it('应该生成类似色', () => {
    const colors = generateHarmonyColors('#FF0000', 'analogous', 3);
    expect(colors).toHaveLength(3);
  });

  it('应该生成三角色', () => {
    const colors = generateHarmonyColors('#FF0000', 'triadic', 3);
    expect(colors).toHaveLength(3);
  });

  it('应该生成单色', () => {
    const colors = generateHarmonyColors('#FF0000', 'monochromatic', 3);
    expect(colors).toHaveLength(3);
    // 单色应该有相同的色相
    colors.forEach(color => {
      const hsl = hexToHsl(color);
      expect(Math.abs(hsl.h - 0) < 5 || Math.abs(hsl.h - 360) < 5).toBe(true);
    });
  });
});

describe('getRecommendedHarmony', () => {
  it('应该返回推荐结果', () => {
    const result = getRecommendedHarmony('#FF5733');
    expect(result.type).toBeDefined();
    expect(result.colors).toHaveLength(2);
    expect(result.name).toBeDefined();
    expect(result.description).toBeDefined();
  });

  it('应该根据饱和度推荐类似色', () => {
    // 低饱和度颜色应该推荐类似色
    const result = getRecommendedHarmony('#808080');
    expect(result.type).toBe('analogous');
  });
});

describe('getAllHarmonyPreviews', () => {
  it('应该返回所有和谐类型', () => {
    const previews = getAllHarmonyPreviews('#FF0000');
    expect(previews).toHaveLength(harmonyRules.length);
    previews.forEach(preview => {
      expect(preview.type).toBeDefined();
      expect(preview.name).toBeDefined();
      expect(preview.description).toBeDefined();
      expect(preview.colors).toHaveLength(2);
    });
  });
});

describe('calculateHarmonyScore', () => {
  it('相同颜色应该得高分', () => {
    const score = calculateHarmonyScore('#FF0000', '#FF0000');
    expect(score).toBeGreaterThan(80);
  });

  it('互补色应该得较高分', () => {
    const score = calculateHarmonyScore('#FF0000', '#00FFFF');
    expect(score).toBeGreaterThan(60);
  });

  it('返回的分数应该在0-100范围内', () => {
    const score1 = calculateHarmonyScore('#FF0000', '#00FF00');
    const score2 = calculateHarmonyScore('#0000FF', '#FFFF00');
    expect(score1).toBeGreaterThanOrEqual(0);
    expect(score1).toBeLessThan(101);
    expect(score2).toBeGreaterThanOrEqual(0);
    expect(score2).toBeLessThan(101);
  });
});

describe('getColorOnWheel', () => {
  it('应该返回正确的角度颜色', () => {
    // 红色 + 120度 = 绿色
    const result = getColorOnWheel('#FF0000', 120);
    const hsl = hexToHsl(result);
    expect(Math.abs(hsl.h - 120) < 5).toBe(true);
  });

  it('应该处理360度循环', () => {
    const result = getColorOnWheel('#FF0000', 360);
    const hsl = hexToHsl(result);
    expect(Math.abs(hsl.h - 0) < 5 || Math.abs(hsl.h - 360) < 5).toBe(true);
  });
});

describe('harmonyRules', () => {
  it('应该包含所有和谐规则', () => {
    expect(harmonyRules).toHaveLength(6);
  });
});

// 性能测试
describe('性能测试', () => {
  it('应该能快速生成颜色', () => {
    const start = Date.now();
    for (let i = 0; i < 1000; i++) {
      generateHarmonyColors('#FF5733', 'complementary', 2);
    }
    const duration = Date.now() - start;
    console.log(`     生成1000次互补色耗时: ${duration}ms`);
    expect(duration).toBeLessThan(1000); // 应该小于1秒
  });
});

// 演示测试
describe('色彩推荐演示', () => {
  it('应该展示各种和谐类型的效果', () => {
    console.log('\n     🎨 色彩推荐演示:');
    const baseColor = '#5135FF'; // 紫色
    console.log(`     基色: ${baseColor}`);
    
    harmonyRules.forEach(rule => {
      const colors = generateHarmonyColors(baseColor, rule.type, 2);
      console.log(`     ${rule.name}: ${colors.join(' → ')}`);
    });
    
    // 智能推荐
    const recommendation = getRecommendedHarmony(baseColor);
    console.log(`\n     💡 智能推荐: ${recommendation.name}`);
    console.log(`        ${recommendation.description}`);
    console.log(`        配色: ${recommendation.colors.join(' → ')}`);
  });
});

// 输出测试结果
console.log('\n' + '='.repeat(50));
console.log(`📊 测试结果: ${passedTests}/${totalTests} 通过`);
if (failedTests > 0) {
  console.log(`❌ 失败: ${failedTests}`);
}
console.log('='.repeat(50));
