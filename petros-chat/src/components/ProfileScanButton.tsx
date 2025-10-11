/**
 * ProfileScanButton - Circular button with vertical scan animation
 */

import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import Svg, { Circle } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import type { Theme } from '../theme/themes';
import { tokens } from '../theme/tokens';

interface ProfileScanButtonProps {
  profilePercent: number;
  theme: Theme;
  onPress?: () => void;
}

const BUTTON_SIZE = 56;

export const ProfileScanButton: React.FC<ProfileScanButtonProps> = ({
  profilePercent,
  theme,
  onPress,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const beamY = useSharedValue(-10);
  const silhouetteOpacity = useSharedValue(1);

  const circumference = 2 * Math.PI * (BUTTON_SIZE / 2 - 2);
  const strokeDashoffset = circumference - (circumference * profilePercent) / 100;

  const handlePress = () => {
    if (isScanning) return;
    
    setIsScanning(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Reset and start scan animation
    beamY.value = -10;
    silhouetteOpacity.value = 0;

    beamY.value = withTiming(
      BUTTON_SIZE + 10,
      {
        duration: tokens.durations.m,
        easing: Easing.out(Easing.cubic),
      },
      (finished) => {
        if (finished) {
          runOnJS(setIsScanning)(false);
          runOnJS(Haptics.notificationAsync)(Haptics.NotificationFeedbackType.Success);
          if (onPress) {
            runOnJS(onPress)();
          }
        }
      }
    );

    silhouetteOpacity.value = withTiming(1, {
      duration: tokens.durations.m,
      easing: Easing.out(Easing.cubic),
    });
  };

  const beamStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: beamY.value }],
  }));

  const silhouetteStyle = useAnimatedStyle(() => ({
    opacity: silhouetteOpacity.value,
  }));

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8} disabled={isScanning}>
      <Animated.View style={styles.container}>
        {/* Progress ring */}
        <Svg width={BUTTON_SIZE} height={BUTTON_SIZE} style={styles.progressRing}>
          <Circle
            cx={BUTTON_SIZE / 2}
            cy={BUTTON_SIZE / 2}
            r={BUTTON_SIZE / 2 - 2}
            stroke={theme.colors.subtext + '40'}
            strokeWidth={2}
            fill="none"
          />
          <Circle
            cx={BUTTON_SIZE / 2}
            cy={BUTTON_SIZE / 2}
            r={BUTTON_SIZE / 2 - 2}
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

        {/* Button */}
        <BlurView intensity={20} style={styles.button}>
          <Animated.View
            style={[
              styles.buttonInner,
              {
                backgroundColor: theme.colors.primary + '20',
                borderColor: theme.colors.primary + '60',
              },
            ]}
          >
            {/* Silhouette */}
            <Animated.View style={[styles.silhouette, silhouetteStyle]}>
              <Svg width={BUTTON_SIZE - 12} height={BUTTON_SIZE - 12}>
                <Circle cx={(BUTTON_SIZE - 12) / 2} cy={16} r={8} fill={theme.colors.text} />
                <Circle cx={(BUTTON_SIZE - 12) / 2} cy={32} r={12} fill={theme.colors.text} />
              </Svg>
            </Animated.View>

            {/* Scan beam */}
            {isScanning && (
              <Animated.View
                style={[
                  styles.beam,
                  {
                    backgroundColor: theme.colors.glow,
                  },
                  beamStyle,
                ]}
              />
            )}
          </Animated.View>
        </BlurView>
      </Animated.View>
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
  silhouette: {
    position: 'absolute',
  },
  beam: {
    position: 'absolute',
    width: '100%',
    height: 3,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
  },
});

