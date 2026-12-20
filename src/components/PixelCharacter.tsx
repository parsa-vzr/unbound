import { Image } from 'expo-image';
import { memo } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { getCharacterImage } from '@/data/character-images';
import { useTheme } from '@/hooks/use-theme';

type PixelCharacterProps = {
  characterId: string;
  locked?: boolean;
  size?: number;
  style?: ViewStyle;
};

function PixelCharacterInner({
  characterId,
  locked = false,
  size = 200,
  style,
}: PixelCharacterProps) {
  const theme = useTheme();

  return (
    <View style={[styles.wrap, { width: size, height: size }, style]}>
      <Image
        source={getCharacterImage(characterId)}
        style={[
          styles.image,
          locked
            ? {
                opacity: 0.14,
                tintColor: theme.textSecondary,
              }
            : null,
        ]}
        contentFit="contain"
        transition={locked ? 0 : 120}
        cachePolicy="memory-disk"
      />
    </View>
  );
}

export const PixelCharacter = memo(PixelCharacterInner);

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
});