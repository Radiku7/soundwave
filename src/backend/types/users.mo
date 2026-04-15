import Common "common";

module {
  public type UserId = Common.UserId;

  public type UserProfile = {
    name : Text;
  };

  public type UserStats = {
    uploadedSongCount : Nat;
    totalLikesReceived : Nat;
  };
};
