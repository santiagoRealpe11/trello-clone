export interface ToDo {
  id: string;
  title: string;
  labels?: string[]; // Agrega esta propiedad
  description?: boolean;
  comments?: number;
  attachments?: number;
}

export interface Column {
  id: string; // Agrega el id
  title: string;
  todos: ToDo[];
}
