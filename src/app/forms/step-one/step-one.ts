import {Component, inject, OnInit, signal} from '@angular/core';
import {MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatButton} from '@angular/material/button';
import {FormInput} from '../../utils/form-input/form-input';
import {WizardService} from '../../services/wizard.service';
import {NavigationStart, Router} from '@angular/router';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {filter} from 'rxjs';

@Component({
  selector: 'app-step-one',
  templateUrl: './step-one.html',
  styleUrl: './step-one.scss',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    ReactiveFormsModule,
    MatCardActions,
    MatButton,
    FormInput
  ]
})
export class StepOne implements OnInit {
  private formBuilder = inject(FormBuilder);
  private wizardService = inject(WizardService);
  private router = inject(Router);

  formGroup: FormGroup = this.formBuilder.group({
    firstName: [null, Validators.required],
    lastName: [null, Validators.required],
    email: [null, [Validators.required, Validators.email]],
  });

  showErrors = signal(false);

  ngOnInit(): void {
    const saved = this.wizardService.personalData();
    if (saved)
      this.formGroup.patchValue(saved);
  }

  constructor() {
    // this way, the navigation is always prohibited again on invalid input, even if the form was valid before
    // for example after navigating back and changing inputs to invalid values
    // also, data is always instantly set in wizard service as soon as the form is valid
    // so that navigation via stepper is possible and data is persisted as well
    this.formGroup.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(
        {
          next: formValue => {
            if (this.formGroup.invalid) {
              if (this.wizardService.personalDataValid())
                this.wizardService.personalData.set(null);

              return;
            }

            // formGroup is valid
            this.wizardService.personalData.set(formValue);
          }
        }
      );

    // show errors also when trying to navigate through stepper
    this.router.events.pipe(
      filter(e => e instanceof NavigationStart),
      takeUntilDestroyed()
    ).subscribe(() => {
      if (this.formGroup.invalid) {
        this.formGroup.markAllAsTouched();
        this.showErrors.set(true);
      }
    });
  }

  next() {
    this.formGroup.markAllAsTouched();
    this.showErrors.set(true);

    if (this.formGroup.invalid) return;

    this.router.navigate(['/step-2']);
  }
}
