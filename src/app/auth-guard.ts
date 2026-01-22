import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
 // debugger;
  const router = inject(Router);
  const localdata = localStorage.getItem('logeduser');
  // ;
  // if (localdata != null) {
   return true;
 //  }
  // else {
  //   //debugger;
    // router.navigate(['/login']);
  //  return false;
  // }
};
