import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
}

export interface AddressInfo {
  street: string;
  city: string;
  zipCode: string;
  country: string;
  otherCountry?: string;
}

@Injectable({
  providedIn: 'root'
})
export class WizardService {
  private personalInfo: PersonalInfo | null = null;
  private addressInfo: AddressInfo | null = null;

  constructor(private fb: FormBuilder) {}

  getPersonalInfoForm(): FormGroup {
    return this.fb.group({
      firstName: [this.personalInfo?.firstName || '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*$/)]],
      lastName: [this.personalInfo?.lastName || '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*-?[a-zA-Z\s]*$/)]],
      email: [this.personalInfo?.email || '', [Validators.required, Validators.email]]
    });
  }

  getAddressInfoForm(): FormGroup {
    return this.fb.group({
      street: [this.addressInfo?.street || '', [Validators.required, Validators.pattern(/^[\p{L}0-9\s.,'\/-]*$/u)]],
      city: [this.addressInfo?.city || '', [Validators.required, Validators.pattern(/^[\p{L}0-9\s.,'\/-]*$/u)]],
      zipCode: [this.addressInfo?.zipCode || '', [Validators.required, Validators.pattern(/^\d+$/)]],
      country: [this.addressInfo?.country || '', [Validators.required, Validators.pattern(/^[a-zA-Z\s]*$/)]], 
      otherCountry: [this.addressInfo?.otherCountry || '', [ Validators.pattern(/^[a-zA-Z\s]*$/)]]
    });
  }

  savePersonalInfo(formValue: PersonalInfo): void {
    this.personalInfo = { ...formValue };
  }

  saveAddressInfo(formValue: AddressInfo): void {
    this.addressInfo = { ...formValue };
  }

  getPersonalInfo(): PersonalInfo | null {
    return this.personalInfo;
  }

  getAddressInfo(): AddressInfo | null {
    return this.addressInfo;
  }

  isStepOneComplete(): boolean {
    return this.personalInfo !== null;
  }

  isStepTwoComplete(): boolean {
    return this.addressInfo !== null;
  }

  reset(): void {
    this.personalInfo = null;
    this.addressInfo = null;
  }
}