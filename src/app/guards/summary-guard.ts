import {CanActivateFn, Router} from '@angular/router';
import {WizardService} from '../services/wizard.service';
import {inject, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';

export const summaryGuard: CanActivateFn = (route, state) => {
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return true;

  const wizardService = inject(WizardService);
  const router = inject(Router);
  return (wizardService.addressDataValid() && wizardService.personalDataValid())
    ? true
    : router.createUrlTree([wizardService.personalDataValid() ? '/step-2' : '/step-1']);
};
