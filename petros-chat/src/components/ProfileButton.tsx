/**
 * ProfileButton - Circular button with scanline build animation and progress ring
 */

import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
  Easing,
  useAnimatedStyle,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, Mask, Rect, G } from 'react-native-svg';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { tokens } from '../theme/tokens';
import type { Theme } from '../theme/themes';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

interface ProfileButtonProps {
  profilePercent: number;
  theme: Theme;
  onPress?: () => void;
}

const BUTTON_SIZE = 56;
const ICON_SIZE = 28;

export const ProfileButton: React.FC<ProfileButtonProps> = ({
  profilePercent,
  theme,
  onPress,
}) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const maskY = useSharedValue(-BUTTON_SIZE);
  const glowPulse = useSharedValue(1);
  const particleY = useSharedValue(0);

  const circumference = 2 * Math.PI * (BUTTON_SIZE / 2 - 3);
  const strokeDashoffset = circumference - (circumference * profilePercent) / 100;

  const handlePress = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Scanline animation
    maskY.value = -BUTTON_SIZE;
    maskY.value = withTiming(
      0,
      {
        duration: 700,
        easing: Easing.out(Easing.cubic),
      },
      (finished) => {
        if (finished) {
          // Glow pulse at the end
          glowPulse.value = withSequence(
            withTiming(1.2, { duration: 150 }),
            withTiming(1, { duration: 150 }, (finished) => {
              if (finished) {
                runOnJS(setIsAnimating)(false);
                runOnJS(Haptics.notificationAsync)(Haptics.NotificationFeedbackType.Success);
                if (onPress) {
                  runOnJS(onPress)();
                }
              }
            })
          );
        }
      }
    );

    // Particle animation
    particleY.value = 0;
    particleY.value = withTiming(BUTTON_SIZE, { duration: 700 });
  };

  const maskRectProps = useAnimatedProps(() => ({
    y: maskY.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowPulse.value }],
  }));

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8} disabled={isAnimating}>
      <View style={styles.container}>
        {/* Progress ring */}
        <Svg width={BUTTON_SIZE} height={BUTTON_SIZE} style={styles.progressRing}>
          <Circle
            cx={BUTTON_SIZE / 2}
            cy={BUTTON_SIZE / 2}
            r={BUTTON_SIZE / 2 - 3}
            stroke={theme.colors.border}
            strokeWidth={2}
            fill="none"
          />
          <AnimatedCircle
            cx={BUTTON_SIZE / 2}
            cy={BUTTON_SIZE / 2}
            r={BUTTON_SIZE / 2 - 3}
            stroke={theme.colors.glow}
            strokeWidth={2}
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            rotation="-90"
            origin={`${BUTTON_SIZE / 2}, ${BUTTON_SIZE / 2}`}
          />
        </Svg>

        {/* Button with scanline mask */}
        <BlurView intensity={20} style={styles.button}>
          <Animated.View
            style={[
              styles.buttonInner,
              {
                backgroundColor: theme.colors.cardBg,
                borderColor: theme.colors.border,
              },
              glowStyle,
            ]}
          >
            <Svg width={BUTTON_SIZE} height={BUTTON_SIZE} style={styles.svgMask}>
              <Defs>
                <Mask id="scanMask">
                  {/* White reveals, black hides */}
                  <Rect width={BUTTON_SIZE} height={BUTTON_SIZE} fill="black" />
                  <AnimatedRect
                    width={BUTTON_SIZE}
                    height={BUTTON_SIZE}
                    fill="white"
                    animatedProps={maskRectProps}
                  />
                </Mask>
              </Defs>
              
              <G mask="url(#scanMask)">
                {/* User silhouette icon */}
                <Circle
                  cx={BUTTON_SIZE / 2}
                  cy={BUTTON_SIZE / 2 - 4}
                  r={8}
                  fill={theme.colors.text}
                />
                <Circle
                  cx={BUTTON_SIZE / 2}
                  cy={BUTTON_SIZE / 2 + 14}
                  r={12}
                  fill={theme.colors.text}
                />
              </G>
            </Svg>

            {/* Particles (simplified) */}
            {isAnimating && (
              <View style={styles.particles}>
                <View
                  style={[
                    styles.particle,
                    { backgroundColor: theme.colors.glow + '60' },
                  ]}
                />
                <View
                  style={[
                    styles.particle,
                    { backgroundColor: theme.colors.glow + '40', left: 10 },
                  ]}
                />
              </View>
            )}
          </Animated.View>
        </BlurView>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRing: {
    position: 'absolute',
  },
  button: {
    width: BUTTON_SIZE - 8,
    height: BUTTON_SIZE - 8,
    borderRadius: (BUTTON_SIZE - 8) / 2,
    overflow: 'hidden',
  },
  buttonInner: {
    width: '100%',
    height: '100%',
    borderRadius: (BUTTON_SIZE - 8) / 2,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  svgMask: {
    position: 'absolute',
  },
  particles: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    top: 10,
    left: 20,
  },
});

