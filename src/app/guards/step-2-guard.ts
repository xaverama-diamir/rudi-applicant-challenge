import {CanActivateFn, Router} from '@angular/router';
import {inject, PLATFORM_ID} from '@angular/core';
import {WizardService} from '../services/wizard.service';
import {isPlatformBrowser} from '@angular/common';

export const step2Guard: CanActivateFn = (route, state) => {
  if (!isPlatformBrowser(inject(PLATFORM_ID))) return true;

  const wizardService = inject(WizardService);
  const router = inject(Router);
  return wizardService.personalDataValid() ? true : router.createUrlTree(['/step-1']);
};
