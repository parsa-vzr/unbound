import type { CharacterImageId } from '@/data/character-images';
import { daysToMs } from '@/lib/time';

export type RankDefinition = {
  id: CharacterImageId;
  name: string;
  unlockAfterMs: number;
  description: string;
};

const day = (n: number) => (n === 0 ? 0 : daysToMs(n));

export const RANKS: RankDefinition[] = [
  {
    id: 'clown',
    name: 'Honk Apprentice',
    unlockAfterMs: day(0),
    description: 'You showed up. The circus respects the attempt.',
  },
  {
    id: 'npc',
    name: 'NPC Vibes',
    unlockAfterMs: day(1),
    description: 'Dialogue skipped. Main quest unlocked anyway.',
  },
  {
    id: 'wojak',
    name: 'Feels Guy',
    unlockAfterMs: day(2),
    description: 'Pain is temporary. Memes are archived forever.',
  },
  {
    id: 'pepe',
    name: 'Green Legend',
    unlockAfterMs: day(3),
    description: 'Rare drop: emotional stability (untradeable).',
  },
  {
    id: 'troll',
    name: 'Trollface',
    unlockAfterMs: day(5),
    description: 'Problem?',
  },
  {
    id: 'chad',
    name: 'Chad Lite',
    unlockAfterMs: day(7),
    description: 'Jawline buff applied. Yes.',
  },
  {
    id: 'doge',
    name: 'Much Wow',
    unlockAfterMs: day(10),
    description: 'Very streak. So freedom. Wow.',
  },
  {
    id: 'sigma',
    name: 'Sigma Grind',
    unlockAfterMs: day(15),
    description: 'Gigachad whispers: keep going.',
  },
  {
    id: 'gigachad',
    name: 'Giga Chad',
    unlockAfterMs: day(21),
    description: 'Yes. (still yes.)',
  },
  {
    id: 'stonks',
    name: 'Stonks Only',
    unlockAfterMs: day(30),
    description: 'Habit graph goes up. Brain approves.',
  },
  {
    id: 'brain',
    name: 'Big Brain',
    unlockAfterMs: day(45),
    description: 'Neurons doing the dub hands meme.',
  },
  {
    id: 'based',
    name: 'Based Department',
    unlockAfterMs: day(60),
    description: 'They called. You were already free.',
  },
  {
    id: 'cope',
    name: 'Cope Seethe',
    unlockAfterMs: day(75),
    description: 'Old habit ratio in shambles. W.',
  },
  {
    id: 'mog',
    name: 'Mogged Aura',
    unlockAfterMs: day(90),
    description: 'Unhinged confidence unlocked.',
  },
  {
    id: 'legend',
    name: 'Internet Legend',
    unlockAfterMs: day(120),
    description: 'Mods wish they were you.',
  },
  {
    id: 'goated',
    name: 'Goated With Sauce',
    unlockAfterMs: day(150),
    description: 'Chef’s kiss. No notes.',
  },
  {
    id: 'omega',
    name: 'Omega Meme',
    unlockAfterMs: day(180),
    description: 'Touch grass speedrun: WR pace.',
  },
  {
    id: 'ascended',
    name: 'Ascended Poster',
    unlockAfterMs: day(240),
    description: 'Posting from a higher plane.',
  },
  {
    id: 'final',
    name: 'Main Character',
    unlockAfterMs: day(365),
    description: 'Plot armor thick. Streak thicker.',
  },
  {
    id: 'unbound',
    name: 'Fully Unbound',
    unlockAfterMs: day(500),
    description: 'The algorithm fears you. Respect.',
  },
];