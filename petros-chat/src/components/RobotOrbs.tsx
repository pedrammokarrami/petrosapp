/**
 * RobotOrbs - 2x2 grid of glassmorphic bot orbs
 */

import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import Svg, { Circle } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import type { Theme } from '../theme/themes';
import type { BotId } from '../state/appStore';
import { tokens } from '../theme/tokens';

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

interface RobotOrbsProps {
  active: BotId;
  onSelect: (b: BotId) => void;
  theme: Theme;
}

const BOTS: Array<{ id: BotId; label: string }> = [
  { id: 'care', label: 'Care AI' },
  { id: 'vet', label: 'Vet AI' },
  { id: 'diet', label: 'Diet AI' },
  { id: 'behavior', label: 'Behavior AI' },
];

export interface OrbRef {
  measure: () => Promise<{ x: number; y: number; width: number; height: number }>;
  flash: () => void;
}

export const RobotOrbs = forwardRef<Record<BotId, OrbRef>, RobotOrbsProps>(
  ({ active, onSelect, theme }, ref) => {
    const orbRefs = useRef<Record<BotId, View | null>>({} as any);
    const flashScales = useRef<Record<BotId, Animated.SharedValue<number>>>({} as any);

    // Initialize flash scale values
    BOTS.forEach((bot) => {
      if (!flashScales.current[bot.id]) {
        flashScales.current[bot.id] = useSharedValue(1);
      }
    });

    useImperativeHandle(ref, () => {
      const refs: Record<BotId, OrbRef> = {} as any;
      
      BOTS.forEach((bot) => {
        refs[bot.id] = {
          measure: () => new Promise((resolve) => {
            orbRefs.current[bot.id]?.measure((x, y, width, height, pageX, pageY) => {
              resolve({ x: pageX, y: pageY, width, height });
            });
          }),
          flash: () => {
            flashScales.current[bot.id].value = withSequence(
              withTiming(1.12, { duration: 100 }),
              withTiming(1, { duration: 150 })
            );
          },
        };
      });
      
      return refs;
    });

    return (
      <View style={styles.grid}>
        {BOTS.map((bot) => (
          <Orb
            key={bot.id}
            bot={bot}
            isActive={active === bot.id}
            onPress={() => {
              Haptics.selectionAsync();
              onSelect(bot.id);
            }}
            theme={theme}
            ref={(r) => {
              orbRefs.current[bot.id] = r;
            }}
            flashScale={flashScales.current[bot.id]}
          />
        ))}
      </View>
    );
  }
);

interface OrbProps {
  bot: { id: BotId; label: string };
  isActive: boolean;
  onPress: () => void;
  theme: Theme;
  flashScale: Animated.SharedValue<number>;
}

const Orb = forwardRef<View, OrbProps>(({ bot, isActive, onPress, theme, flashScale }, ref) => {
  const scale = useSharedValue(1);
  const ringScale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value * flashScale.value }],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ scale: ringScale.value }],
    opacity: isActive ? 1 : 0.3,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 400 });
    if (isActive) {
      ringScale.value = withSequence(
        withTiming(1.1, { duration: 200 }),
        withTiming(1, { duration: 200 })
      );
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  const ORB_SIZE = 128;

  return (
    <View style={styles.orbContainer} ref={ref} collapsable={false}>
      {/* Outer rune ring */}
      <Animated.View style={[styles.runeRing, ringStyle]}>
        <Svg width={ORB_SIZE + 16} height={ORB_SIZE + 16}>
          <Circle
            cx={(ORB_SIZE + 16) / 2}
            cy={(ORB_SIZE + 16) / 2}
            r={(ORB_SIZE + 16) / 2 - 2}
            stroke={theme.colors.primary}
            strokeWidth={2}
            fill="none"
            strokeDasharray="4 8"
          />
        </Svg>
      </Animated.View>

      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.9}
          accessibilityLabel={bot.label}
          accessibilityRole="button"
        >
          <AnimatedBlurView intensity={20} style={styles.orb}>
            <View
              style={[
                styles.orbInner,
                {
                  backgroundColor: theme.colors.primary + '15',
                  borderColor: isActive ? theme.colors.primary : theme.colors.primary + '40',
                },
              ]}
            >
              {/* Inner glow */}
              {isActive && (
                <View
                  style={[
                    styles.innerGlow,
                    {
                      backgroundColor: theme.colors.primary + '30',
                      shadowColor: theme.colors.primary,
                    },
                  ]}
                />
              )}
              
              <Image
                source={require('../assets/icon.png')} // Placeholder
                style={styles.icon}
                resizeMode="contain"
              />
            </View>
          </AnimatedBlurView>
        </TouchableOpacity>
      </Animated.View>

      {/* Label */}
      <Text
        style={[
          styles.label,
          {
            color: isActive ? theme.colors.text : theme.colors.subtext,
          },
        ]}
      >
        {bot.label}
      </Text>
    </View>
  );
});

const ORB_SIZE = 128;

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: tokens.spacing.l,
    gap: tokens.spacing.l,
  },
  orbContainer: {
    width: ORB_SIZE + 20,
    alignItems: 'center',
    marginHorizontal: tokens.spacing.s,
  },
  runeRing: {
    position: 'absolute',
    top: -8,
    left: -8,
  },
  orb: {
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    overflow: 'hidden',
  },
  orbInner: {
    width: '100%',
    height: '100%',
    borderRadius: ORB_SIZE / 2,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  innerGlow: {
    position: 'absolute',
    width: '70%',
    height: '70%',
    borderRadius: ORB_SIZE / 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
  },
  icon: {
    width: 60,
    height: 60,
    zIndex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: tokens.spacing.xs,
    textAlign: 'center',
  },
});

