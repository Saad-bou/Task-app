export type Priority = "Urgent" | "Moyenne" | "Basse";

export type Todo = {
  id: string;        
  text: string;
  priority: Priority;
};
