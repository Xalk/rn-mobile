export interface IUser {
    id: number;
    email: string;
}

export interface ISignInRequest {
    email: string;
    password: string;
}

export interface ISignUpRequest {
    name: string;
    email: string;
    password: string;
}

export interface ITokens {
    access: string;
    refresh: string;
}
