import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { WizardService } from './wizard.service';

export const stepTwoGuard: CanActivateFn = () => {
  const wizardService = inject(WizardService);
  const router = inject(Router);

  return wizardService.isStepOneComplete() ? true : router.createUrlTree(['/step-1']);
};

export const summaryGuard: CanActivateFn = () => {
  const wizardService = inject(WizardService);
  const router = inject(Router);

  if (!wizardService.isStepOneComplete()) {
    return router.createUrlTree(['/step-1']);
  }

  return wizardService.isStepTwoComplete() ? true : router.createUrlTree(['/step-2']);
};