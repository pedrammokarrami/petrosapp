# Petros Chat - Solo Leveling Style Chat App

A cinematic React Native chat application with advanced animations, haptics, and AI bot interactions inspired by Solo Leveling aesthetics.

## Features

- 🎨 **Three Cosmic Themes**: Aigameria (purple), Drvetify (green), Adventurease (blue)
- 🤖 **Robot Selector**: 4 glassmorphic bot chips per app with neon glow effects
- 💬 **Chat Timeline**: Messages, toasts, and analysis cards with smooth animations
- 📊 **Analysis Cards**: Segmented control with 4 tabs showing profile insights
- 👤 **Profile Button**: Scanline build animation with progress ring
- ✨ **Chibi Dock Animator**: Bezier curve path following with rotation and glow trail
- 📈 **Profile Progress**: Real-time profile completion tracking
- 🔊 **Haptics & Sound**: iOS-like haptic feedback throughout

## Installation

```bash
cd petros-chat
npm install
```

## Running the App

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

### Web
```bash
npm run web
```

## Project Structure

```
src/
├── animations/
│   └── bezier.ts          # Cubic Bezier path calculations
├── components/
│   ├── AnalysisCard.tsx   # Segmented analysis display
│   ├── ChatTimeline.tsx   # Message list with animations
│   ├── ChibiDockAnimator.tsx  # Flying robot animation
│   ├── ProfileButton.tsx  # Scanline reveal button
│   └── RobotSelector.tsx  # Bot selection chips
├── screens/
│   └── ChatScreen.tsx     # Main chat interface
├── state/
│   ├── appStore.ts        # Zustand global state
│   └── events.ts          # Event bus (mitt)
└── theme/
    ├── themes.ts          # App color schemes
    └── tokens.ts          # Design tokens
```

## Usage

1. **Select a Bot**: Tap one of the 4 circular bot chips
2. **Type a Message**: Use keywords like "rank", "dpi", "role", "gear" to trigger analysis
3. **Watch the Magic**: 
   - Analysis card appears with 4 segmented tabs
   - Chibi robot flies along bezier curve to the active bot
   - Profile progress ring increases
   - Toast notification appears
4. **Switch Apps**: Tap app chips (AIG/DRV/ADV) to change themes
5. **Profile Button**: Tap to see scanline build animation

## Key Technologies

- **Expo SDK 52+** - React Native framework
- **Reanimated 3** - High-performance animations
- **Zustand** - Lightweight state management
- **Expo Blur** - Glassmorphism effects
- **Expo Haptics** - Tactile feedback
- **React Native SVG** - Vector graphics and masks
- **mitt** - Event bus for component communication

## Animations

### Tile Entrance
- Staggered fade-in with scale and blur (220ms, cubic-bezier)

### Chibi Flight
1. Spawn (120ms): Fade + bounce scale
2. Path (650ms): Cubic Bezier curve with rotation oscillation
3. Dock (350ms): Flash scale + fade merge

### Scanline Build
- Vertical SVG mask reveal (700ms) with particle trail
- Glow pulse on completion

## Customization

### Add New Bots

Edit `src/screens/ChatScreen.tsx`:

```typescript
const BOTS_DATA: Record<AppId, any[]> = {
  aigameria: [
    { id: 'nova', icon: require('./path/to/icon.png') },
    // ... add more
  ],
};
```

### Add New Theme

Edit `src/theme/themes.ts`:

```typescript
export const THEMES: Record<AppId, Theme> = {
  newapp: {
    colors: { primary: '#FF6B6B', glow: '#FFD93D', bg: '#0A0A0A', ... },
    gradients: { ... },
    neonTextShadow: { ... },
  },
};
```

## Performance

- **Hermes**: Enabled by default for faster startup
- **Worklet Functions**: Bezier calculations run on UI thread
- **Memoization**: Components optimized with React.memo where needed
- **FlatList**: Virtualized message rendering

## License

MIT

## Credits

Design inspired by Solo Leveling's futuristic UI aesthetics.

