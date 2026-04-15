import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export type CommentId = bigint;
export type SongId = bigint;
export interface Comment {
    id: CommentId;
    songId: SongId;
    createdAt: Timestamp;
    text: string;
    author: UserId;
}
export interface SongPage {
    total: bigint;
    offset: bigint;
    songs: Array<Song>;
}
export type UserId = Principal;
export interface Song {
    id: SongId;
    title: string;
    likeCount: bigint;
    audioBlob: ExternalBlob;
    thumbnailBlob: ExternalBlob;
    commentCount: bigint;
    uploader: UserId;
    artist: string;
    uploadedAt: Timestamp;
}
export interface UserStats {
    uploadedSongCount: bigint;
    totalLikesReceived: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addComment(songId: SongId, text: string): Promise<Comment>;
    adminDeleteSong(songId: SongId): Promise<boolean>;
    adminListAllSongs(): Promise<Array<Song>>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteComment(commentId: CommentId): Promise<boolean>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getComments(songId: SongId): Promise<Array<Comment>>;
    getSong(id: SongId): Promise<Song | null>;
    getSongsByUploader(uploader: Principal): Promise<Array<Song>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserStats(user: Principal): Promise<UserStats>;
    isAdmin(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isLiked(songId: SongId): Promise<boolean>;
    listSongs(offset: bigint, limit: bigint): Promise<SongPage>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchSongs(searchQuery: string): Promise<Array<Song>>;
    toggleLike(songId: SongId): Promise<boolean>;
    uploadSong(title: string, artist: string, audioBlob: ExternalBlob, thumbnailBlob: ExternalBlob): Promise<Song>;
}
