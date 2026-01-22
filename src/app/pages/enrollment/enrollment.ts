import { Component, Inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Httpser } from '../../services/httpser';
import { IBatchResult } from '../../Constamts/IBatchResult';
import { batchModel } from '../../Constamts/batchModel';
import { candidateModel } from '../../Constamts/candidateModel';
import { FormControl, FormGroup, ReactiveFormsModule, FormsModule, Validators } from '@angular/forms';
import { enrollmentModel } from '../../Constamts/enrollmentModel';
import { Subscription } from 'rxjs';
import { CommonModule, NgIf } from  '@angular/common'

@Component({
  selector: 'app-enrollment',
  imports: [ReactiveFormsModule, FormsModule, NgIf,CommonModule],
  templateUrl: './enrollment.html',
  styleUrl: './enrollment.css',
})
export class Enrollment implements OnInit, OnDestroy {
  IsEditNew: boolean = true;
  canId: any;
  batId: any;

  subscription$: Subscription[]=[];
  //batchListS=signal<any[]>([]);
  batchlist = signal<batchModel[]>([]);
  candidateList = signal<candidateModel[]>([]);
  enrollmentList = signal<enrollmentModel[]>([]);
  enrollmentdata = signal<enrollmentModel[]>([]);

  enrollmentobj = new enrollmentModel();

 dateTimeValue!: string;


  enrollmentForm: FormGroup = new FormGroup({
    enrollmentId: new FormControl(0),
    batchId: new FormControl('',Validators.required),
    candidateId: new FormControl('',Validators.required),
    enrollmentDate: new FormControl('',Validators.required),
    isActive: new FormControl('true')
  })
  //http=Inject(Httpser);

  constructor(private http: Httpser) {

  }

  ngOnInit(): void {


const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');

  this.dateTimeValue = `${year}-${month}-${day}T${hours}:${minutes}`;

    debugger;
    this.GetBatchRecords();
   // this.enrollmentForm.patchValue({batchId:1});
    this.GetCandidateRecords();
    this.GetEnrollemnts();
  }

  GetBatchRecords() {
    const sub1 =this.http.GetAllBatch().subscribe({
      next: (res: IBatchResult) => {
         //debugger;
        this.batchlist.set(res.data);

    this.enrollmentForm.patchValue({
      batchId: res.data[0].batchId
    });
    //      // console.log(res.data);
      }
    });
    this.subscription$.push(sub1);
  
//  this.enrollmentForm.patchValue({
//     enrollmentDate: this.dateTimeValue
//   });  

  }
  GetCandidateRecords() {
  const sub2=  this.http.GetAllCandidate().subscribe({
      next: (res: IBatchResult) => {
        this.candidateList.set(res.data);
        debugger;
        this.enrollmentForm.patchValue({
          candidateId:res.data[0].candidateId
        });
        // this.enrollmentForm.patchValue({
        //   enrollmentDate:new Date(yyyy-MM-ddThh:mm)
        // })
      }
    })
    this.subscription$.push(sub2);
  }
  OnInsert() {
    // this.enrollmentobj.batchId =this.enrollmentForm.value.batchId;
    debugger;
    this.enrollmentobj = this.enrollmentForm.value;

   const sub3= this.http.PostEnrolllment(this.enrollmentobj).subscribe({
      next: (res) => {
        alert(res.message);
        this.GetEnrollemnts();
      },
      error:(err)=>{
        debugger;
        alert(err.message);
      }
    })
    this.subscription$.push(sub3);
   // console.log(this.enrollmentForm.value);
    this.clearFormGroup();
  }

  GetEnrollemnts() {
   const sub4= this.http.GetAllEnrollments().subscribe({
      next: (res: IBatchResult) => {
   //      console.log(res.data);
        this.enrollmentList.set(res.data);
      }
    })
    this.subscription$.push(sub4);
  }

  clearFormGroup() {
    this.enrollmentForm.get('batchId')?.reset();
    this.enrollmentForm.get('candidateId')?.reset();
    this.enrollmentForm.get('enrollmentDate')?.reset();
    this.enrollmentForm.get('isActive')?.reset();
  }
  OnUpdate() {
    this.IsEditNew = true;
    console.log(this.enrollmentForm.value.enrollmentId);
    this.enrollmentobj = this.enrollmentForm.value;
    const sub5 = this.http.UpdatEnrollment(this.enrollmentForm.value.enrollmentId, this.enrollmentobj).subscribe({
      next: (res) => {
        alert(res.message);
        this.GetEnrollemnts();
        this.clearFormGroup();
      },
      error: (err) => {
        debugger;
        alert("In Enroll update")
      }
    })
    this.subscription$.push(sub5);
  }
  //to populate form values on click of edit 
  EditEnrollment(item: enrollmentModel) {
    this.IsEditNew = false;
    //debugger;
    //call get_enrollment_by_id here 
    const sub6 = this.http.GetEnrollmentById(item.enrollmentId).subscribe({
      next: (res:IBatchResult) => {
        //  debugger;
       // this.canId = res.data.candidateId;
        //this.batId = res.data.batchId;
       // console.log(this.canId + "-" + this.batId);

        // this.enrollmentForm = new FormGroup({
        //   enrollmentId: new FormControl(res.data.enrollmentId),
        //   batchId: new FormControl(res.data.batchId),
        //   candidateId: new FormControl(res.data.candidateId),
        //   enrollmentDate: new FormControl(res.data.enrollmentDate),
        //   isActive: new FormControl(res.data.isActive)
        // })
        this.enrollmentForm.setValue(res.data)
      },
      error: (err) => {
        debugger;
        alert(err.error);
      }
    })
    this.subscription$.push(sub6);
  }
  DeleteEnrollment(id: number) {
    const res = confirm("Are you sure to delete this?");
    if (res) {
      const sub7= this.http.DeleteEnrollmentId(id).subscribe({
        next: (result: IBatchResult) => {
          alert(result.message);
          this.GetEnrollemnts();
        }, error: (err) => {
          //  debugger;
          alert(err.error.message);
        }
      })
      this.subscription$.push(sub7);
    }
  }
  ngOnDestroy(): void {
    this.subscription$.forEach(s=>s.unsubscribe());
    //alert('subscriptions removed');
    //this.subscription$.unsubscribe();
  }

}
