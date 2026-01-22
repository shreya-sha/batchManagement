export class batchModel {
    batchId: number;
    batchName: string;
    description: string;
    startDate: string;
    endDate: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;

    constructor() {
        this.batchId = 0;
        this.batchName = "";
        this.description = "";
        this.createdAt =new Date();
        this.isActive = true;
        this.startDate = "";
        this.endDate = "";
        this.updatedAt = new Date();
    }
}