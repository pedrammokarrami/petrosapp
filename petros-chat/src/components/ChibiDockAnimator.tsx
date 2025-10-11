/**
 * ChibiDockAnimator - Animated chibi robot that flies along bezier curve to target chip
 */

import React, { forwardRef, useImperativeHandle } from 'react';
import { View, Image, StyleSheet, Dimensions, ImageSourcePropType } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { pointOnCubicBezier, Point } from '../animations/bezier';
import * as Haptics from 'expo-haptics';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface ChibiDockAnimatorProps {
  icon: ImageSourcePropType;
  onComplete?: () => void;
}

export interface ChibiDockAnimatorRef {
  play: (targetRef: { x: number; y: number }) => void;
}

export const ChibiDockAnimator = forwardRef<ChibiDockAnimatorRef, ChibiDockAnimatorProps>(
  ({ icon, onComplete }, ref) => {
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.6);
    const x = useSharedValue(screenWidth * 0.5);
    const y = useSharedValue(screenHeight + 80);
    const rotation = useSharedValue(0);
    const trailOpacity = useSharedValue(0);

    useImperativeHandle(ref, () => ({
      play: async (target: { x: number; y: number }) => {
        const startY = screenHeight + 80;
        const startX = screenWidth * 0.5;

        // Reset position
        x.value = startX;
        y.value = startY;
        opacity.value = 0;
        scale.value = 0.6;
        rotation.value = 0;
        trailOpacity.value = 0;

        // Phase 1: Spawn with bounce (120ms)
        opacity.value = withTiming(1, { duration: 120 });
        scale.value = withSequence(
          withTiming(1.1, { duration: 80, easing: Easing.out(Easing.cubic) }),
          withTiming(1, { duration: 40, easing: Easing.inOut(Easing.cubic) })
        );
        trailOpacity.value = withTiming(1, { duration: 120 });

        // Phase 2: Follow cubic Bezier curve (650ms)
        const targetX = target.x + 34; // Center of chip (68/2)
        const targetY = target.y + 34;

        const p0: Point = { x: startX, y: startY };
        const p1: Point = { x: screenWidth * 0.5, y: screenHeight * 0.72 };
        const p2: Point = { x: targetX, y: targetY + 140 };
        const p3: Point = { x: targetX, y: targetY };

        const duration = 650;
        const startTime = Date.now();

        const animateAlongPath = () => {
          'worklet';
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const t = progress;

          // Calculate position on curve
          const point = pointOnCubicBezier(t, p0, p1, p2, p3);
          x.value = point.x;
          y.value = point.y;

          // Rotation oscillation (sin wave)
          rotation.value = Math.sin(progress * Math.PI * 3) * 15;

          if (progress < 1) {
            // Continue animation
            setTimeout(animateAlongPath, 16);
          } else {
            // Phase 3: Dock and merge
            runOnJS(Haptics.selectionAsync)();
            
            // Flash and merge
            scale.value = withSequence(
              withTiming(1.12, { duration: 100 }),
              withTiming(0.85, { duration: 150 }),
              withTiming(0, { duration: 100 })
            );
            opacity.value = withDelay(250, withTiming(0, { duration: 100 }));
            trailOpacity.value = withTiming(0, { duration: 150 });

            // Complete callback
            setTimeout(() => {
              if (onComplete) {
                runOnJS(onComplete)();
              }
            }, 450);
          }
        };

        setTimeout(animateAlongPath, 120);
      },
    }));

    const animatedStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
      transform: [
        { translateX: x.value - 30 }, // Center icon
        { translateY: y.value - 30 },
        { scale: scale.value },
        { rotate: `${rotation.value}deg` },
      ],
    }));

    const trailStyle = useAnimatedStyle(() => ({
      opacity: trailOpacity.value * 0.4,
      transform: [
        { translateX: x.value - 20 },
        { translateY: y.value - 10 },
      ],
    }));

    return (
      <View style={styles.container} pointerEvents="none">
        {/* Glow trail */}
        <Animated.View style={[styles.trail, trailStyle]}>
          <LinearGradient
            colors={['rgba(124, 92, 255, 0.6)', 'transparent']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={styles.trailGradient}
          />
        </Animated.View>

        {/* Chibi icon */}
        <Animated.View style={[styles.chibi, animatedStyle]}>
          <Image source={icon} style={styles.chibiImage} resizeMode="contain" />
        </Animated.View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
  },
  chibi: {
    position: 'absolute',
    width: 60,
    height: 60,
  },
  chibiImage: {
    width: '100%',
    height: '100%',
  },
  trail: {
    position: 'absolute',
    width: 40,
    height: 80,
  },
  trailGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
  },
});

