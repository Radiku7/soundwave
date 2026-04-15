import Runtime "mo:core/Runtime";
import Storage "mo:caffeineai-object-storage/Storage";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import SongTypes "../types/songs";
import Common "../types/common";
import SongsLib "../lib/songs";

mixin (
  accessControlState : AccessControl.AccessControlState,
  songs : List.List<SongTypes.SongInternal>,
) {
  var nextSongId : Nat = 0;

  public shared ({ caller }) func uploadSong(
    title : Text,
    artist : Text,
    audioBlob : Storage.ExternalBlob,
    thumbnailBlob : Storage.ExternalBlob,
  ) : async SongTypes.Song {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to upload songs");
    };
    let song = SongsLib.create(songs, nextSongId, title, artist, caller, audioBlob, thumbnailBlob);
    nextSongId += 1;
    song.toPublic();
  };

  public query func getSong(id : Common.SongId) : async ?SongTypes.Song {
    switch (SongsLib.getById(songs, id)) {
      case null null;
      case (?s) ?s.toPublic();
    };
  };

  public query func listSongs(offset : Nat, limit : Nat) : async SongTypes.SongPage {
    SongsLib.listPaginated(songs, offset, limit);
  };

  public query func searchSongs(searchQuery : Text) : async [SongTypes.Song] {
    SongsLib.search(songs, searchQuery);
  };

  public query func getSongsByUploader(uploader : Principal) : async [SongTypes.Song] {
    SongsLib.getByUploader(songs, uploader);
  };
};
