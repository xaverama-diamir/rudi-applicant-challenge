import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WizardService, PersonalInfo, AddressInfo } from '../../wizard.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.html',
  styleUrl: './summary.scss',
  imports: [CommonModule],
  standalone: true,
})
export class Summary {
  personalInfo: PersonalInfo | null = null;
  addressInfo: AddressInfo | null = null;

  constructor(private wizardService: WizardService, private router: Router) {}


  ngOnInit(): void {
    this.personalInfo = this.wizardService.getPersonalInfo();
    this.addressInfo = this.wizardService.getAddressInfo();
  }

  editStep(step: number): void {
    if (step === 1) {
      this.router.navigate(['/step-1']);
    } else if (step === 2) {
      this.router.navigate(['/step-2']);
    }
  }

  startOver(): void {
    this.wizardService.reset();
    this.router.navigate(['/step-1']);
  }
}
