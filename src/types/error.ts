export interface ApiError {
  Message: string;
  Errors?: Record<string, string[]>;
}

