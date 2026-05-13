export interface User {
  id: number;
  email: string;
  created_at: string;
}

export interface Task {
  id: number;
  user_id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthResponse {
  token: string;
}

export interface RegisterResponse {
  message: string;
  user_id: number;
}

export interface ApiError {
  error: string;
}

export interface TasksResponse {
  tasks: Task[];
  count: number;
}