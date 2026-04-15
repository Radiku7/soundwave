import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import SongTypes "../types/songs";
import EngagementTypes "../types/engagement";
import Common "../types/common";
import EngagementLib "../lib/engagement";
import SongsLib "../lib/songs";

mixin (
  accessControlState : AccessControl.AccessControlState,
  songs : List.List<SongTypes.SongInternal>,
  likes : Map.Map<Common.SongId, Set.Set<Common.UserId>>,
  comments : List.List<EngagementTypes.CommentInternal>,
) {
  var nextCommentId : Nat = 0;

  public shared ({ caller }) func toggleLike(songId : Common.SongId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to like songs");
    };
    switch (SongsLib.getById(songs, songId)) {
      case null Runtime.trap("Song not found");
      case (?_) {};
    };
    let liked = EngagementLib.toggleLike(likes, songId, caller);
    if (liked) {
      SongsLib.incrementLike(songs, songId);
    } else {
      SongsLib.decrementLike(songs, songId);
    };
    liked;
  };

  public query ({ caller }) func isLiked(songId : Common.SongId) : async Bool {
    EngagementLib.isLiked(likes, songId, caller);
  };

  public shared ({ caller }) func addComment(songId : Common.SongId, text : Text) : async EngagementTypes.Comment {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to comment");
    };
    if (text.size() > 500) {
      Runtime.trap("Comment exceeds 500 character limit");
    };
    switch (SongsLib.getById(songs, songId)) {
      case null Runtime.trap("Song not found");
      case (?_) {};
    };
    let comment = EngagementLib.addComment(comments, nextCommentId, songId, caller, text);
    nextCommentId += 1;
    SongsLib.incrementComment(songs, songId);
    comment.toPublic();
  };

  public shared ({ caller }) func deleteComment(commentId : Common.CommentId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to delete comments");
    };
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    switch (EngagementLib.deleteComment(comments, commentId, caller, isAdmin)) {
      case null false;
      case (?songId) {
        SongsLib.decrementComment(songs, songId);
        true;
      };
    };
  };

  public query func getComments(songId : Common.SongId) : async [EngagementTypes.Comment] {
    EngagementLib.getCommentsForSong(comments, songId);
  };
};
