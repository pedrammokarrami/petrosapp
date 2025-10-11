/**
 * AnalysisCard - Segmented control with 4 tabs showing analysis sections
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { tokens } from '../theme/tokens';
import type { Theme } from '../theme/themes';

interface AnalysisSection {
  title: string;
  bullets: string[];
}

interface AnalysisCardProps {
  sections: AnalysisSection[];
  theme: Theme;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ sections, theme }) => {
  const [activeTab, setActiveTab] = useState(0);

  if (sections.length !== 4) {
    console.warn('AnalysisCard expects exactly 4 sections');
  }

  const displaySections = sections.slice(0, 4);
  const activeSection = displaySections[activeTab];

  return (
    <BlurView intensity={20} style={styles.card}>
      <View
        style={[
          styles.cardInner,
          {
            backgroundColor: theme.colors.cardBg,
            borderColor: theme.colors.border,
          },
        ]}
      >
        {/* Segmented Control */}
        <View style={styles.tabContainer}>
          {displaySections.map((section, index) => (
            <TouchableOpacity
              key={index}
              style={styles.tab}
              onPress={() => setActiveTab(index)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: activeTab === index ? theme.colors.primary : theme.colors.textSecondary,
                  },
                ]}
              >
                {section.title}
              </Text>
              {activeTab === index && (
                <Animated.View
                  style={[
                    styles.tabUnderline,
                    {
                      backgroundColor: theme.colors.primary,
                      shadowColor: theme.colors.primary,
                    },
                  ]}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {activeSection.bullets.slice(0, 6).map((bullet, index) => (
            <View key={index} style={styles.bulletRow}>
              <View
                style={[
                  styles.bulletDot,
                  {
                    backgroundColor: theme.colors.glow,
                  },
                ]}
              />
              <Text
                style={[
                  styles.bulletText,
                  {
                    color: theme.colors.text,
                  },
                ]}
              >
                {bullet}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: tokens.radius.lg,
    overflow: 'hidden',
    marginVertical: tokens.spacing.md,
  },
  cardInner: {
    borderWidth: 1,
    borderRadius: tokens.radius.lg,
    padding: tokens.spacing.md,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: tokens.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  tab: {
    flex: 1,
    paddingVertical: tokens.spacing.sm,
    alignItems: 'center',
    position: 'relative',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tabUnderline: {
    position: 'absolute',
    bottom: -1,
    height: 2,
    width: '80%',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  content: {
    maxHeight: 200,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: tokens.spacing.sm,
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: tokens.spacing.sm,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  bulletText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});

