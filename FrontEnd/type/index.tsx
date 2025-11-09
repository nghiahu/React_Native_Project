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


