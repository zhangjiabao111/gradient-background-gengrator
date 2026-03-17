'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { 
  HarmonyType, 
  harmonyRules, 
  getRecommendedHarmony, 
  getAllHarmonyPreviews,
  hexToHsl,
  hslToHex,
  generateHarmonyColors
} from '@/lib/colorHarmony';
import { Sparkles, Hand, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type SelectionMode = 'free' | 'recommend';

interface ColorWheelProps {
  primaryColor: string;
  secondaryColor: string;
  onPrimaryChange: (color: string) => void;
  onSecondaryChange: (color: string) => void;
  onBothColorsChange?: (colors: [string, string]) => void;
  className?: string;
}

export function ColorWheel({
  primaryColor,
  secondaryColor,
  onPrimaryChange,
  onSecondaryChange,
  onBothColorsChange,
  className
}: ColorWheelProps) {
  const [mode, setMode] = useState<SelectionMode>('free');
  const [selectedHarmony, setSelectedHarmony] = useState<HarmonyType>('complementary');
  const [isDragging, setIsDragging] = useState<'primary' | 'secondary' | null>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  
  const wheelSize = 280;
  const center = wheelSize / 2;
  const radius = wheelSize / 2 - 20;
  
  // 获取当前颜色的HSL值
  const primaryHsl = hexToHsl(primaryColor);
  const secondaryHsl = hexToHsl(secondaryColor);
  
  // 计算颜色在色轮上的位置
  const getPositionFromHue = (hue: number, saturation: number = 100) => {
    const angle = (hue - 90) * (Math.PI / 180); // 从12点钟方向开始
    const r = radius * (saturation / 100);
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle)
    };
  };
  
  // 从位置计算色相
  const getHueFromPosition = (x: number, y: number) => {
    const dx = x - center;
    const dy = y - center;
    let angle = Math.atan2(dy, dx) * (180 / Math.PI);
    angle = (angle + 90 + 360) % 360;
    return Math.round(angle);
  };
  
  // 从位置计算饱和度
  const getSaturationFromPosition = (x: number, y: number) => {
    const dx = x - center;
    const dy = y - center;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return Math.min(100, Math.round((distance / radius) * 100));
  };
  
  // 处理鼠标/触摸事件
  const handleInteraction = useCallback((clientX: number, clientY: number) => {
    if (!wheelRef.current || !isDragging) return;
    
    const rect = wheelRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    
    const hue = getHueFromPosition(x, y);
    const saturation = getSaturationFromPosition(x, y);
    
    if (isDragging === 'primary') {
      const newColor = hslToHex({ h: hue, s: Math.max(20, saturation), l: primaryHsl.l });
      onPrimaryChange(newColor);
      
      // 推荐模式下，自动更新第二个颜色
      if (mode === 'recommend') {
        const recommended = generateHarmonyColors(newColor, selectedHarmony, 2);
        onSecondaryChange(recommended[1]);
      }
    } else if (isDragging === 'secondary' && mode === 'free') {
      const newColor = hslToHex({ h: hue, s: Math.max(20, saturation), l: secondaryHsl.l });
      onSecondaryChange(newColor);
    }
  }, [isDragging, mode, selectedHarmony, primaryHsl.l, secondaryHsl.l, onPrimaryChange, onSecondaryChange]);
  
  // 鼠标事件
  const handleMouseDown = (type: 'primary' | 'secondary') => (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(type);
  };
  
  const handleMouseMove = useCallback((e: MouseEvent) => {
    handleInteraction(e.clientX, e.clientY);
  }, [handleInteraction]);
  
  const handleMouseUp = useCallback(() => {
    setIsDragging(null);
  }, []);
  
  // 触摸事件
  const handleTouchStart = (type: 'primary' | 'secondary') => (_e: React.TouchEvent) => {
    setIsDragging(type);
  };
  
  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (e.touches.length > 0) {
      handleInteraction(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, [handleInteraction]);
  
  // 添加/移除全局事件监听
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);
  
  // 切换模式时更新颜色
  const handleModeChange = (newMode: SelectionMode) => {
    setMode(newMode);
    if (newMode === 'recommend') {
      // 切换到推荐模式时，应用当前选中的和谐规则
      const recommended = generateHarmonyColors(primaryColor, selectedHarmony, 2);
      onSecondaryChange(recommended[1]);
    }
  };
  
  // 切换和谐规则
  const handleHarmonyChange = (harmonyType: HarmonyType) => {
    setSelectedHarmony(harmonyType);
    if (mode === 'recommend') {
      const recommended = generateHarmonyColors(primaryColor, harmonyType, 2);
      onSecondaryChange(recommended[1]);
    }
  };
  
  // 应用智能推荐
  const applySmartRecommendation = () => {
    const recommendation = getRecommendedHarmony(primaryColor);
    setSelectedHarmony(recommendation.type);
    if (onBothColorsChange) {
      onBothColorsChange(recommendation.colors as [string, string]);
    } else {
      onPrimaryChange(recommendation.colors[0]);
      onSecondaryChange(recommendation.colors[1]);
    }
  };
  
  // 生成色轮的锥形渐变背景
  const wheelBackground = `conic-gradient(
    from 0deg,
    hsl(0, 100%, 50%),
    hsl(60, 100%, 50%),
    hsl(120, 100%, 50%),
    hsl(180, 100%, 50%),
    hsl(240, 100%, 50%),
    hsl(300, 100%, 50%),
    hsl(360, 100%, 50%)
  )`;
  
  const primaryPos = getPositionFromHue(primaryHsl.h, primaryHsl.s);
  const secondaryPos = getPositionFromHue(secondaryHsl.h, secondaryHsl.s);
  
  return (
    <div className={cn("space-y-6", className)}>
      {/* 模式切换 */}
      <div className="flex items-center justify-center gap-2 p-1 bg-muted rounded-xl">
        <button
          onClick={() => handleModeChange('free')}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
            mode === 'free' 
              ? "bg-card text-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Hand className="w-4 h-4" />
          自由选择
        </button>
        <button
          onClick={() => handleModeChange('recommend')}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
            mode === 'recommend' 
              ? "bg-card text-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sparkles className="w-4 h-4" />
          推荐选择
        </button>
      </div>
      
      {/* 色轮 */}
      <div className="flex justify-center">
        <div
          ref={wheelRef}
          className="relative rounded-full cursor-crosshair select-none"
          style={{
            width: wheelSize,
            height: wheelSize,
            background: wheelBackground,
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.1), 0 4px 20px rgba(0,0,0,0.1)'
          }}
        >
          {/* 饱和度遮罩 */}
          <div 
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, transparent 0%, rgba(255,255,255,0.3) 100%)'
            }}
          />
          
          {/* 中心点 */}
          <div 
            className="absolute w-2 h-2 bg-white rounded-full shadow-md"
            style={{
              left: center - 4,
              top: center - 4
            }}
          />
          
          {/* 主要颜色选择器 */}
          <div
            className="absolute w-8 h-8 -ml-4 -mt-4 rounded-full border-4 border-white shadow-lg cursor-grab active:cursor-grabbing transition-transform hover:scale-110"
            style={{
              left: primaryPos.x,
              top: primaryPos.y,
              backgroundColor: primaryColor,
              zIndex: isDragging === 'primary' ? 20 : 10
            }}
            onMouseDown={handleMouseDown('primary')}
            onTouchStart={handleTouchStart('primary')}
          >
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-foreground bg-card px-2 py-0.5 rounded shadow-sm whitespace-nowrap">
              主色
            </span>
          </div>
          
          {/* 次要颜色选择器 */}
          <div
            className={cn(
              "absolute w-8 h-8 -ml-4 -mt-4 rounded-full border-4 border-white shadow-lg transition-transform",
              mode === 'free' ? "cursor-grab active:cursor-grabbing hover:scale-110" : ""
            )}
            style={{
              left: secondaryPos.x,
              top: secondaryPos.y,
              backgroundColor: secondaryColor,
              zIndex: isDragging === 'secondary' ? 20 : 10,
              opacity: mode === 'recommend' ? 0.8 : 1
            }}
            onMouseDown={mode === 'free' ? handleMouseDown('secondary') : undefined}
            onTouchStart={mode === 'free' ? handleTouchStart('secondary') : undefined}
          >
            <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-foreground bg-card px-2 py-0.5 rounded shadow-sm whitespace-nowrap">
              {mode === 'recommend' ? '推荐' : '辅色'}
            </span>
          </div>
          
          {/* 连接线（仅在推荐模式显示） */}
          {mode === 'recommend' && (
            <svg
              className="absolute inset-0 pointer-events-none"
              width={wheelSize}
              height={wheelSize}
            >
              <line
                x1={primaryPos.x}
                y1={primaryPos.y}
                x2={secondaryPos.x}
                y2={secondaryPos.y}
                stroke="rgba(0,0,0,0.2)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            </svg>
          )}
        </div>
      </div>
      
      {/* 推荐模式：和谐规则选择 */}
      {mode === 'recommend' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground">选择和谐规则</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={applySmartRecommendation}
              className="h-8 text-xs"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              智能推荐
            </Button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {harmonyRules.map((rule) => (
              <button
                key={rule.type}
                onClick={() => handleHarmonyChange(rule.type)}
                className={cn(
                  "p-3 rounded-xl border-2 text-left transition-all duration-200",
                  selectedHarmony === rule.type
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-muted"
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div 
                    className="w-4 h-4 rounded-full border border-border"
                    style={{
                      background: `linear-gradient(135deg, ${generateHarmonyColors(primaryColor, rule.type, 2).join(', ')})`
                    }}
                  />
                  <span className="text-sm font-medium">{rule.name}</span>
                  {selectedHarmony === rule.type && (
                    <Check className="w-3 h-3 text-primary ml-auto" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {rule.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* 颜色预览 */}
      <div className="flex items-center justify-center gap-4">
        <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
          <div className="flex items-center gap-2">
            <div 
              className="w-12 h-12 rounded-lg border-2 border-border shadow-sm"
              style={{ backgroundColor: primaryColor }}
            />
            <div className="text-xs font-mono text-muted-foreground">
              {primaryColor.toUpperCase()}
            </div>
          </div>
          
          <div className="w-8 h-0.5 bg-border" />
          
          <div className="flex items-center gap-2">
            <div 
              className="w-12 h-12 rounded-lg border-2 border-border shadow-sm"
              style={{ backgroundColor: secondaryColor }}
            />
            <div className="text-xs font-mono text-muted-foreground">
              {secondaryColor.toUpperCase()}
            </div>
          </div>
        </div>
      </div>
      
      {/* 渐变预览 */}
      <div 
        className="h-16 rounded-xl border border-border shadow-sm"
        style={{
          background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`
        }}
      />
    </div>
  );
}

export default ColorWheel;
