import { Routes } from '@angular/router';
import { login, Login } from './pages/login/login';
import { Batchmaster } from './pages/batchmaster/batchmaster';
import { Dashboard } from './pages/dashboard/dashboard';
import { Layout } from './pages/layout/layout';
import { authGuard } from './auth-guard';
import { Candidate } from './pages/candidate/candidate';
import { Enrollment } from './pages/enrollment/enrollment';
import { Todo } from './pages/todo/todo';
import { Batchsession } from './pages/batchsession/batchsession';
import { CandidateRecordings } from './pages/candidate-recordings/candidate-recordings';

export const routes: Routes = [
    {
        path: '',
        component: Login
    },
    {
        path: 'login',
        component: Login
    },

    {
        path: '',
        component: Layout,
        children: [
            
            {
                path: 'dashboard',
                component: Dashboard,
                canActivate: [authGuard]
            },
            {
                path: 'batch',
                component: Batchmaster,
                canActivate: [authGuard]
            },
            {
                path: 'candidate',
                component: Candidate
            },
            {
                path: 'enrollment',
                component: Enrollment
            },
            {
                path: 'batchsession',
                component: Batchsession
            },
            {
                path:'candidateRecodings',
                component:CandidateRecordings
            }
            // {
            //     path: 'todo', component: Todo
            // }

        ]
    }];
