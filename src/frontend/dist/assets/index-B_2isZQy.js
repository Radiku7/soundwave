const SAMPLE_SONGS = [
  {
    id: 1n,
    title: "Neon Midnight",
    artist: "Aurora Vega",
    uploader: { toText: () => "aaaaa-aa" },
    uploaderName: "Aurora Vega",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    thumbnailUrl: "/assets/generated/thumb-1.dim_400x400.jpg",
    likeCount: 1243n,
    commentCount: 47n,
    createdAt: BigInt(Date.now() - 864e5 * 2)
  },
  {
    id: 2n,
    title: "Electric Soul",
    artist: "The Drift",
    uploader: { toText: () => "bbbbb-bb" },
    uploaderName: "The Drift",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    thumbnailUrl: "/assets/generated/thumb-2.dim_400x400.jpg",
    likeCount: 876n,
    commentCount: 32n,
    createdAt: BigInt(Date.now() - 864e5 * 3)
  },
  {
    id: 3n,
    title: "City of Stars",
    artist: "Mara Chen",
    uploader: { toText: () => "ccccc-cc" },
    uploaderName: "Mara Chen",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    thumbnailUrl: "/assets/generated/thumb-3.dim_400x400.jpg",
    likeCount: 2109n,
    commentCount: 89n,
    createdAt: BigInt(Date.now() - 864e5 * 5)
  },
  {
    id: 4n,
    title: "Velvet Underground",
    artist: "Marcus Rowe",
    uploader: { toText: () => "ddddd-dd" },
    uploaderName: "Marcus Rowe",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    thumbnailUrl: "/assets/generated/thumb-4.dim_400x400.jpg",
    likeCount: 654n,
    commentCount: 21n,
    createdAt: BigInt(Date.now() - 864e5 * 7)
  },
  {
    id: 5n,
    title: "Pulse & Echo",
    artist: "Synthwave Collective",
    uploader: { toText: () => "eeeee-ee" },
    uploaderName: "Synthwave Collective",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    thumbnailUrl: "/assets/generated/thumb-5.dim_400x400.jpg",
    likeCount: 3412n,
    commentCount: 127n,
    createdAt: BigInt(Date.now() - 864e5 * 10)
  }
];
export {
  SAMPLE_SONGS as S
};
