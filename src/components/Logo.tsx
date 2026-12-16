import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon } from './Icon';

/** The logo: a calendar tile with one booked dot, and the word "studyslot". */
export function Logo() {
  return (
    <View style={styles.row} accessibilityRole="image" accessibilityLabel="StudySlot">
      <View style={styles.mark}>
        <Icon name="calendar" size={18} color={colors.surface} />
        <View style={styles.dot} />
      </View>
      <AppText variant="heading">studyslot</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  mark: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  dot: { position: 'absolute', right: 5, bottom: 5, width: 8, height: 8, borderRadius: 4, backgroundColor: colors.sun },
});
