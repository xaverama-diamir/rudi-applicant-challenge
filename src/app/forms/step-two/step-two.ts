import {Component, inject, OnInit, signal} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {FormInput} from '../../utils/form-input/form-input';
import {MatError, MatFormField, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatButton} from '@angular/material/button';
import {WizardService} from '../../services/wizard.service';
import {NavigationStart, Router} from '@angular/router';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {filter} from 'rxjs';

@Component({
  selector: 'app-step-two',
  templateUrl: './step-two.html',
  styleUrl: './step-two.scss',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    FormInput,
    MatFormField,
    MatLabel,
    MatSelect,
    MatOption,
    MatError,
    MatCardActions,
    MatButton
  ]
})
export class StepTwo implements OnInit {
  private formBuilder = inject(FormBuilder);
  private wizardService = inject(WizardService);
  private router = inject(Router);

  showErrors = signal(false);
  showOtherCountry = signal(false);

  formGroup: FormGroup = this.formBuilder.group({
    street: [null, Validators.required],
    city: [null, Validators.required],
    zipCode: [null, Validators.required],
    country: [null, Validators.required],
    customCountry: [null],
  });

  constructor() {
    this.formGroup.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: formValue => {
          // always set draft
          this.wizardService.addressDraft.set(formValue);

          if (this.formGroup.invalid) {
            if (this.wizardService.addressDataValid())
              this.wizardService.addressData.set(null);
            return;
          }
          this.wizardService.addressData.set(formValue);
        }
      });

    this.router.events.pipe(
      filter(e => e instanceof NavigationStart),
      takeUntilDestroyed()
    ).subscribe(() => {
      if (this.formGroup.invalid) {
        this.formGroup.markAllAsTouched();
        this.showErrors.set(true);
      }
    });

    this.formGroup.get('country')!.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: countryValue => {
          const customControl = this.formGroup.get('customCountry')!;
          this.showOtherCountry.set(countryValue === 'Other');

          if (countryValue === 'Other') {
            customControl.setValidators(Validators.required);
          } else {
            customControl.clearValidators();
            customControl.setValue(null, {emitEvent: false});
          }
          customControl.updateValueAndValidity();
        }
      });
  }

  ngOnInit(): void {
    // restore draft data
    const saved = this.wizardService.addressDraft();
    if (saved) {
      this.formGroup.patchValue(saved);
      this.showOtherCountry.set(saved.country === 'Other');
    }
  }

  next(): void {
    this.formGroup.markAllAsTouched();
    this.showErrors.set(true);

    if (this.formGroup.invalid) return;

    this.router.navigate(['/summary']);
  }

  back(): void {
    this.router.navigate(['/step-1']);
  }
}
