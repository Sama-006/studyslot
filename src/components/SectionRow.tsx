import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';
import { AppText } from './AppText';

/** A section title with a short hint on the right. */
export function SectionRow({ title, hint }: { title: string; hint?: string }) {
  return (
    <View style={styles.row}>
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {hint ? (
        <AppText variant="small" color={colors.muted}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
