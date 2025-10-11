/**
 * Composer - Message input with image picker
 */

import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { BlurView } from 'expo-blur';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import type { Theme } from '../theme/themes';
import { tokens } from '../theme/tokens';

interface ComposerProps {
  onSend: (payload: { text?: string; imageUri?: string }) => void;
  theme: Theme;
}

export const Composer: React.FC<ComposerProps> = ({ onSend, theme }) => {
  const [text, setText] = useState('');

  const handleAttach = async () => {
    Haptics.selectionAsync();
    
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert('Permission needed', 'Please allow access to your photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      onSend({ imageUri: result.assets[0].uri });
    }
  };

  const handleSend = () => {
    if (!text.trim()) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSend({ text: text.trim() });
    setText('');
  };

  return (
    <BlurView intensity={30} style={styles.container}>
      <View
        style={[
          styles.inner,
          {
            backgroundColor: theme.colors.primary + '15',
            borderColor: theme.colors.primary + '40',
          },
        ]}
      >
        {/* Attach button */}
        <TouchableOpacity onPress={handleAttach} style={styles.attachButton}>
          <View
            style={[
              styles.iconButton,
              {
                backgroundColor: theme.colors.primary + '20',
              },
            ]}
          >
            <View style={styles.attachIcon} />
          </View>
        </TouchableOpacity>

        {/* Text input */}
        <TextInput
          style={[styles.input, { color: theme.colors.text }]}
          placeholder="Type a message..."
          placeholderTextColor={theme.colors.subtext}
          value={text}
          onChangeText={setText}
          multiline
          maxLength={500}
        />

        {/* Send button */}
        <TouchableOpacity onPress={handleSend} style={styles.sendButton} disabled={!text.trim()}>
          <View
            style={[
              styles.iconButton,
              {
                backgroundColor: text.trim() ? theme.colors.glow : theme.colors.primary + '20',
                shadowColor: text.trim() ? theme.colors.glow : 'transparent',
              },
            ]}
          >
            <View style={styles.sendIcon} />
          </View>
        </TouchableOpacity>
      </View>
    </BlurView>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: tokens.radius.xl,
    overflow: 'hidden',
    marginHorizontal: tokens.spacing.m,
    marginBottom: tokens.spacing.m,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: tokens.spacing.s,
    borderWidth: 1,
    borderRadius: tokens.radius.xl,
    gap: tokens.spacing.s,
  },
  attachButton: {},
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
  attachIcon: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: 'white',
    borderRadius: 4,
    transform: [{ rotate: '45deg' }],
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: tokens.spacing.xs,
    maxHeight: 100,
  },
  sendButton: {},
  sendIcon: {
    width: 0,
    height: 0,
    borderLeftWidth: 14,
    borderRightWidth: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderLeftColor: 'white',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 3,
  },
});

