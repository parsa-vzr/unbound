import type { ImageSource } from 'expo-image';

const images = {
  clown: require('@/assets/characters/clown.png'),
  npc: require('@/assets/characters/npc.png'),
  wojak: require('@/assets/characters/wojak.png'),
  pepe: require('@/assets/characters/pepe.png'),
  troll: require('@/assets/characters/troll.png'),
  chad: require('@/assets/characters/chad.png'),
  doge: require('@/assets/characters/doge.png'),
  sigma: require('@/assets/characters/sigma.png'),
  gigachad: require('@/assets/characters/gigachad.png'),
  stonks: require('@/assets/characters/stonks.png'),
  brain: require('@/assets/characters/brain.png'),
  based: require('@/assets/characters/based.png'),
  cope: require('@/assets/characters/cope.png'),
  mog: require('@/assets/characters/mog.png'),
  legend: require('@/assets/characters/legend.png'),
  goated: require('@/assets/characters/goated.png'),
  omega: require('@/assets/characters/omega.png'),
  ascended: require('@/assets/characters/ascended.png'),
  final: require('@/assets/characters/final.png'),
  unbound: require('@/assets/characters/unbound.png'),
} as const;

export type CharacterImageId = keyof typeof images;

export function getCharacterImage(id: string): ImageSource {
  if (id in images) {
    return images[id as CharacterImageId];
  }
  return images.clown;
}