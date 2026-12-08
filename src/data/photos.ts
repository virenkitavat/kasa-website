// Real photos on the site. The web-sized files in public/images/site/ are made from the
// originals in the "Website Photos" Google Drive folder (sizes listed in photos.json).
// A slot whose key is missing here shows its labelled placeholder instead.
import sizes from './photos.json';

type Photo = { alt: string; pos?: string };

const meta: Record<string, Photo> = {
  'hero-poster': { alt: 'Guests chatting at the terrazzo tables under Kasa’s globe lights', pos: '50% 40%' },
  'space-dining-table': { alt: 'The long dining table set with orange chairs, plants and a globe light', pos: '50% 60%' },
  'space-round-tables': { alt: 'Round terrazzo tables under woven pendant lights and palms' },
  'space-sofa-area': { alt: 'The sofa area with a round table, cushions and a wavy mirror' },
  'space-coffee-bar': { alt: 'The coffee bar with the espresso machine and cups stacked high', pos: '40% 50%' },
  'space-counter': { alt: 'High stools along a wooden counter beside a tiled floor' },
  'space-outdoor': { alt: 'The Kasa café front with a bistro table outside on New Cavendish Street', pos: '50% 70%' },
  'event-celebrations': { alt: 'A Bride to Be banner above a heart-covered cake at a hen party', pos: '50% 74%' },
  'event-sip-and-paint': { alt: 'Guests painting at easels during a sip and paint night' },
  'event-charm-bracelets': { alt: 'A charm bracelet workshop around the dining table' },
  'event-run-club': { alt: 'A large run club group gathered outside Kasa', pos: '50% 60%' },
  'event-networking': { alt: 'Guests talking over food at a networking event' },
  'event-games-night': { alt: 'Friends playing a board game around a table' },
  'event-supper-club': { alt: 'The dining table laid with plates and menus for a supper club' },
  'event-dj-music': { alt: 'A crowd dancing in front of the DJ decks', pos: '50% 35%' },
  'event-pop-up-shopping': { alt: 'A customer browsing a jewellery pop-up stand' },
  'event-launches-meetings': { alt: 'Two women smiling with flowers in front of a brand banner at a launch', pos: '40% 45%' },
  'collage-1': { alt: 'A collage of events at Kasa: a long table, a run club, workshops and guests dining' },
  'collage-2': { alt: 'The run club gathered on the street outside the café', pos: '50% 60%' },
  'collage-3': { alt: 'A celebration at the round tables under woven pendant lights' },
  'collage-4': { alt: 'A DJ with her arm raised behind the decks', pos: '50% 30%' },
  'collage-5': { alt: 'Place settings with menus and roses along the dining table' },
  'collab-cup-sticker': { alt: 'A Kasa takeaway cup beside a pastry on a terrazzo table' },
  'collab-mirror': { alt: 'The Graceful Kitchen supper club logo as a peel-off sticker on a Kasa mirror', pos: '48% 46%' },
  'collab-standee': { alt: 'A group posing with a brand standee outside the café', pos: '50% 60%' },
  'menu-coffee': { alt: 'A barista pouring latte art into a flat white', pos: '50% 45%' },
  'menu-matcha': { alt: 'Matcha being whisked in a ceramic bowl', pos: '50% 50%' },
  'about-cafe-front': { alt: 'Guests outside the Kasa café front on New Cavendish Street', pos: '35% 50%' },
  'team-krishana': { alt: 'Krishana, founder of Kasa, smiling with a coffee outside the café' },
  'team-manoa': { alt: 'Manoa, barista at Kasa' },
  'team-shereen': { alt: 'Shereen, head barista at Kasa' },
  'team-rihanna': { alt: 'Rihanna, barista at Kasa' },
};

export type Resolved = Photo & { src: string; srcset: string; w: number; h: number };

export function photo(key?: string): Resolved | undefined {
  if (!key || !meta[key]) return undefined;
  const s = (sizes as Record<string, { sizes?: { file: string; w: number; h: number }[] }>)[key]?.sizes;
  if (!s?.length) return undefined;
  const big = s[s.length - 1];
  return {
    ...meta[key],
    src: `/images/site/${big.file}`,
    srcset: s.map((x) => `/images/site/${x.file} ${x.w}w`).join(', '),
    w: big.w,
    h: big.h,
  };
}
