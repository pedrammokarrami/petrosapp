/**
 * ChatScreen - Main pet care chat interface
 */

import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useAppStore, type BotId, type LastDialog } from '../state/appStore';
import { THEMES, type AppId } from '../theme/themes';
import { tokens } from '../theme/tokens';
import { CosmicBackground } from '../components/CosmicBackground';
import { RobotOrbs, type OrbRef } from '../components/RobotOrbs';
import { ProfileScanButton } from '../components/ProfileScanButton';
import { HoloChat } from '../components/HoloChat';
import { Composer } from '../components/Composer';

export const ChatScreen: React.FC = () => {
  const {
    app,
    setApp,
    activeBot,
    setActiveBot,
    profilePercent,
    setProfilePercent,
    lastByBot,
    setLast,
    deltaToast,
    setToast,
  } = useAppStore();

  const theme = THEMES[app];
  const [dialogKey, setDialogKey] = useState(Date.now().toString());
  const orbRefs = useRef<Record<BotId, OrbRef>>(null);

  // Auto-hide toast after 2.2s
  useEffect(() => {
    if (deltaToast) {
      const timer = setTimeout(() => setToast(undefined), 2200);
      return () => clearTimeout(timer);
    }
  }, [deltaToast]);

  const handleSend = (payload: { text?: string; imageUri?: string }) => {
    const dialog: LastDialog = {
      text: payload.text,
      imageUri: payload.imageUri,
      at: Date.now(),
    };

    // Update dialog with dissolve animation
    setDialogKey(Date.now().toString());
    setLast(activeBot, dialog);

    // Update profile
    const delta = 4;
    setProfilePercent(profilePercent + delta);
    setToast(`Profile updated +${delta}%`);

    // Trigger chibi dock animation if analysis keywords or image
    const analysisPattern = /age|diet|allergy|behavior|vaccine|beagle|chicken/i;
    if ((payload.text && analysisPattern.test(payload.text)) || payload.imageUri) {
      // Flash the active orb
      if (orbRefs.current && orbRefs.current[activeBot]) {
        orbRefs.current[activeBot].flash();
      }
    }
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <StatusBar style="light" />
        
        {/* Cosmic background */}
        <CosmicBackground theme={theme} />

        <SafeAreaView style={styles.safe}>
          {/* Header */}
          <View style={styles.header}>
            {/* App switcher */}
            <View style={styles.appSwitcher}>
              {(['aigameria', 'drvetify', 'adventurease'] as AppId[]).map((appId) => (
                <TouchableOpacity
                  key={appId}
                  onPress={() => setApp(appId)}
                  style={[
                    styles.appPill,
                    {
                      backgroundColor:
                        app === appId
                          ? THEMES[appId].colors.primary + '30'
                          : 'rgba(255, 255, 255, 0.05)',
                      borderColor:
                        app === appId
                          ? THEMES[appId].colors.primary
                          : 'rgba(255, 255, 255, 0.15)',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.appPillText,
                      {
                        color:
                          app === appId ? THEMES[appId].colors.primary : theme.colors.subtext,
                      },
                    ]}
                  >
                    {appId.slice(0, 3).toUpperCase()}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Title */}
            <Text style={[styles.title, { color: theme.colors.text }]}>
              {app.toUpperCase()} Chat
            </Text>

            {/* Profile button */}
            <ProfileScanButton profilePercent={profilePercent} theme={theme} />
          </View>

          {/* Robot Orbs */}
          <RobotOrbs
            ref={orbRefs}
            active={activeBot}
            onSelect={setActiveBot}
            theme={theme}
          />

          {/* HoloChat */}
          <View style={styles.chatContainer}>
            <HoloChat dialog={lastByBot[activeBot]} theme={theme} dialogKey={dialogKey} />
          </View>

          {/* Composer */}
          <Composer onSend={handleSend} theme={theme} />

          {/* Toast */}
          {deltaToast && (
            <View style={styles.toastContainer}>
              <View
                style={[
                  styles.toast,
                  {
                    backgroundColor: theme.colors.glow + '20',
                    borderColor: theme.colors.glow,
                  },
                ]}
              >
                <Text style={[styles.toastText, { color: theme.colors.glow }]}>{deltaToast}</Text>
              </View>
            </View>
          )}
        </SafeAreaView>
      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.m,
    paddingVertical: tokens.spacing.s,
  },
  appSwitcher: {
    flexDirection: 'row',
    gap: tokens.spacing.xs,
  },
  appPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  appPillText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  chatContainer: {
    flex: 1,
  },
  toastContainer: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  toast: {
    paddingHorizontal: tokens.spacing.m,
    paddingVertical: tokens.spacing.s,
    borderRadius: tokens.radius.xl,
    borderWidth: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
  },
  toastText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
