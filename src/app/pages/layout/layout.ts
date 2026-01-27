import { Component, OnDestroy } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Httpser } from '../../services/httpser';
import { AsyncPipe, NgIf } from "@angular/common";
import { User } from '../../services/user';
// import { User } from '../../services/user';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, NgIf,AsyncPipe],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnDestroy{
  ngOnDestroy(): void {
   // this.userser.Searchchange$.unsubscribe();
  }
logged:any;
loggedUser:any;
IsAdmin:boolean=false;;
userrole:any="";

  constructor(private router:Router,public userser:User){
    
             // this.http.getLogData();
             // this.http.loggedUserBSub$.subscribe(value=>{
        //this.userrole =value.role;
        debugger;
        this.userser.getuserLogin();
              }
             // );

   // const data =localStorage.getItem('logeduser');
   // debugger;
    // if(data!=null){
    //      this.loggedUser   = JSON.parse(data);//

    //      if(this.loggedUser.role=='Admin')
    //      {
    //          this.IsAdmin=true;
    //      }
    // }

onsearch(event:any){
  const searchtx=    event.target.value;
  this.userser.Searchchange$.next(searchtx);
  debugger;
}
    logout(){
    //debugger;
 localStorage.removeItem('logeduser');
 localStorage.removeItem('token');
 
  //this.userser.loggedUserBSub$.complete();

 this.router.navigateByUrl('login');
}
}
