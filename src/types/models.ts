export interface IFeed {
  id: string;
  createdAt?: string;
  location?: string;
  image?: string;
  mediaList?: string[];
  video?: string;
  title?: string;
  caption?: string;
  mentionImmutableIds: string[];
  user?: IUser;
  time?: string;
  tags?: string[];
  reaction_counts?: {
    comment?: number;
    like?: number;
  };
  latest_reactions?: {
    comment: IComment[];
    like: Ilike[];
  };
  own_reactions: {
    comment: IComment[];
    like: Ilike[];
  };
}

export interface Ilike {
  id: string;
  user_id: string;
  post: IFeed;
  type: string;
  createdAt: string;
  updatedAt: string;
}

export interface IUser {
  userId: string;
  fistName: string;
  lastName: string;
  userName: string;
  phoneNumber?: string;
  email?: string;
  userNameImmutable?: string;
  password: string;
  firstName: string;
  avatarUrl?: string;
  bio?: string;
}
export interface IFriend {
  id: string;
  username: string;
  profileImage?: string;
  posts?: number;
  following: number;
  followers: number;
  follow: boolean;
}

export interface IComment {
  id: string;
  like?: number;
  createdAt: string;
  updatedAt: string;
  data: {
    text: string;
  };
  user_id: string;
  replies: [];
  profileImageURL: string;
  user: IUser;
}

export interface IStories {
  ownerId: null;
  _id: string;
  content: string;
  type: string;
  finsihed?: number;
}
