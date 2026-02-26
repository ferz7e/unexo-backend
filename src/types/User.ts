export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  profilePhoto: string | null;
  registerDate: Date;
  resetToken: string | null;
  resetTokenExpiration: Date | null;
  role: "user" | "admin" | "founder";
  points: number;
  strikes: number;
  isVerified: boolean;
  registerToken: string | null;
  aliasCbu: string | null;
  cafesitoUrl: string | null;
}
