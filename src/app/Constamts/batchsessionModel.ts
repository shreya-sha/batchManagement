export class batchsessionModel{
     sessionId:number;
    batchId: number;
   topicName: string;
   topicDescription: string;
   youtubeVideoId: string;
   durationInMinutes: number;
   sessionDate: string;
   displayOrder: number;
   createdAt: Date;
   updatedAt: Date;
   constructor(){
    this.batchId=0;
    this.sessionId=0;
    this.createdAt=new Date();
    this.displayOrder=0;
    this.durationInMinutes=0;
    this.sessionDate="";
    this.topicDescription="";
    this.topicName="";
    this.updatedAt=new Date();
    this.youtubeVideoId="";
   }
}