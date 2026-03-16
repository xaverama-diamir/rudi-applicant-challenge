import {Component, input} from '@angular/core';
import {AbstractControl, FormGroup, FormsModule, ReactiveFormsModule} from "@angular/forms";
import {MatError, MatFormField, MatInput, MatLabel} from "@angular/material/input";

@Component({
  selector: 'app-form-input',
  imports: [
    FormsModule,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule
  ],
  templateUrl: './form-input.html',
  styleUrl: './form-input.scss',
})
export class FormInput {
  label = input.required<string>();
  controlName = input.required<string>();
  formGroup = input.required<FormGroup>();
  isRequired = input(false);
  showErrors = input(false);
  type = input('text');

  get control(): AbstractControl | null {
    return this.formGroup().get(this.controlName())
  }
}
