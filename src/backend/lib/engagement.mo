import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Types "../types/engagement";
import Common "../types/common";

module {
  public type Comment = Types.Comment;
  public type CommentInternal = Types.CommentInternal;

  // Likes: songId -> Set<UserId>
  public func toggleLike(
    likes : Map.Map<Common.SongId, Set.Set<Common.UserId>>,
    songId : Common.SongId,
    caller : Principal,
  ) : Bool {
    let likersOpt = likes.get(songId);
    switch (likersOpt) {
      case null {
        let likers = Set.empty<Common.UserId>();
        likers.add(caller);
        likes.add(songId, likers);
        true; // liked
      };
      case (?likers) {
        if (likers.contains(caller)) {
          likers.remove(caller);
          false; // unliked
        } else {
          likers.add(caller);
          true; // liked
        };
      };
    };
  };

  public func isLiked(
    likes : Map.Map<Common.SongId, Set.Set<Common.UserId>>,
    songId : Common.SongId,
    caller : Principal,
  ) : Bool {
    switch (likes.get(songId)) {
      case null false;
      case (?likers) likers.contains(caller);
    };
  };

  public func removeAllLikesForSong(
    likes : Map.Map<Common.SongId, Set.Set<Common.UserId>>,
    songId : Common.SongId,
  ) : Nat {
    switch (likes.get(songId)) {
      case null 0;
      case (?likers) {
        let count = likers.size();
        likes.remove(songId);
        count;
      };
    };
  };

  public func addComment(
    comments : List.List<CommentInternal>,
    nextId : Nat,
    songId : Common.SongId,
    author : Principal,
    text : Text,
  ) : CommentInternal {
    let comment : CommentInternal = {
      id = nextId;
      songId;
      author;
      text;
      createdAt = Time.now();
    };
    comments.add(comment);
    comment;
  };

  // Returns the songId of the deleted comment, or null if not found / unauthorized
  public func deleteComment(
    comments : List.List<CommentInternal>,
    commentId : Common.CommentId,
    caller : Principal,
    isAdmin : Bool,
  ) : ?Common.SongId {
    let found = comments.find(func(c) { c.id == commentId });
    switch (found) {
      case null null;
      case (?c) {
        if (not Principal.equal(c.author, caller) and not isAdmin) {
          null;
        } else {
          let filtered = comments.filter(func(c2) { c2.id != commentId });
          comments.clear();
          comments.append(filtered);
          ?c.songId;
        };
      };
    };
  };

  public func getCommentsForSong(
    comments : List.List<CommentInternal>,
    songId : Common.SongId,
  ) : [Comment] {
    comments.filter(func(c) { c.songId == songId })
    .reverse()
    .map<CommentInternal, Comment>(func(c) { toPublic(c) })
    .toArray();
  };

  public func removeAllCommentsForSong(
    comments : List.List<CommentInternal>,
    songId : Common.SongId,
  ) : Nat {
    let toRemove = comments.filter(func(c) { c.songId == songId });
    let count = toRemove.size();
    let filtered = comments.filter(func(c) { c.songId != songId });
    comments.clear();
    comments.append(filtered);
    count;
  };

  public func toPublic(self : CommentInternal) : Comment {
    {
      id = self.id;
      songId = self.songId;
      author = self.author;
      text = self.text;
      createdAt = self.createdAt;
    };
  };
};
