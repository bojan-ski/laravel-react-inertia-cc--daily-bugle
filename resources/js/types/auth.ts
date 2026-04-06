export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: string;
}

export interface LoginForm {
    email: string;
    password: string;
}

export interface RegisterForm {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface ForgotPasswordForm {
    email: string;
}

export interface ResetPasswordProps {
    token: string;
    email: string;
}

export interface ResetPasswordForm {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
}
