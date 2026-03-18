import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class WizardService {
  private personalInfo: PersonalInfo | null = null;

  constructor(private fb: FormBuilder) {}

  getPersonalInfoForm(): FormGroup {
    return this.fb.group({
      firstName: [this.personalInfo?.firstName || '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*$/)]],
      lastName: [this.personalInfo?.lastName || '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*-?[a-zA-Z\s]*$/)]],
      email: [this.personalInfo?.email || '', [Validators.required, Validators.email]]
    });
  }


  savePersonalInfo(formValue: PersonalInfo): void {
    this.personalInfo = { ...formValue };
  }

  getPersonalInfo(): PersonalInfo | null {
    return this.personalInfo;
  }

}