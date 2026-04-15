import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import SongTypes "../types/songs";
import EngagementTypes "../types/engagement";
import Common "../types/common";
import SongsLib "../lib/songs";
import EngagementLib "../lib/engagement";

mixin (
  accessControlState : AccessControl.AccessControlState,
  songs : List.List<SongTypes.SongInternal>,
  likes : Map.Map<Common.SongId, Set.Set<Common.UserId>>,
  comments : List.List<EngagementTypes.CommentInternal>,
) {
  public shared ({ caller }) func adminDeleteSong(songId : Common.SongId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    let removed = SongsLib.remove(songs, songId);
    if (removed) {
      ignore EngagementLib.removeAllLikesForSong(likes, songId);
      ignore EngagementLib.removeAllCommentsForSong(comments, songId);
    };
    removed;
  };

  public query ({ caller }) func adminListAllSongs() : async [SongTypes.Song] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Admin only");
    };
    SongsLib.listAll(songs);
  };

  public query ({ caller }) func isAdmin() : async Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };
};
