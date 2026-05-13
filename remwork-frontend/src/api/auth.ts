import axiosInstance from "./axiosInstance";
import type { AuthResponse, RegisterResponse } from "../types";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
}

export const login = async (payload: LoginPayload): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>(
    "/api/auth/login",
    payload
  );
  return response.data;
};

export const register = async (
  payload: RegisterPayload
): Promise<RegisterResponse> => {
  const response = await axiosInstance.post<RegisterResponse>(
    "/api/auth/register",
    payload
  );
  return response.data;
};