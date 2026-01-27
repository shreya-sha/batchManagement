import { Component, inject, OnDestroy, signal, Signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { maxLength, minLength, required, validate } from '@angular/forms/signals';
import { Httpser } from '../../services/httpser';
import { candidateModel } from '../../Constamts/candidateModel';
import { CommonModule, NgIf } from '@angular/common' ; //"../../../../node_modules/@angular/common/types/_common_module-chunk";
import { Subscription } from 'rxjs';
import { User } from '../../services/user';
import { searchInArray } from '../../Helper/helper';

@Component({
  selector: 'app-candidate',
  imports: [ReactiveFormsModule, NgIf,CommonModule],
  templateUrl: './candidate.html',
  styleUrl: './candidate.css',
})
export class Candidate implements OnDestroy{
  IsEditNew: boolean = true;
  candidateobj = new candidateModel();

  CandidateListS = signal<any[]>([]);

  subscription$:Subscription[]=[];

  candidateForm: FormGroup = new FormGroup(
    {
      candidateId: new FormControl(0),
      fullName: new FormControl('',Validators.required),
      email: new FormControl('',[Validators.email,Validators.required]),
      mobileNumber: new FormControl('',[Validators.required,Validators.maxLength(10)]),
      password: new FormControl('',[Validators.required]),
      role: new FormControl('',[Validators.required]),
      isActive: new FormControl('',Validators.required)
    }
  );
  // getRoles(data:any){
  //    if(data.target.value=='Candidate' || 'Admin') {

  //    }
  // }

  userser=inject(User);
   OriginalCandidateListS=signal<candidateModel[]>([]);

  constructor(private http: Httpser) {
    this.getAllCandidates();
   // debugger;
  // alert("L");
    this.userser.Searchchange$.subscribe((searchtx:string)=>{
      if(searchtx!=''){
      const filteredData=searchInArray(this.CandidateListS(),searchtx);
      this.CandidateListS.set(filteredData);
      }
      else{
        this.CandidateListS.set(this.OriginalCandidateListS());
      }
     
    })
  }
  getAllCandidates() {
   let s1=  this.http.GetAllCandidate().subscribe({
      next: (res) => {
        //debugger;
        console.log(res.data);
        this.CandidateListS.set(res.data);
        this.OriginalCandidateListS.set(res.data) ; //to keep original data for filtering
      },
      error: (err) => {
 debugger;
      }
    })
    this.subscription$.push(s1);
  }
  

  OnInsert() {
    debugger;
    //this.candidateForm.
    this.candidateobj = this.candidateForm.value;
    let s2= this.http.PostCandidate(this.candidateobj).subscribe({

      next: (res) => {
        debugger;
        alert(res.message);
        this.getAllCandidates();
        this.clearFormGroup();
        //this.candidateForm.setValue('')
      }, error: (err) => {
        debugger;
        alert(err.message);
      }
    })
    this.subscription$.push(s2);
    //alert(this.candidateForm.value);
  }
  OnUpdate() {
    //debugger;
    const obj = this.candidateForm.value;
    let s3= this.http.UpdateCandidate(obj.candidateId, obj).subscribe({
      next: (res) => {
        alert(res.message);
        this.getAllCandidates();
        this.clearFormGroup();
        this.IsEditNew=true;
      },
      error: (err) => {
        debugger;
        alert(err.error.message);
      }
    })
    this.subscription$.push(s3);
  }
  EditCandidate(item: candidateModel) {
    this.IsEditNew = false;
    this.candidateForm = new FormGroup({
      candidateId: new FormControl(item.candidateId),
      fullName: new FormControl(item.fullName),
      email: new FormControl(item.email),
      mobileNumber: new FormControl(item.mobileNumber),
      password: new FormControl(item.password),
      role: new FormControl(item.role),
      isActive: new FormControl(item.isActive)
    })
  }
  DeleteCandidate(item: candidateModel) {
    const data = confirm("Are you sure to delete this record?");
    debugger;
    if (data) {
     let s4 = this.http.DeleteCandidateId(item.candidateId).subscribe({
        next: (res) => {
          alert(res.message);
          this.getAllCandidates();
          this.clearFormGroup();
          this.IsEditNew=true;
        }
        ,
        error: (err) => {
          alert(err.error.message);
        }
      })
      this.subscription$.push(s4);
    }

  }
  clearFormGroup() {
    this.candidateForm.get('fullName')?.reset();
    this.candidateForm.get('email')?.reset();
    this.candidateForm.get('mobileNumber')?.reset();
    this.candidateForm.get('password')?.reset();
    this.candidateForm.get('role')?.reset();

  }
  Reset(){
    this.clearFormGroup();
  }
  ngOnDestroy(): void {
   // this.subscription$.forEach(s=>s.unsubscribe());
  }
}
