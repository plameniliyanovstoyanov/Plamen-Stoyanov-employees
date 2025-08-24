export type EmployeeWorkData = {
  employeeId: string;
  projectId: string;
  dateFrom: string;
  dateTo: string;
}

export type CollaborationPair = {
  employee1Id: string;
  employee2Id: string;
  totalDaysWorked: number;
  projects: ProjectCollaboration[];
}

export type ProjectCollaboration = {
  projectId: string;
  daysWorked: number;
  dateFrom: string;
  dateTo: string;
}

export type FileUploadState = {
  isFileSelected: boolean;
  isProcessing: boolean;
  hasErrors: boolean;
  errors: string[];
  employeeWorkData: EmployeeWorkData[];
}

export type AnalysisResult = {
  longestCollaborationPair: CollaborationPair | null;
  allPairs: CollaborationPair[];
  totalRecords: number;
}
