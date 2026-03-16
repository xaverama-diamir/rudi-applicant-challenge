import { Routes } from '@angular/router';
import {step2Guard} from './guards/step-2-guard';
import {summaryGuard} from './guards/summary-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'step-1', pathMatch: 'full' },
  { path: 'step-1', loadComponent: () => import('./forms/step-one/step-one').then(m => m.StepOne) },
  {
    path: 'step-2',
    loadComponent: () => import('./forms/step-two/step-two').then(m => m.StepTwo) ,
    canActivate: [step2Guard]
  },
  {
    path: 'summary',
    loadComponent: () => import('./forms/summary/summary').then(m => m.Summary),
    canActivate: [summaryGuard]
  },
];
