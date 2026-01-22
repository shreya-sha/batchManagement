import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { batchModel } from '../Constamts/batchModel';
import { candidateModel } from '../Constamts/candidateModel';
// import { CandidateModel } from '../Constamts/candidateModel';
import { IBatchResult } from '../Constamts/IBatchResult';
import { enrollmentModel } from '../Constamts/enrollmentModel';
import { batchsessionModel } from '../Constamts/batchsessionModel';
import { BehaviorSubject } from 'rxjs';
import{app_constants} from '../Constamts/url.constant'

@Injectable({
  providedIn: 'root',
})
export class Httpser {
  //get
  //https://feestracking.freeprojectapi.com/api/Batches
  loggedUser1:candidateModel =new candidateModel();
// public loggedUserBSub$:BehaviorSubject<candidateModel>=new BehaviorSubject<candidateModel>(this.loggedUser1);
   loggedUser:any;
 candidateId:number=0;
  // getLogData()
  // {
  //   debugger;
  //    const data =localStorage.getItem('logeduser');
     
  //   if(data!=null){
  //     const  data1  = JSON.parse(data);//
  //     this.loggedUserBSub$.next(data1);
  //     debugger;
  //       //  this.candidateId=this.loggedUser.candidateId;
  //       //  return this.candidateId;
  //   }
  // }

  constructor(private http:HttpClient){
        const data =localStorage.getItem('logeduser');
     
  //   if(data!=null){
  //     const  data1  = JSON.parse(data);//
  //     this.loggedUserBSub$.next(data1);
  //     alert(data1.email);
  // }
}
  //Bacthes 
  PostBatch(batchobj:batchModel){
    debugger;
            return this.http.post<IBatchResult>(app_constants.BatchLink,batchobj);
  }
 // urllink:string="https://feestracking.freeprojectapi.com/api/Batches";
  GetAllBatch(){
   debugger;
    return this.http.get<IBatchResult>(app_constants.BatchLink);
  }
  DeleteBatchId(batchid:number){
   return this.http.delete<IBatchResult>(app_constants.BatchLink + '/' + batchid)
  }
  UpdateBatch(batchid:number,data:batchModel){
    debugger;
    return this.http.put<IBatchResult>(app_constants.BatchLink + '/'+ batchid ,data);
  }
 GetBatchByid(id:number){
  //https://feestracking.freeprojectapi.com/api/Batches/121
  return this.http.get(app_constants.BatchLink +'/'+ id);
 }
  //candidate 
  //https://feestracking.freeprojectapi.com/api/Candidates
 // candidatellink: string = "https://feestracking.freeprojectapi.com/api/Candidates";

  PostCandidate(candidateobj: candidateModel) {
   // debugger;
    return this.http.post<IBatchResult>(app_constants.CandidateLink, candidateobj);
  }

  GetAllCandidate() {
    return this.http.get<IBatchResult>(app_constants.CandidateLink);
  }
  DeleteCandidateId(Candidateid: number) {
    return this.http.delete<IBatchResult>(app_constants.CandidateLink +'/' + Candidateid)
  }
  UpdateCandidate(Candidateid: number, data: candidateModel) {
   // debugger;
    return this.http.put<IBatchResult>(app_constants.CandidateLink + '/' + Candidateid, data);
  }

 
PostEnrolllment(obj: enrollmentModel) {
   // debugger;
    return this.http.post<IBatchResult>(app_constants.EnrollLink, obj);
  }

  GetAllEnrollments() {
    return this.http.get<IBatchResult>(app_constants.EnrollLink+'/GetAllEnrollment');
  }
  DeleteEnrollmentId(enrollmentId: number) {
  // debugger;
    return this.http.delete<IBatchResult>(app_constants.EnrollLink +'/' + enrollmentId)
  }
  UpdatEnrollment(enrollmentId: number, data: enrollmentModel) {
    debugger;
   // https://feestracking.freeprojectapi.com/api/BatchEnrollments/49
    return this.http.put<IBatchResult>(app_constants.EnrollLink + '/' + enrollmentId, data);
  }
  //https://feestracking.freeprojectapi.com/api/BatchEnrollments/getEnrollentById?enrollmentid=45
  GetEnrollmentById(id:number){
  //debugger;
  const url= app_constants.EnrollLink +'/getEnrollentById?enrollmentid=' + id
    return this.http.get<IBatchResult>(url);
//https://feestracking.freeprojectapi.com/api/BatchEnrollments/getEnrollentById?enrollmentid=87
  }
  // session METHODS

// Sessionurl:string='https://feestracking.freeprojectapi.com/api/BatchSessions'
   PostSession(obj: batchsessionModel) {
    debugger;
    return this.http.post<IBatchResult>(app_constants.SessionLink, obj);
  }

