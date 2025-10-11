/**
 * ChatTimeline - Message list with different renderers
 */

import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { tokens } from '../theme/tokens';
import type { Theme } from '../theme/themes';
import type { Message } from '../state/appStore';
import { AnalysisCard } from './AnalysisCard';

interface ChatTimelineProps {
  messages: Message[];
  theme: Theme;
}

export const ChatTimeline: React.FC<ChatTimelineProps> = ({ messages, theme }) => {
  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const delay = index * 50;

    if (item.kind === 'toast') {
      return (
        <Animated.View
          entering={FadeIn.duration(tokens.durations.s).delay(delay)}
          style={styles.toastContainer}
        >
          <BlurView intensity={30} style={styles.toast}>
            <View
              style={[
                styles.toastInner,
                {
                  backgroundColor: theme.colors.glow + '20',
                  borderColor: theme.colors.glow,
                },
              ]}
            >
              <Text
                style={[
                  styles.toastText,
                  {
                    color: theme.colors.glow,
                  },
                ]}
              >
                {item.text}
              </Text>
            </View>
          </BlurView>
        </Animated.View>
      );
    }

    if (item.kind === 'analysis' && item.sections) {
      return (
        <Animated.View
          entering={SlideInDown.duration(tokens.durations.s).delay(delay)}
          style={styles.analysisContainer}
        >
          <AnalysisCard sections={item.sections} theme={theme} />
        </Animated.View>
      );
    }

    // Regular text bubble
    const isUser = item.role === 'user';
    return (
      <Animated.View
        entering={SlideInDown.duration(tokens.durations.s).delay(delay)}
        style={[
          styles.bubbleContainer,
          isUser ? styles.bubbleContainerUser : styles.bubbleContainerAssistant,
        ]}
      >
        <BlurView intensity={20} style={styles.bubble}>
          <TouchableOpacity activeOpacity={0.8}>
            <View
              style={[
                styles.bubbleInner,
                {
                  backgroundColor: isUser ? theme.colors.primary + '15' : theme.colors.cardBg,
                  borderColor: isUser ? theme.colors.primary : theme.colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.bubbleText,
                  {
                    color: theme.colors.text,
                  },
                ]}
              >
                {item.text}
              </Text>
            </View>
          </TouchableOpacity>
        </BlurView>
      </Animated.View>
    );
  };

  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={renderMessage}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      inverted={false}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.lg,
  },
  toastContainer: {
    alignItems: 'center',
    marginVertical: tokens.spacing.sm,
  },
  toast: {
    borderRadius: tokens.radius.full,
    overflow: 'hidden',
  },
  toastInner: {
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
    borderWidth: 1,
    borderRadius: tokens.radius.full,
  },
  toastText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  analysisContainer: {
    marginVertical: tokens.spacing.md,
  },
  bubbleContainer: {
    marginVertical: tokens.spacing.sm,
    maxWidth: '80%',
  },
  bubbleContainerUser: {
    alignSelf: 'flex-end',
  },
  bubbleContainerAssistant: {
    alignSelf: 'flex-start',
  },
  bubble: {
    borderRadius: tokens.radius.lg,
    overflow: 'hidden',
  },
  bubbleInner: {
    padding: tokens.spacing.md,
    borderWidth: 1,
    borderRadius: tokens.radius.lg,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 22,
  },
});

