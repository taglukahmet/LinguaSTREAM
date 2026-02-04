export type LoginData = {
    username: string;
    password: string;
};

export type SignupData = {
    username: string;
    password: string;
    email: string;
    first_name: string;
    last_name: string;
};

export type LoginResponse = {
    access: string;
    refresh: string;
    user_profile_id: string;
    first_name: string;
    last_name: string;
};

export type AuthUser = {
    user_profile_id: string;
    first_name: string;
    last_name: string;
};