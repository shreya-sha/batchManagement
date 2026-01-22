import { Component, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {

  todoobj=new todocls();
  formslist:todocls[]=[];
  
  ngOnInit(): void {
    const localdata = localStorage.getItem('todo');
    if(localdata!=null){
      const parsedata= JSON.parse(localdata);
      this.formslist =parsedata; 
    }
  }
  addtask(){
    debugger;
    this.AssignID();
    this.formslist.unshift(this.todoobj);
    localStorage.setItem('todo',JSON.stringify(this.formslist))
   //console.log(this.todoobj);
   console.log(this.formslist)
  }
  AssignID(){
    this.todoobj.todoid = this.formslist.length + 1 +new Date().getDay() + new Date().getMilliseconds();
  }
}
class todocls{
  todotext:string;
  todoid:number;
  taskdate:Date;

  constructor(){
    this.taskdate=new Date();
    this.todoid=0;
    this.todotext=""
  }
}
