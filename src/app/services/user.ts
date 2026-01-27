import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { candidateModel } from '../Constamts/candidateModel';

@Injectable({
  providedIn: 'root',
})
export class User {
  loggedUser1:candidateModel =new candidateModel();
  public loggedUserBSub$:BehaviorSubject<candidateModel>=new BehaviorSubject<candidateModel>(this.loggedUser1);
  
  Searchchange$:Subject<string>=new Subject<string>;
  
  constructor(private http:HttpClient){
    
  }
  getuserLogin(){
       const data =localStorage.getItem('logeduser');
    
    if(data!=null){
      const  data1  = JSON.parse(data);//
      this.loggedUserBSub$.next(data1);
      //alert(data1.email);
  }
  }
}
