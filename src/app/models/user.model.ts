export interface User {
  uid: string;
  nom: string;
  prenom: string;
  age: number;
  email: string;
  role: 'user' | 'admin';
  isActive: boolean;
  createdAt: Date;
}