export interface Student {
  id?: number;
  name: string;
  email: string;
  level: number;
  grade: number;
}

export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
}