import Storage "mo:caffeineai-object-storage/Storage";
import Common "common";

module {
  public type SongId = Common.SongId;
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  // Internal mutable song record
  public type SongInternal = {
    id : SongId;
    title : Text;
    artist : Text;
    uploader : UserId;
    uploadedAt : Timestamp;
    audioBlob : Storage.ExternalBlob;
    thumbnailBlob : Storage.ExternalBlob;
    var likeCount : Nat;
    var commentCount : Nat;
  };

  // Shared (immutable) song record for API boundary
  public type Song = {
    id : SongId;
    title : Text;
    artist : Text;
    uploader : UserId;
    uploadedAt : Timestamp;
    audioBlob : Storage.ExternalBlob;
    thumbnailBlob : Storage.ExternalBlob;
    likeCount : Nat;
    commentCount : Nat;
  };

  public type SongPage = {
    songs : [Song];
    total : Nat;
    offset : Nat;
  };
};
