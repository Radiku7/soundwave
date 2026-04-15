import Storage "mo:caffeineai-object-storage/Storage";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Types "../types/songs";
import Common "../types/common";

module {
  public type SongInternal = Types.SongInternal;
  public type Song = Types.Song;
  public type SongPage = Types.SongPage;

  public func toPublic(self : SongInternal) : Song {
    {
      id = self.id;
      title = self.title;
      artist = self.artist;
      uploader = self.uploader;
      uploadedAt = self.uploadedAt;
      audioBlob = self.audioBlob;
      thumbnailBlob = self.thumbnailBlob;
      likeCount = self.likeCount;
      commentCount = self.commentCount;
    };
  };

  public func create(
    songs : List.List<SongInternal>,
    nextId : Nat,
    title : Text,
    artist : Text,
    uploader : Principal,
    audioBlob : Storage.ExternalBlob,
    thumbnailBlob : Storage.ExternalBlob,
  ) : SongInternal {
    let song : SongInternal = {
      id = nextId;
      title;
      artist;
      uploader;
      uploadedAt = Time.now();
      audioBlob;
      thumbnailBlob;
      var likeCount = 0;
      var commentCount = 0;
    };
    songs.add(song);
    song;
  };

  public func getById(songs : List.List<SongInternal>, id : Common.SongId) : ?SongInternal {
    songs.find(func(s) { s.id == id });
  };

  public func listPaginated(songs : List.List<SongInternal>, offset : Nat, limit : Nat) : SongPage {
    let total = songs.size();
    // newest first: reverse then paginate
    let reversed = songs.reverse();
    let result = List.empty<Song>();
    var i = 0;
    for (s in reversed.values()) {
      if (i >= offset and i < offset + limit) {
        result.add(toPublic(s));
      };
      i += 1;
    };
    {
      songs = result.toArray();
      total;
      offset;
    };
  };

  public func search(songs : List.List<SongInternal>, searchTerm : Text) : [Song] {
    let lower = searchTerm.toLower();
    songs.filter(func(s) {
      s.title.toLower().contains(#text lower) or s.artist.toLower().contains(#text lower)
    })
    .reverse()
    .map<SongInternal, Song>(func(s) { toPublic(s) })
    .toArray();
  };

  public func getByUploader(songs : List.List<SongInternal>, uploader : Principal) : [Song] {
    songs.filter(func(s) { Principal.equal(s.uploader, uploader) })
    .reverse()
    .map<SongInternal, Song>(func(s) { toPublic(s) })
    .toArray();
  };

  public func remove(songs : List.List<SongInternal>, id : Common.SongId) : Bool {
    let sizeBefore = songs.size();
    let filtered = songs.filter(func(s) { s.id != id });
    songs.clear();
    songs.append(filtered);
    songs.size() < sizeBefore;
  };

  public func incrementLike(songs : List.List<SongInternal>, id : Common.SongId) {
    songs.mapInPlace(func(s) {
      if (s.id == id) { s.likeCount += 1 };
      s;
    });
  };

  public func decrementLike(songs : List.List<SongInternal>, id : Common.SongId) {
    songs.mapInPlace(func(s) {
      if (s.id == id and s.likeCount > 0) { s.likeCount -= 1 };
      s;
    });
  };

  public func incrementComment(songs : List.List<SongInternal>, id : Common.SongId) {
    songs.mapInPlace(func(s) {
      if (s.id == id) { s.commentCount += 1 };
      s;
    });
  };

  public func decrementComment(songs : List.List<SongInternal>, id : Common.SongId) {
    songs.mapInPlace(func(s) {
      if (s.id == id and s.commentCount > 0) { s.commentCount -= 1 };
      s;
    });
  };

  public func listAll(songs : List.List<SongInternal>) : [Song] {
    songs.reverse()
    .map<SongInternal, Song>(func(s) { toPublic(s) })
    .toArray();
  };
};
