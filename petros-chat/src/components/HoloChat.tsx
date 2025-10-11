/**
 * HoloChat - Holographic dialog display with dissolve animations
 */

import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import type { Theme } from '../theme/themes';
import type { LastDialog } from '../state/appStore';
import { tokens } from '../theme/tokens';

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

interface HoloChatProps {
  dialog?: LastDialog;
  theme: Theme;
  dialogKey: string;
}

export const HoloChat: React.FC<HoloChatProps> = ({ dialog, theme, dialogKey }) => {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.96);
  const translateY = useSharedValue(12);
  const blurRadius = useSharedValue(10);

  useEffect(() => {
    // Entry animation
    opacity.value = 0;
    scale.value = 0.96;
    translateY.value = 12;
    blurRadius.value = 10;

    opacity.value = withTiming(1, { duration: tokens.durations.s, easing: Easing.out(Easing.cubic) });
    scale.value = withTiming(1, { duration: tokens.durations.s, easing: Easing.out(Easing.cubic) });
    translateY.value = withTiming(0, { duration: tokens.durations.s, easing: Easing.out(Easing.cubic) });
    blurRadius.value = withTiming(0, { duration: tokens.durations.s });
  }, [dialogKey]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { scale: scale.value },
      { translateY: translateY.value },
    ],
  }));

  if (!dialog) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={[styles.emptyText, { color: theme.colors.subtext }]}>
            Select a bot and start chatting...
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, animatedStyle]}>
        {/* Image bubble */}
        {dialog.imageUri && (
          <AnimatedBlurView intensity={20} style={styles.imageBubble}>
            <View
              style={[
                styles.imageBubbleInner,
                {
                  backgroundColor: theme.colors.primary + '15',
                  borderColor: theme.colors.primary + '50',
                },
              ]}
            >
              <Image source={{ uri: dialog.imageUri }} style={styles.image} resizeMode="cover" />
            </View>
          </AnimatedBlurView>
        )}

        {/* Text bubble */}
        {dialog.text && (
          <AnimatedBlurView intensity={20} style={styles.textBubble}>
            <View
              style={[
                styles.textBubbleInner,
                {
                  backgroundColor: theme.colors.primary + '20',
                  borderColor: theme.colors.primary + '60',
                },
              ]}
            >
              <Text style={[styles.text, { color: theme.colors.text }]}>{dialog.text}</Text>
            </View>
          </AnimatedBlurView>
        )}
      </Animated.View>

      {/* Chibi sprite */}
      <Animated.View style={[styles.chibi, { opacity: opacity.value }]}>
        <View
          style={[
            styles.chibiPedestal,
            {
              backgroundColor: theme.colors.glow + '20',
              shadowColor: theme.colors.glow,
            },
          ]}
        />
        <Image
          source={require('../assets/icon.png')} // Placeholder chibi
          style={styles.chibiImage}
          resizeMode="contain"
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.l,
  },
  content: {
    width: '100%',
    alignItems: 'center',
    gap: tokens.spacing.m,
  },
  imageBubble: {
    borderRadius: tokens.radius.xl,
    overflow: 'hidden',
    width: '90%',
  },
  imageBubbleInner: {
    borderWidth: 2,
    borderRadius: tokens.radius.xl,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
  },
  textBubble: {
    borderRadius: tokens.radius.xl,
    overflow: 'hidden',
    maxWidth: '90%',
  },
  textBubbleInner: {
    padding: tokens.spacing.m,
    borderWidth: 2,
    borderRadius: tokens.radius.xl,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
  emptyState: {
    padding: tokens.spacing.l,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
  chibi: {
    position: 'absolute',
    bottom: tokens.spacing.l,
    right: tokens.spacing.l,
    alignItems: 'center',
  },
  chibiPedestal: {
    width: 40,
    height: 8,
    borderRadius: 20,
    marginBottom: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  chibiImage: {
    width: 48,
    height: 48,
  },
});

