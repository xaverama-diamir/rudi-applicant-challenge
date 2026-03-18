import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { WizardService } from '../../wizard.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-step-two',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './step-two.html',
  styleUrl: './step-two.scss',
})
export class StepTwo implements OnInit {
  addressInfoForm!: FormGroup;
  countries = [
    'United States',
    'Canada',
    'United Kingdom',
    'Germany',
    'France',
    'Australia',
    'Other'
  ];

  constructor(
    private wizardService: WizardService,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.addressInfoForm = this.wizardService.getAddressInfoForm();

    // Watch for country changes to handle "Other" selection
    this.country?.valueChanges.subscribe(value => {
      if (value === 'Other') {
        this.otherCountry?.setValidators([Validators.required, Validators.pattern(/^[a-zA-Z\s]*$/)]);
      } else {
        this.otherCountry?.clearValidators();
        this.otherCountry?.setValue('');
      }
      this.otherCountry?.updateValueAndValidity();
    });
  }

  onSubmit(): void {
    if (this.addressInfoForm.valid) {
      this.wizardService.saveAddressInfo(this.addressInfoForm.value);
      this.router.navigate(['/summary']);
    } else {
      this.addressInfoForm.markAllAsTouched();
    }
  }

  onBack(): void {
    this.wizardService.saveAddressInfo(this.addressInfoForm.value);
    this.router.navigate(['/step-1']);
  }

  get street() {
    return this.addressInfoForm.get('street');
  }

  get city() {
    return this.addressInfoForm.get('city');
  }

  get zipCode() {
    return this.addressInfoForm.get('zipCode');
  }

  get country() {
    return this.addressInfoForm.get('country');
  }

  get otherCountry() {
    return this.addressInfoForm.get('otherCountry');
  }

  isOtherCountrySelected(): boolean {
    return this.country?.value === 'Other';
  }
}
