import { Component, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { WizardService } from '../../wizard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-step-one',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './step-one.html',
  styleUrl: './step-one.scss',
})
export class StepOne implements OnInit {
  personalInfoForm!: FormGroup;

  constructor(
    private wizardService: WizardService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.personalInfoForm = this.wizardService.getPersonalInfoForm();
  }

  onSubmit(): void {
    if (this.personalInfoForm.valid) {
      this.wizardService.savePersonalInfo(this.personalInfoForm.value);
      this.router.navigate(['/step-2']);
    } else {
      this.personalInfoForm.markAllAsTouched();
    }
  }

  get firstName() {
    return this.personalInfoForm.get('firstName');
  }

  get lastName() {
    return this.personalInfoForm.get('lastName');
  }

  get email() {
    return this.personalInfoForm.get('email');
  }
}
