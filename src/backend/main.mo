import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import SongTypes "types/songs";
import EngagementTypes "types/engagement";
import UserTypes "types/users";
import Common "types/common";
import SongsApi "mixins/songs-api";
import EngagementApi "mixins/engagement-api";
import UsersApi "mixins/users-api";
import AdminApi "mixins/admin-api";

actor {
  // Authorization state (first authenticated user becomes admin)
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Object storage infrastructure
  include MixinObjectStorage();

  // Songs state
  let songs = List.empty<SongTypes.SongInternal>();

  // Engagement state
  let likes = Map.empty<Common.SongId, Set.Set<Common.UserId>>();
  let comments = List.empty<EngagementTypes.CommentInternal>();

  // User profiles state
  let profiles = Map.empty<Common.UserId, UserTypes.UserProfile>();

  // Mixins
  include SongsApi(accessControlState, songs);
  include EngagementApi(accessControlState, songs, likes, comments);
  include UsersApi(accessControlState, profiles, songs);
  include AdminApi(accessControlState, songs, likes, comments);
};
