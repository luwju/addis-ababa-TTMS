export type User = {
  username: string;
  password: string;
  role: "traffic" | "city";
};

export const users: User[] = [
  { username: "traffic1", password: "traffic123", role: "traffic" },
  { username: "city1", password: "city123", role: "city" },
];
