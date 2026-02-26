export interface Contribution {
  id: number;
  userId: number;
  title: string;
  description: string;
  url: string;
  typeId: number;
  likesCount: number;
  facultyId: number;
  degreeId: number;
  yearId: number;
  subjectId: number;
  isActive: boolean;
  createdAt: Date;
}
