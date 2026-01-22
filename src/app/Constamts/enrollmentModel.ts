export class enrollmentModel {
  enrollmentId: number;
  batchId: number;
  candidateId: number;
  enrollmentDate: Date;
  isActive: boolean;
  fullName: string;
  mobileNumber: number;
  batchName: string;

  constructor() {
    this.enrollmentId = 0;
    this.batchId = 0;
    this.candidateId = 0;
    this.enrollmentDate = new Date();
    this.isActive = true;
    this.fullName = "";
    this.mobileNumber = 0;
    this.batchName = "";
  }
}