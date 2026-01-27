import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { batchModel } from '../../Constamts/batchModel';
import { Httpser } from '../../services/httpser';
import { IBatchResult } from '../../Constamts/IBatchResult';
import { CommonModule, DatePipe, NgIf } from '@angular/common';
import { TestRequest } from '@angular/common/http/testing';
import { ButtonModule } from 'primeng/button';
import { Subscription } from 'rxjs';
// import { DatePicker} from 'primeng/datepicker';

@Component({
  selector: 'app-batchmaster',
  imports: [FormsModule, DatePipe, NgIf, CommonModule, ButtonModule],
  templateUrl: './batchmaster.html',
  styleUrl: './batchmaster.css',
})
export class Batchmaster implements OnInit ,OnDestroy{

  ngOnInit(): void {
    this.getAllBatchData();
    //   this.batchservice.GetAllBatch().subscribe((res:any)=>{
    //  //   debugger;
    //   // this.batchlist= res.data;
    //   this.batchListS.set(res.data);  
    //   console.log(res);
    //   })
  }
  IsEditNew: boolean = true; //initially new
  batchobj: batchModel = new batchModel();
  batchlist: any[] = [];
  batchListS = signal<any[]>([]);

  subscription:Subscription[]=[];

  constructor(private batchservice: Httpser) {

  }
  EditBatch(data: batchModel) {
    this.IsEditNew = false;
    //debugger;
    // const localdata=JSON.stringify(data);
    // const databatch=JSON.parse(localdata);
    // this.batchobj=databatch;
    //this.batchobj.startDate =new Date(data.startDate);
    this.batchobj = data;
    //console.log(data);
    debugger;
  }

  DeleteBatch(batchid: number) {
   let s1= this.batchservice.DeleteBatchId(batchid).subscribe((data) => {
      alert(data.message);
      // debugger;
      console.log(data);
      this.getAllBatchData();
    })
    this.subscription.push(s1);
  }
  getAllBatchData() {
    //  debugger;
   let s2= this.batchservice.GetAllBatch().subscribe({
      next: (res: IBatchResult) => {
         debugger;
        this.batchListS.set(res.data);
      },
      error: (err) => {
        alert(err.error.message)
      }
    })
    this.subscription.push(s2);

  }
  disable(event: Event) {
  event.preventDefault();
}
  Reset(form:NgForm){
    form.resetForm();
    this.InitializeControls();
    
    debugger;
  }
  OnUpdate() {
    debugger;
  let s3=  this.batchservice.UpdateBatch(this.batchobj.batchId, this.batchobj).subscribe((data) => {
      alert("Updated");
    })
    this.subscription.push(s3);
    this.InitializeControls();
    //this.batchobj=new batchModel();
    this.IsEditNew = true;
    this.getAllBatchData();

  }
  Onsave(data: any) {
  if(data.valid){
console.log(data.value)
    //alert(data);
    this.OnInsert();
    this.InitializeControls();
    data.resetForm();
  }
    
  }
  InitializeControls() {
    this.batchobj = new batchModel();
  }
  OnInsert() {
    if(this.batchobj.batchName.length>0){

        debugger;
    console.log(this.batchobj);
   let s4= this.batchservice.PostBatch(this.batchobj).subscribe({
      next: (value) => {
        alert(value.message);
        if (value.result == true) {
          this.batchservice.GetAllBatch().subscribe((res: any) => {
            this.batchListS.set(res.data);
          })
        }

      },
      error: (err) => {
        alert('Insert '+ err.error.message);
        //console.log(err);
      }
    }
    
    )

    this.subscription.push(s4);
  }

  }
ngOnDestroy(): void {
  this.subscription.forEach(s=>s.unsubscribe());
}
}
