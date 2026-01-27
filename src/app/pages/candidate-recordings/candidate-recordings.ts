import { Component, ElementRef, Inject, OnDestroy, OnInit, signal, Signal, ViewChild } from '@angular/core';
import { Httpser } from '../../services/httpser';
import { IBatchResult } from '../../Constamts/IBatchResult';
import { candidateModel } from '../../Constamts/candidateModel';
import { Subscription } from 'rxjs';
import { User } from '../../services/user';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
declare var bootstrap: any;
@Component({
  selector: 'app-candidate-recordings',
  imports: [],
  templateUrl: './candidate-recordings.html',
  styleUrl: './candidate-recordings.css',
})
export class CandidateRecordings implements OnInit, OnDestroy{
 //http=Inject(HttpClient);
 
  
 upload(event:any){
  const formdata =new FormData();
  debugger;
  formdata.append('file',event.currentTarget.files[0])
  debugger;
   this.http.post('https://stroreapi.gerasim.in/api/Customer/Upload',formdata).subscribe({
  next:(res:any)=>{
    debugger;
  }
})
//this.formdata.append()
 }

batchs=signal<any[]>([]);
topicDetails=signal<any[]>([]);

safeVideoUrl!: SafeResourceUrl;


@ViewChild('model')modelref!:ElementRef;

subscription$:Subscription[]=[];

 //batchlist = signal<batchModel[]>([]);

constructor(private http:HttpClient,private https:Httpser,private userser:User,private sanitizer: DomSanitizer){

}
 openVideo(apiUrl: string) {
    const videoId = apiUrl.split('youtu.be/')[1]?.split('?')[0];

    const embedUrl = `https://www.youtube.com/embed/${videoId}`;
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);

    const modal = new bootstrap.Modal(
      document.getElementById('videoModal')
    );
    modal.show();
  }

OpenModel(videourl:string){
 if(this.modelref){
  this.modelref.nativeElement.style.display='block';
   const videoId = videourl.split('youtu.be/')[1]?.split('?')[0];

    const embedUrl = `https://www.youtube.com/embed/${videoId}`;
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);

 }
}
CloseModel(){
  if(this.modelref){
  this.modelref.nativeElement.style.display='none';
 }
}
ngOnInit(): void {
  this.GetBatchEnrollmentByCandidate();
}
getRecordings(recordingId:number){
 let s3=  this.https.getCandidateSessionById(recordingId).subscribe({
    next:(res:IBatchResult)=>{
      this.topicDetails.set(res.data);
              debugger;
    },
    error:()=>{
     
    }
  })
  this.subscription$.push(s3);
}
 GetBatchEnrollmentByCandidate(){
    debugger;
   let s1 =  this.userser.loggedUserBSub$.subscribe({
      next:(res)=>{
        debugger;
             const candidateId =res.candidateId; 
            // alert(candidateId);
            let s2=  this.https.GetCandidateRecordingsById(candidateId).subscribe({
        next:(res)=>{
          debugger;
          console.log(res.data);
            this.batchs.set(res.data);
        },
        error:(err)=>{
          debugger;
          alert(err.error);
        }
       })
       this.subscription$.push(s2);
      }
  
    })
     this.subscription$.push(s1);
   // const candidateId = this.https.getLoggedCanddiateId()
      //  this.https.GetCandidateRecordingsById(candidateId).subscribe({
      //   next:(res)=>{
      //     debugger;
      //       this.batchs.set(res.data);
      //   },
      //   error:(err)=>{
      //     alert(err.error);
      //   }
      //  })
  }
  // GetBatchEnrollmentByCandidate(){
  //   debugger;
  //  let s1 =  this.https.loggedUserBSub$.subscribe({
  //     next:(res)=>{
  //       debugger;
  //            const candidateId =res.candidateId; 
  //            alert(candidateId);
  //           let s2=  this.https.GetCandidateRecordingsById(candidateId).subscribe({
  //       next:(res)=>{
  //         debugger;
  //           this.batchs.set(res.data);
  //       },
  //       error:(err)=>{
  //         debugger;
  //         alert(err.error);
  //       }
  //      })
  //      this.subscription$.push(s2);
  //     }
  
  //   })
  //    this.subscription$.push(s1);
  //  // const candidateId = this.https.getLoggedCanddiateId()
  //     //  this.https.GetCandidateRecordingsById(candidateId).subscribe({
  //     //   next:(res)=>{
  //     //     debugger;
  //     //       this.batchs.set(res.data);
  //     //   },
  //     //   error:(err)=>{
  //     //     alert(err.error);
  //     //   }
  //     //  })
  // }
   ngOnDestroy(): void {
   this.subscription$.forEach(s=>s.unsubscribe());
 }
}
