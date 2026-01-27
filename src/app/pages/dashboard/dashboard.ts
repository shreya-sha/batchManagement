import { Component, OnInit, signal } from '@angular/core';
import { Dashboardser } from '../../services/dashboardser';
import { User } from '../../services/user';
import { AsyncPipe, NgIf } from '@angular/common';
import { delay } from 'rxjs';


@Component({
  selector: 'app-dashboard',
  imports: [NgIf,AsyncPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{

//AdminData=signal<any[]>([]);
AdminData = signal<any>({});
BatchCandidates=signal<any[]>([]);
CandidateData =signal<any>({});

  constructor(private dashser:Dashboardser,public userser:User){
}
 GetBatchEnrollmentByCandidate(){
   // debugger;
   let s1 =  this.userser.loggedUserBSub$.subscribe({
      next:(res)=>{
        debugger;
             const candidateId =res.candidateId;
             this.dashser.getBatchDashboard(candidateId).subscribe({
              next:(res:any)=>{
                    //  console.log(res.data);
                    this.CandidateData.set(res.data);
              }
             })
}
      })}
      
      
ngOnInit(): void {

  this.dashser.getAdminDashBoard().subscribe({
    next:(res:any)=>{
     // debugger;
     this.AdminData.set(res.data);
    // console.log(res.data);
    },
    error:(err)=>{
      //debugger;
      //console.log(err.error)
    }
  })

  this.dashser.getBatchCandidates().subscribe({
    next:(res:any)=>{
    //   console.log(res);
       this.BatchCandidates.set(res.data);
    }
  })
//for candidate only 
this.GetBatchEnrollmentByCandidate();

}
}
//https://feestracking.freeprojectapi.com/api/BatchDashboard/candidate/182