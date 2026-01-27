import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { batchModel } from '../../Constamts/batchModel';
import { Httpser } from '../../services/httpser';
import { IBatchResult } from '../../Constamts/IBatchResult';
import { batchsessionModel } from '../../Constamts/batchsessionModel';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { withDebugTracing } from '@angular/router';
import { DatePipe, NgIf } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-batchsession',
  imports: [ReactiveFormsModule, DatePipe, NgIf],
  templateUrl: './batchsession.html',
  styleUrl: './batchsession.css',
})
export class Batchsession implements OnInit ,OnDestroy{
   IsEditNew:boolean=true;
   sessionobj:batchsessionModel =new batchsessionModel();

    batchlist = signal<batchModel[]>([]);
    sessionList=signal<batchsessionModel[]>([]);
    subscription$:Subscription[]=[];

    sessionform:FormGroup =new FormGroup({
      sessionId:new FormControl(0),
    batchId: new FormControl(0),
   topicName: new FormControl("",Validators.required),
   topicDescription: new FormControl("",Validators.required),
   youtubeVideoId: new FormControl("",Validators.required),
   durationInMinutes: new FormControl(10,Validators.required),
   sessionDate: new FormControl(),
  // createdAt:new FormControl(),
   //updatedAt:new FormControl(),
   displayOrder: new FormControl(0,Validators.required)
    })

    constructor(private http:Httpser){

    }
    ngOnInit(): void {
       this.GetBatchRecords();
       this.GetAllSessions();
    }
    
     GetBatchRecords() {
      let s1=  this.http.GetAllBatch().subscribe({
          next: (res: IBatchResult) => {
           debugger;
            this.batchlist.set(res.data);//  console.log(res.data);
          }
        })
        this.subscription$.push(s1);
      }

      GetAllSessions(){
       let s2=   this.http.GetAllSessions().subscribe({
            next:(res:any)=>{
              this.sessionList.set(res.data);
             debugger;
            },
            error:(err)=>{
              alert(err.error);
            }
          })
          this.subscription$.push(s2);
      }
   OnInsert(){
    debugger;
    this.sessionobj =this.sessionform.value;
     console.log(this.sessionform.value);

     let s3= this.http.PostSession(this.sessionobj).subscribe({
      next:(res)=>{
        alert(res.message);
        console.log(res.message);
        this.GetAllSessions();
        this.InitializeControls();
      },
      error:(err)=>{
        debugger;
        alert(err.error);
      }
     })
     this.subscription$.push(s3);
   }
   Reset(){
    this.InitializeControls();
   }
   OnUpdate(){
      this.sessionobj =this.sessionform.value;
     console.log(this.sessionform.value);

     let s4= this.http.UpdateSession(this.sessionobj.sessionId,this.sessionobj).subscribe({
      next:(res)=>{
        alert(res.message);
         this.GetAllSessions();
         this.InitializeControls();
         this.IsEditNew=true;
        debugger;
        console.log(res.message);
      },
      error:(err)=>{
        debugger;
        alert(err.error + 'In edit mode');
      }
     })

     this.subscription$.push(s4);
   }
   
   OnDelete(id:number)
   {
    const result = confirm("Are you sure to delete this session ? ");
    if(result){
   let s5= this.http.Deletesession(id).subscribe({
      next:(res:IBatchResult)=>{
           alert(res.message);
           this.GetAllSessions();
      },
      error:(err)=>{

      }
    })
    this.subscription$.push(s5);
  }
   }
   OnEdit(item:batchsessionModel){
    this.IsEditNew=false;
    debugger;
    //call getseesion ny id here 
    let s6 = this.http.GetSessionById(item.sessionId).subscribe({
      next:(res:IBatchResult)=>{
      debugger;
             this.sessionform.setValue(res.data);
//             this.sessionform =new FormGroup({
//    sessessionId:new FormControl(item.sessionId),
//    batchId :new FormControl(item.batchId),
//     topicName:new FormControl(item.topicName),
//     mobilsessionDate: new FormControl(item.sessionDate),
//     displayOrder:new FormControl(item.displayOrder),
//     topicDescription:new FormControl(item.topicDescription),
//     youtubeVideoId: new FormControl(item.youtubeVideoId)
// })
             //console.log(res.data);
      },
      error:(err)=>{
  alert(err.error.message + "in session")
      }
    })

    this.subscription$.push(s6);
  
   }
   InitializeControls(){
    this.sessionform.get('topicName')?.reset();
    this.sessionform.get('topicDescription')?.reset();
    this.sessionform.get('youtubeVideoId')?.reset();
    this.sessionform.get('durationInMinutes')?.reset();
    this.sessionform.get('displayOrder')?.reset();
    this.sessionform.get('sessionDate')?.reset();
    this.sessionform.get('batchId')?.reset();

   }

   ngOnDestroy(): void {
     this.subscription$.forEach((S)=>S.unsubscribe());
   }
}
