export interface loginInterface {
    login: string,
    password: string
}

export interface RegisterRequest {
  email?: string;        
  phone?: string;       
  password: string;
  fullName: string;
  dateOfBirth: string;
  userName: string;
  avatar?: string | null;     
}

export type MediaItem = {
  type: "image" | "video";
  uri: string;
};

export interface FollowItem {
  followId: number;
  userId: number;
  username: string;
  fullName: string;
  avatarUrl: string | null;
}

export type FollowSection = {
  title: string;
  data: FollowItem[];
  type: "pending" | "follower" | "following";
};

export type Conversation = {
  user?: { id?: number; avatarUrl?: string; username?: string };
  lastMessage?: { id: number; content: string };
  lastMessageTime?: string;
  unreadCount: number;
};

