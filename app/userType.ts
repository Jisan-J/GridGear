export interface UserType {
  _id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string;
  createdAt: string;
  updatedAt: string;
  phone:string;
  role: "customer" | "owner" | "admin";
}