import { memo, useMemo } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import type { PixelGrid } from '@/data/ranks';
import { useTheme } from '@/hooks/use-theme';

const CELL = 6;

type PixelCharacterProps = {
  pattern: PixelGrid;
  palette: [string, string, string];
  locked?: boolean;
  size?: number;
  style?: ViewStyle;
};

function PixelCharacterInner({
  pattern,
  palette,
  locked = false,
  size = 14 * CELL,
  style,
}: PixelCharacterProps) {
  const theme = useTheme();
  const scale = size / (pattern[0]?.length ?? 14) / CELL;

  const colors = useMemo(() => {
    if (locked) {
      return [theme.backgroundSelected, theme.textSecondary, theme.backgroundElement] as const;
    }
    return palette;
  }, [locked, palette, theme]);

  return (
    <View style={[styles.wrap, { width: size, height: pattern.length * CELL * scale }, style]}>
      {pattern.map((row, y) => (
        <View key={`r-${y}`} style={styles.row}>
          {row.map((cell, x) => {
            if (cell === 0) {
              return <View key={`c-${x}`} style={{ width: CELL * scale, height: CELL * scale }} />;
            }
            const idx = Math.min(cell - 1, 2);
            return (
              <View
                key={`c-${x}`}
                style={{
                  width: CELL * scale,
                  height: CELL * scale,
                  backgroundColor: colors[idx],
                }}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}

export const PixelCharacter = memo(PixelCharacterInner);

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
  },
});