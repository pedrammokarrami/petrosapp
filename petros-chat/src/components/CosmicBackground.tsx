/**
 * Cosmic Background - Animated gradient with particles and fog
 */

import React, { useEffect } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Svg, { Circle } from 'react-native-svg';
import type { Theme } from '../theme/themes';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface CosmicBackgroundProps {
  theme: Theme;
}

export const CosmicBackground: React.FC<CosmicBackgroundProps> = ({ theme }) => {
  const parallaxY = useSharedValue(0);
  const fogOpacity = useSharedValue(0.3);

  useEffect(() => {
    // Subtle parallax animation
    parallaxY.value = withRepeat(
      withTiming(10, { duration: 8000 }),
      -1,
      true
    );
    
    // Fog breathing effect
    fogOpacity.value = withRepeat(
      withTiming(0.6, { duration: 5000 }),
      -1,
      true
    );
  }, []);

  const parallaxStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: parallaxY.value }],
  }));

  const fogStyle = useAnimatedStyle(() => ({
    opacity: fogOpacity.value,
  }));

  // Generate random particles
  const particles = Array.from({ length: 40 }).map((_, i) => ({
    key: i,
    cx: Math.random() * SCREEN_WIDTH,
    cy: Math.random() * SCREEN_HEIGHT,
    r: Math.random() * 2 + 0.5,
    opacity: Math.random() * 0.4 + 0.1,
  }));

  return (
    <>
      {/* Gradient background */}
      <LinearGradient
        colors={[theme.colors.bg, theme.colors.bg + 'E0', theme.colors.bg]}
        style={styles.gradient}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      {/* Animated particles */}
      <Animated.View style={[styles.particlesContainer, parallaxStyle]}>
        <Svg width={SCREEN_WIDTH} height={SCREEN_HEIGHT} style={styles.svg}>
          {particles.map((p) => (
            <Circle
              key={p.key}
              cx={p.cx}
              cy={p.cy}
              r={p.r}
              fill={theme.colors.glow}
              opacity={p.opacity}
            />
          ))}
        </Svg>
      </Animated.View>

      {/* Fog overlay */}
      <Animated.View style={[styles.fog, fogStyle]}>
        <BlurView intensity={12} style={styles.blurView} />
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  particlesContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  svg: {
    ...StyleSheet.absoluteFillObject,
  },
  fog: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: 'none',
  },
  blurView: {
    flex: 1,
  },
});