  GetAllSessions() {
    return this.http.get<IBatchResult>(app_constants.SessionLink+'/GetAllSessionsRecordings');
  }
  GetSessionById(sessionId:number){
    return this.http.get<IBatchResult>(app_constants.SessionLink + '/getSesssionById?sessionId=' +sessionId );
  }
  UpdateSession(id:number,sessionobj:batchsessionModel){
    debugger;
      return this.http.put<IBatchResult>(app_constants.SessionLink + '/'+ id ,sessionobj)
  }
  Deletesession(id:number){
    
    return this.http.delete<IBatchResult>(app_constants.SessionLink + '/' + id);
  }


// getLoggedCanddiateId(){
//        const data =localStorage.getItem('logeduser');
//     // debugger;
//     if(data!=null){
//         this.loggedUser   = JSON.parse(data);//
//          this.candidateId=this.loggedUser.candidateId;
//          return this.candidateId;
//          if(this.loggedUser.role=='Admin')
//          {
//            //  this.IsAdmin=true;
         
//          }
//     }
//     else
//       return 0;

// }
  //candidate recordings API
  //https://feestracking.freeprojectapi.com/api/BatchEnrollments/by-candidate/142

  GetCandidateRecordingsById(Id:number){
    debugger
    return this.http.get<IBatchResult>(app_constants.EnrollLink + '/by-candidate/' + Id);
  }
  getCandidateSessionById(id:number){
    return this.http.get<IBatchResult>(app_constants.SessionLink+'/by-batch/'+id);
  }
  //https://feestracking.freeprojectapi.com/api/BatchSessions/by-batch/210
}


// batchId
// : 
// 210
// createdAt
// : 
// "2026-01-16T16:04:50.977"
// displayOrder
// : 
// 0
// durationInMinutes
// : 
// 0
// sessionDate
// : 
// "2026-01-16T00:00:00"
// sessionId
// : 
// 64
// topicDescription
// : 
// "Ng For In ANgular"
// topicName
// : 
// "NgFor Angular"
// updatedAt
// : 
// "2026-01-16T16:04:50.977"
// youtubeVideoId
// :

//batch session post
// {
//   "sessionId": 0,
//   "batchId": 161,
//   "topicName": "VS code folder setup",
//   "topicDescription": "string",
//   "youtubeVideoId": "string",
//   "durationInMinutes": 10,
//   "sessionDate": "2026-01-11T07:42:21.111Z",
//   "displayOrder": 1,
//   "createdAt": "2026-01-11T07:42:21.111Z",
//   "updatedAt": "2026-01-11T07:42:21.111Z"
// }
//   https://feestracking.freeprojectapi.com/api/BatchSessions

//https://feestracking.freeprojectapi.com/api/BatchSessions/GetAllSessionsRecordings

  // "result": true,
  // "message": "Session fetched successfully",
  // "data": [
  //   {}]


//   "result": true,
//   "message": "Batch created successfully",
//   "data": {
//     "batchId": 42,
//     "batchName": "JAVA SCRIPT",
//     "description": "JS BASIC",
//     "startDate": "2026-01-04T00:00:00",
//     "endDate": "2026-01-04T05:05:21.599Z",
//     "isActive": true,
//     "createdAt": "2026-01-04T00:00:00",
//     "updatedAt": "2026-01-04T05:05:21.599Z"
//   }
// }
// Response headers
//POST
//https://feestracking.freeprojectapi.com/api/Batches
// {
//   "batchId": 0,
//   "batchName": "string",
//   "description": "string",
//   "startDate": "2026-01-04T05:03:03.000Z",
//   "endDate": "2026-01-04T05:03:03.000Z",
//   "isActive": true,
//   "createdAt": "2026-01-04T05:03:03.000Z",
//   "updatedAt": "2026-01-04T05:03:03.000Z"
// }
// {
//   "candidateId": 0,
//   "fullName": "splgdds dskjfhkjs",
//   "email": "user@eplxample.com",
//   "mobileNumber": "90875555",
//   "password": "string",
//   "role": "string",
//   "isActive": true,
//   "createdAt": "2026-01-07T06:14:22.188Z",
//   "updatedAt": "2026-01-07T06:14:22.188Z"
// }