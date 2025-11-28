export interface User {
    id: number;
    username: string;
    email: string;
    is_pro: boolean;
    is_active: boolean;
}

export interface AuthResponse {
    access: string;
    refresh: string;
}

export interface UserResponse {
    id: number;
    username: string;
    email: string;
    is_pro: boolean;
    is_active: boolean;
}
