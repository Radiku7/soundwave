import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Types "../types/users";
import SongTypes "../types/songs";
import Common "../types/common";

module {
  public type UserProfile = Types.UserProfile;
  public type UserStats = Types.UserStats;

  public func getOrCreate(
    profiles : Map.Map<Common.UserId, UserProfile>,
    caller : Principal,
  ) : UserProfile {
    switch (profiles.get(caller)) {
      case (?profile) profile;
      case null {
        let defaultProfile : UserProfile = {
          name = "User_" # caller.toText().size().toText();
        };
        profiles.add(caller, defaultProfile);
        defaultProfile;
      };
    };
  };

  public func save(
    profiles : Map.Map<Common.UserId, UserProfile>,
    caller : Principal,
    profile : UserProfile,
  ) {
    profiles.add(caller, profile);
  };

  public func get(
    profiles : Map.Map<Common.UserId, UserProfile>,
    user : Principal,
  ) : ?UserProfile {
    profiles.get(user);
  };

  public func getStats(
    profiles : Map.Map<Common.UserId, UserProfile>,
    songs : List.List<SongTypes.SongInternal>,
    user : Principal,
  ) : UserStats {
    let uploadedSongs = songs.filter(func(s) { Principal.equal(s.uploader, user) });
    let uploadedSongCount = uploadedSongs.size();
    let totalLikesReceived = uploadedSongs.foldLeft(
      0,
      func(acc, s) { acc + s.likeCount },
    );
    { uploadedSongCount; totalLikesReceived };
  };
};
