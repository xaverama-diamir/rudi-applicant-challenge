import {Component, inject} from '@angular/core';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
  MatCardTitleGroup
} from '@angular/material/card';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatDivider, MatList, MatListItem, MatListItemLine} from '@angular/material/list';
import {Router} from '@angular/router';
import {WizardService} from '../../services/wizard.service';
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-summary',
  templateUrl: './summary.html',
  styleUrl: './summary.scss',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardTitleGroup,
    MatButton,
    MatListItem,
    MatList,
    MatDivider,
    MatCardActions,
    MatIconButton,
    MatIcon,
    MatListItemLine
  ]
})
export class Summary {
  private wizardService = inject(WizardService);
  private router = inject(Router);

  personalData = this.wizardService.personalData;
  addressData = this.wizardService.addressData;

  editStep1(): void {
    this.router.navigate(['/step-1']);
  }

  editStep2(): void {
    this.router.navigate(['/step-2']);
  }

  startOver(): void {
    this.wizardService.reset();
    this.router.navigate(['/step-1']);
  }

  back(): void {
    this.router.navigate(['/step-2']);
  }
}
