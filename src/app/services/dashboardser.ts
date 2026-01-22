import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { app_constants } from '../Constamts/url.constant';

@Injectable({
  providedIn: 'root',
})
export class Dashboardser {

  
  constructor(private http:HttpClient){

  }
  getAdminDashBoard(){
     return this.http.get(app_constants.DashboardLink);
  }
   
  getBatchCandidates(){
    return this.http.get(app_constants.Dash_BatchCandidate);
  }
  getBatchDashboard(id:number){
    return this.http.get(app_constants.Dash_Candidate + id) ;
  }
  
}
