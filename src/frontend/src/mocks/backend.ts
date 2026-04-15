import type { Principal } from "@icp-sdk/core/principal";
import type { backendInterface } from "../backend";
import { ExternalBlob, UserRole } from "../backend";

const makePrincipal = (text: string): Principal =>
  ({ toText: () => text, toString: () => text } as unknown as Principal);

const makeBlob = (url: string): ExternalBlob =>
  ExternalBlob.fromURL(url);

const sampleThumbnail = makeBlob("/assets/generated/thumb-1.dim_400x400.jpg");
const sampleAudio = makeBlob("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");

const sampleSongs = [
  {
    id: 1n,
    title: "Neon Midnight",
    artist: "Aurora Vega",
    uploader: makePrincipal("aaaaa-aa"),
    audioBlob: makeBlob("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"),
    thumbnailBlob: makeBlob("/assets/generated/thumb-1.dim_400x400.jpg"),
    likeCount: 1243n,
    commentCount: 47n,
    uploadedAt: BigInt(Date.now() - 86400000 * 2),
  },
  {
    id: 2n,
    title: "Electric Soul",
    artist: "The Drift",
    uploader: makePrincipal("bbbbb-bb"),
    audioBlob: makeBlob("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"),
    thumbnailBlob: makeBlob("/assets/generated/thumb-2.dim_400x400.jpg"),
    likeCount: 876n,
    commentCount: 32n,
    uploadedAt: BigInt(Date.now() - 86400000 * 3),
  },
  {
    id: 3n,
    title: "City of Stars",
    artist: "Mara Chen",
    uploader: makePrincipal("ccccc-cc"),
    audioBlob: makeBlob("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"),
    thumbnailBlob: makeBlob("/assets/generated/thumb-3.dim_400x400.jpg"),
    likeCount: 2109n,
    commentCount: 89n,
    uploadedAt: BigInt(Date.now() - 86400000 * 5),
  },
  {
    id: 4n,
    title: "Velvet Underground",
    artist: "Marcus Rowe",
    uploader: makePrincipal("ddddd-dd"),
    audioBlob: makeBlob("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"),
    thumbnailBlob: makeBlob("/assets/generated/thumb-4.dim_400x400.jpg"),
    likeCount: 654n,
    commentCount: 21n,
    uploadedAt: BigInt(Date.now() - 86400000 * 7),
  },
  {
    id: 5n,
    title: "Pulse & Echo",
    artist: "Synthwave Collective",
    uploader: makePrincipal("eeeee-ee"),
    audioBlob: makeBlob("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"),
    thumbnailBlob: makeBlob("/assets/generated/thumb-5.dim_400x400.jpg"),
    likeCount: 3412n,
    commentCount: 127n,
    uploadedAt: BigInt(Date.now() - 86400000 * 10),
  },
];

export const mockBackend: backendInterface = {
  _immutableObjectStorageBlobsAreLive: async (hashes) => hashes.map(() => true),
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async () => undefined,
  _immutableObjectStorageCreateCertificate: async () => ({ method: "PUT", blob_hash: "" }),
  _immutableObjectStorageRefillCashier: async () => ({ success: true, topped_up_amount: 0n }),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,
  addComment: async (_songId, text) => ({
    id: 1n,
    songId: _songId,
    createdAt: BigInt(Date.now()),
    text,
    author: makePrincipal("aaaaa-aa"),
  }),
  adminDeleteSong: async () => true,
  adminListAllSongs: async () => sampleSongs,
  assignCallerUserRole: async () => undefined,
  deleteComment: async () => true,
  getCallerUserProfile: async () => ({ name: "Demo User" }),
  getCallerUserRole: async () => UserRole.user,
  getComments: async () => [
    {
      id: 1n,
      songId: 1n,
      createdAt: BigInt(Date.now() - 3600000),
      text: "This track is absolutely amazing!",
      author: makePrincipal("aaaaa-aa"),
    },
    {
      id: 2n,
      songId: 1n,
      createdAt: BigInt(Date.now() - 7200000),
      text: "Love the bassline on this one.",
      author: makePrincipal("bbbbb-bb"),
    },
  ],
  getSong: async (id) => sampleSongs.find((s) => s.id === id) ?? null,
  getSongsByUploader: async () => sampleSongs.slice(0, 2),
  getUserProfile: async () => ({ name: "Demo User" }),
  getUserStats: async () => ({
    uploadedSongCount: 5n,
    totalLikesReceived: 8294n,
  }),
  isAdmin: async () => false,
  isCallerAdmin: async () => false,
  isLiked: async () => false,
  listSongs: async (_offset, _limit) => ({
    total: BigInt(sampleSongs.length),
    offset: _offset,
    songs: sampleSongs,
  }),
  saveCallerUserProfile: async () => undefined,
  searchSongs: async (query) =>
    sampleSongs.filter(
      (s) =>
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.artist.toLowerCase().includes(query.toLowerCase()),
    ),
  toggleLike: async () => true,
  uploadSong: async (title, artist) => ({
    id: 99n,
    title,
    artist,
    uploader: makePrincipal("aaaaa-aa"),
    audioBlob: sampleAudio,
    thumbnailBlob: sampleThumbnail,
    likeCount: 0n,
    commentCount: 0n,
    uploadedAt: BigInt(Date.now()),
  }),
};
