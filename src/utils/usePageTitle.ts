import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { Platform } from 'react-native';

/** Sets the browser tab title for the screen that is in front (on the web only). */
export function usePageTitle(title: string) {
  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === 'web' && typeof document !== 'undefined') document.title = title;
    }, [title]),
  );
}
