import type { Principal } from "@icp-sdk/core/principal";

export interface Song {
  id: bigint;
  title: string;
  artist: string;
  uploader: Principal;
  uploaderName: string;
  audioUrl: string;
  thumbnailUrl: string;
  likeCount: bigint;
  commentCount: bigint;
  createdAt: bigint;
}

export interface Comment {
  id: bigint;
  songId: bigint;
  author: Principal;
  authorName: string;
  text: string;
  createdAt: bigint;
}

export interface UserProfile {
  principal: Principal;
  displayName: string;
  bio: string;
  avatarUrl: string;
}

export interface UserStats {
  uploadCount: bigint;
  totalLikes: bigint;
  followersCount: bigint;
}

export interface SongPage {
  songs: Song[];
  total: bigint;
  offset: bigint;
  limit: bigint;
}

// Sample songs for demo purposes (used as fallback / seed data)
export const SAMPLE_SONGS: Song[] = [
  {
    id: 1n,
    title: "Neon Midnight",
    artist: "Aurora Vega",
    uploader: { toText: () => "aaaaa-aa" } as unknown as Principal,
    uploaderName: "Aurora Vega",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    thumbnailUrl: "/assets/generated/thumb-1.dim_400x400.jpg",
    likeCount: 1243n,
    commentCount: 47n,
    createdAt: BigInt(Date.now() - 86400000 * 2),
  },
  {
    id: 2n,
    title: "Electric Soul",
    artist: "The Drift",
    uploader: { toText: () => "bbbbb-bb" } as unknown as Principal,
    uploaderName: "The Drift",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    thumbnailUrl: "/assets/generated/thumb-2.dim_400x400.jpg",
    likeCount: 876n,
    commentCount: 32n,
    createdAt: BigInt(Date.now() - 86400000 * 3),
  },
  {
    id: 3n,
    title: "City of Stars",
    artist: "Mara Chen",
    uploader: { toText: () => "ccccc-cc" } as unknown as Principal,
    uploaderName: "Mara Chen",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    thumbnailUrl: "/assets/generated/thumb-3.dim_400x400.jpg",
    likeCount: 2109n,
    commentCount: 89n,
    createdAt: BigInt(Date.now() - 86400000 * 5),
  },
  {
    id: 4n,
    title: "Velvet Underground",
    artist: "Marcus Rowe",
    uploader: { toText: () => "ddddd-dd" } as unknown as Principal,
    uploaderName: "Marcus Rowe",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    thumbnailUrl: "/assets/generated/thumb-4.dim_400x400.jpg",
    likeCount: 654n,
    commentCount: 21n,
    createdAt: BigInt(Date.now() - 86400000 * 7),
  },
  {
    id: 5n,
    title: "Pulse & Echo",
    artist: "Synthwave Collective",
    uploader: { toText: () => "eeeee-ee" } as unknown as Principal,
    uploaderName: "Synthwave Collective",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    thumbnailUrl: "/assets/generated/thumb-5.dim_400x400.jpg",
    likeCount: 3412n,
    commentCount: 127n,
    createdAt: BigInt(Date.now() - 86400000 * 10),
  },
];
