import { getRecommendedColors, generateGradientColors } from './colorRecommendation';

// 测试色彩推荐服务
describe('Color Recommendation Service', () => {
  // 测试 getRecommendedColors 函数
  describe('getRecommendedColors', () => {
    it('should return an array of recommended colors', () => {
      const baseColor = '#FF0000'; // 红色
      const recommendations = getRecommendedColors(baseColor);
      
      expect(Array.isArray(recommendations)).toBe(true);
      expect(recommendations.length).toBeGreaterThan(0);
      expect(recommendations.length).toBeLessThanOrEqual(8);
      
      // 检查所有返回值是否为有效的十六进制颜色
      recommendations.forEach(color => {
        expect(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)).toBe(true);
      });
    });

    it('should return different recommendations for different base colors', () => {
      const redRecommendations = getRecommendedColors('#FF0000');
      const blueRecommendations = getRecommendedColors('#0000FF');
      
      expect(redRecommendations).not.toEqual(blueRecommendations);
    });
  });

  // 测试 generateGradientColors 函数
  describe('generateGradientColors', () => {
    it('should return an array of gradient colors', () => {
      const baseColor = '#FF0000'; // 红色
      const gradientColors = generateGradientColors(baseColor, 3);
      
      expect(Array.isArray(gradientColors)).toBe(true);
      expect(gradientColors.length).toBe(3);
      expect(gradientColors[0]).toBe(baseColor);
      
      // 检查所有返回值是否为有效的十六进制颜色
      gradientColors.forEach(color => {
        expect(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)).toBe(true);
      });
    });

    it('should return different gradient colors for different counts', () => {
      const baseColor = '#FF0000';
      const gradientColors2 = generateGradientColors(baseColor, 2);
      const gradientColors3 = generateGradientColors(baseColor, 3);
      
      expect(gradientColors2.length).toBe(2);
      expect(gradientColors3.length).toBe(3);
      expect(gradientColors2).not.toEqual(gradientColors3);
    });
  });
});