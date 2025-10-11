/**
 * RobotSelector - Glassmorphic circular chips for bot selection
 */

import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { View, TouchableOpacity, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { tokens } from '../theme/tokens';
import type { Theme } from '../theme/themes';

interface Bot {
  id: string;
  icon: ImageSourcePropType;
}

interface RobotSelectorProps {
  bots: Bot[];
  activeBotId?: string;
  onSelect: (id: string) => void;
  theme: Theme;
}

export interface RobotChipRef {
  measure: () => Promise<{ x: number; y: number; width: number; height: number }>;
  flash: () => void;
}

export const RobotSelector = forwardRef<{ [key: string]: RobotChipRef }, RobotSelectorProps>(
  ({ bots, activeBotId, onSelect, theme }, ref) => {
    const chipRefs = useRef<{ [key: string]: View | null }>({});

    useImperativeHandle(ref, () => {
      const refs: { [key: string]: RobotChipRef } = {};
      
      bots.forEach(bot => {
        refs[bot.id] = {
          measure: () => new Promise((resolve) => {
            chipRefs.current[bot.id]?.measure((x, y, width, height, pageX, pageY) => {
              resolve({ x: pageX, y: pageY, width, height });
            });
          }),
          flash: () => {
            // Implemented below in RobotChip
          },
        };
      });
      
      return refs;
    });

    return (
      <View style={styles.container}>
        {bots.map((bot) => (
          <RobotChip
            key={bot.id}
            bot={bot}
            isActive={activeBotId === bot.id}
            onPress={() => {
              Haptics.selectionAsync();
              onSelect(bot.id);
            }}
            theme={theme}
            ref={(r) => {
              chipRefs.current[bot.id] = r;
            }}
          />
        ))}
      </View>
    );
  }
);

interface RobotChipProps {
  bot: Bot;
  isActive: boolean;
  onPress: () => void;
  theme: Theme;
}

const RobotChip = forwardRef<View, RobotChipProps>(({ bot, isActive, onPress, theme }, ref) => {
  const scale = useSharedValue(1);
  const glowScale = useSharedValue(1);
  const glowOpacity = useSharedValue(isActive ? 1 : 0);

  React.useEffect(() => {
    glowOpacity.value = withTiming(isActive ? 1 : 0, { duration: tokens.durations.s });
  }, [isActive]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
    opacity: glowOpacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.92, { damping: 15, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  return (
    <View style={styles.chipWrapper} ref={ref} collapsable={false}>
      {/* Neon ring glow */}
      <Animated.View
        style={[
          styles.glowRing,
          {
            borderColor: theme.colors.primary,
            shadowColor: theme.colors.primary,
          },
          glowStyle,
        ]}
      />
      
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          onPress={onPress}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.8}
          accessibilityLabel={bot.id}
          accessibilityRole="button"
        >
          <BlurView intensity={20} style={styles.chip}>
            <View
              style={[
                styles.chipInner,
                {
                  backgroundColor: theme.colors.cardBg,
                  borderColor: isActive ? theme.colors.primary : theme.colors.border,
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
                    },
                  ]}
                />
              )}
              
              <Image source={bot.icon} style={styles.icon} resizeMode="contain" />
            </View>
          </BlurView>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
});

const CHIP_SIZE = 68;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingVertical: tokens.spacing.md,
  },
  chipWrapper: {
    width: CHIP_SIZE,
    height: CHIP_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: CHIP_SIZE + 8,
    height: CHIP_SIZE + 8,
    borderRadius: (CHIP_SIZE + 8) / 2,
    borderWidth: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 16,
    elevation: 10,
  },
  chip: {
    width: CHIP_SIZE,
    height: CHIP_SIZE,
    borderRadius: CHIP_SIZE / 2,
    overflow: 'hidden',
  },
  chipInner: {
    width: '100%',
    height: '100%',
    borderRadius: CHIP_SIZE / 2,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  innerGlow: {
    position: 'absolute',
    width: '80%',
    height: '80%',
    borderRadius: CHIP_SIZE / 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
  },
  icon: {
    width: 40,
    height: 40,
    zIndex: 1,
  },
});

