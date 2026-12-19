import manifestData from './artworkManifest.json';

export type RoomId = 'featured' | 'sacred' | 'portraits' | 'mixed' | 'studies';

export type FrameStyle = 'gold' | 'walnut' | 'charcoal' | 'brass-thin';

export interface WallPlacement {
  x: number;
  y: number;
  z: number;
  rotY: number;
  maxH: number;
  maxW: number;
}

export interface ArtworkAlternateState {
  label: string;
  src: string;
  width: number;
  height: number;
}

export interface ArtworkItem {
  id: string;
  number: string;
  label: string;
  sourceFile: string;
  src: string;
  thumbSrc: string;
  alt: string;
  room: RoomId;
  frame: FrameStyle;
  mediumNote: string;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: 'Landscape' | 'Portrait' | 'Near-square';
  palette: string[];
  wallPos?: WallPlacement;
  alternateState?: ArtworkAlternateState;
}

export interface RoomDefinition {
  id: RoomId;
  numeral: string;
  label: string;
  subtitle: string;
  wallTone: string;
  description: string;
  scrollStop: number;
}

export const MUSEUM_ROOMS: RoomDefinition[] = [
  {
    id: 'featured',
    numeral: 'Room I',
    label: 'Featured Hall',
    subtitle: 'Threshold & Color Landscapes',
    wallTone: '#223328',
    description:
      'An opening architectural hall pairing warm limestone with deep forest olive, anchoring the exhibition around large-scale painted and illustrated color compositions.',
    scrollStop: 0.0,
  },
  {
    id: 'sacred',
    numeral: 'Room II',
    label: 'Sacred & Devotional',
    subtitle: 'Mythology, Form & Iconography',
    wallTone: '#282c2a',
    description:
      'Charcoal, cerulean pastel, graphite lotus compositions, an ornate crowned deity study, and a hand-sculpted clay form framed against quiet mineral walls.',
    scrollStop: 0.25,
  },
  {
    id: 'portraits',
    numeral: 'Room III',
    label: 'Portraiture',
    subtitle: 'Graphite, Color & Presence',
    wallTone: '#e8e0d2',
    description:
      'Six observational portraits spanning warm monochrome graphite, mixed-media painted drapery, and framed presentation studies.',
    scrollStop: 0.49,
  },
  {
    id: 'mixed',
    numeral: 'Room IV',
    label: 'Botanicals & Form',
    subtitle: 'Textile, Petals & Wearable Work',
    wallTone: '#dfe3da',
    description:
      'Painted fabric stretched in wooden hoops, real bougainvillea petals combined with pencil linework, and a painted textile garment collage.',
    scrollStop: 0.69,
  },
  {
    id: 'studies',
    numeral: 'Room V',
    label: 'Studies & Narrative',
    subtitle: 'Pattern, Ink & Sketchbooks',
    wallTone: '#ebe4d6',
    description:
      'Concentric graphite mandala linework, patterned black ink, close-up eye studies, Telugu calligraphy, and narrative sketchbook pages.',
    scrollStop: 0.87,
  },
];

export const EXHIBITION_ARTWORKS: ArtworkItem[] = manifestData as ArtworkItem[];

export function getRoomById(id: RoomId): RoomDefinition {
  return MUSEUM_ROOMS.find((room) => room.id === id) ?? MUSEUM_ROOMS[0];
}

export function getArtworksByRoom(roomId: RoomId): ArtworkItem[] {
  return EXHIBITION_ARTWORKS.filter((item) => item.room === roomId);
}
