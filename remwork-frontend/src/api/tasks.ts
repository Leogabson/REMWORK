import axiosInstance from "./axiosInstance";
import type { Task, TasksResponse } from "../types";

export interface TaskPayload {
  title: string;
  description?: string;
  completed?: boolean;
}

export const getTasks = async (): Promise<TasksResponse> => {
  const response = await axiosInstance.get<TasksResponse>("/api/tasks");
  return response.data;
};

export const getTask = async (id: number): Promise<Task> => {
  const response = await axiosInstance.get<Task>(`/api/tasks/${id}`);
  return response.data;
};

export const createTask = async (data: TaskPayload): Promise<Task> => {
  const response = await axiosInstance.post<Task>("/api/tasks", data);
  return response.data;
};

export const updateTask = async (
  id: number,
  data: TaskPayload
): Promise<Task> => {
  const response = await axiosInstance.put<Task>(`/api/tasks/${id}`, data);
  return response.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/api/tasks/${id}`);
};