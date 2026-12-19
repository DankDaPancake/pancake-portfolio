import type { Locale, ProfileData } from '../types';

export interface CafeContent {
  wipOrders: {
    orderNo: string;
    statusLabel: string;
    progressPercent: number;
    title: string;
    summary: string;
  }[];
  projectBags: {
    id: string;
    batchLabel: string;
    category: string;
    title: string;
    logoSrc?: string | null;
    tagline: string;
    isReserve: boolean;
    context: string;
    contribution: string;
    tags: string[];
    url?: string | null;
  }[];
  libraryBooks: {
    id: string;
    volumeRoman: string;
    spineTitle: string;
    status: 'published' | 'upcoming';
    heightPx: number;
    spineColor: string;
    chapterLabel: string;
    title: string;
    description: string;
    tags: string[];
    pageNote: string;
  }[];
  stageSessions: {
    id: string;
    pillLabel: string;
    logoSrc?: string | null;
    sessionTag: string;
    title: string;
    story: string;
  }[];
  galleryFrames: {
    id: string;
    imageSrc?: string | null;
    imageAlt?: string | null;
    placeTime: string;
    title: string;
    story: string;
  }[];
}

export interface CafeZoneProps {
  locale: Locale;
  profile: ProfileData;
  content: CafeContent;
}
