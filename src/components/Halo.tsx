import { View } from 'react-native';
import { Icon, type IconName } from './Icon';

type Props = { size: number; background: string; icon: IconName; iconSize: number; iconColor: string };

/** A soft round shape with one icon in it, for empty and waiting screens. */
export function Halo({ size, background, icon, iconSize, iconColor }: Props) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: background, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={icon} size={iconSize} color={iconColor} />
    </View>
  );
}
