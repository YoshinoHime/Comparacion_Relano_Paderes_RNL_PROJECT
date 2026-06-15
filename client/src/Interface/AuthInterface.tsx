export interface UserDetails {
  user_id: number;
  first_name: string;
  middle_name?: string;
  last_name: string;
  suffix_name?: string;
  position?: {
    position_id: number;
    position_name: string;
  };
  birth_date?: string;
  age?: string | number;
  username: string;
  profile_picture?: string | null;
}

export interface LoginCredentialsErrorFields {
  username?: string[];
  password?: string[];
}

export interface AuthResponse {
  user: UserDetails;
  token: string;
}
