import Common "common";

module {
  public type SongId = Common.SongId;
  public type UserId = Common.UserId;
  public type CommentId = Common.CommentId;
  public type Timestamp = Common.Timestamp;

  // Internal mutable comment record
  public type CommentInternal = {
    id : CommentId;
    songId : SongId;
    author : UserId;
    text : Text;
    createdAt : Timestamp;
  };

  // Shared comment record for API boundary
  public type Comment = {
    id : CommentId;
    songId : SongId;
    author : UserId;
    text : Text;
    createdAt : Timestamp;
  };
};
