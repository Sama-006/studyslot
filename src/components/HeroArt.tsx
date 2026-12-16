import { StyleSheet, View } from 'react-native';
import { colors, shadows } from '@/constants/theme';

/** The welcome picture: a calendar with one booked day, drawn with plain shapes. */
export function HeroArt() {
  const confetti = [
    { c: colors.sun, x: 20, y: 40, s: 12 },
    { c: colors.primary, x: 226, y: 70, s: 10 },
    { c: colors.success, x: 30, y: 190, s: 10 },
    { c: colors.sun, x: 222, y: 184, s: 14 },
    { c: colors.primary, x: 200, y: 28, s: 8 },
  ];
  return (
    <View style={styles.halo} accessibilityRole="image" accessibilityLabel="A calendar with one booked day">
      <View style={styles.card}>
        <View style={styles.band} />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => {
            const booked = row === 1 && col === 1;
            return (
              <View
                key={`${row}-${col}`}
                style={{
                  position: 'absolute',
                  left: 24 + col * 44 - (booked ? 2 : 0),
                  top: 66 + row * 30 - (booked ? 2 : 0),
                  width: booked ? 24 : 20,
                  height: booked ? 24 : 20,
                  borderRadius: 12,
                  backgroundColor: booked ? colors.sun : colors.line,
                }}
              />
            );
          }),
        )}
      </View>
      {confetti.map((q, i) => (
        <View key={i} style={{ position: 'absolute', left: q.x, top: q.y, width: q.s, height: q.s, borderRadius: q.s / 2, backgroundColor: q.c }} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  halo: { width: 260, height: 260, borderRadius: 130, backgroundColor: colors.primarySoft },
  card: {
    position: 'absolute',
    left: 55,
    top: 48,
    width: 150,
    height: 160,
    borderRadius: 28,
    backgroundColor: colors.surface,
    overflow: 'hidden',
    boxShadow: shadows.card,
  },
  band: { position: 'absolute', left: 0, top: 0, width: 150, height: 46, backgroundColor: colors.primary },
});
