import { HttpClient } from '@angular/common/http';
import { Component, inject, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { app_constants } from '../../Constamts/url.constant';
import { CommonModule, NgIf } from '@angular/common'
import { Subscription } from 'rxjs';
// import {app_constants}from'..Constamts/url.constant';
//import{app_constants} from '../Constamts/url.constant';

// import {} from ''

@Component({
  selector: 'app-login',
  imports: [FormsModule, NgIf, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnDestroy {
  loginobj: login = new login();

  subscription$!: Subscription;
  constructor(private https: HttpClient, private router: Router) {
  }
  Onlogin() {
    // debugger;

    this.subscription$ = this.https.post(app_constants.LoginLink, this.loginobj).subscribe({
      next: (res: any) => {
        console.log("success");
        // debugger;
        this.router.navigateByUrl('dashboard')
       // this.router.navigate([])
        localStorage.setItem('logeduser', JSON.stringify(res.data))
        localStorage.setItem('token', res.token);
      },
      error: (err) => {
        debugger;
        alert(err.error.message)
      }
    })
  }
  ngOnDestroy(): void {

    this.subscription$.unsubscribe();
  }
}

export class login {
  email: string;
  password: string;

  constructor() {
    this.email = "";
    this.password = "";
  }

}
