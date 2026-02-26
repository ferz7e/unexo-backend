export type SessionDataResponseDTO = {
  id: number;
  name: string;
  email: string;
  profilePhoto?: string | null;
  role: string;
  points: number;
  strikes: number;
  aliasCbu: string | null;
  cafesitoUrl: string | null;
};
