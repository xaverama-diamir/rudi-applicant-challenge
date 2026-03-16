import {computed, effect, inject, Injectable, PLATFORM_ID, signal, WritableSignal} from '@angular/core';
import {PersonalDataModel} from '../models/personal-data.model';
import {AddressDataModel} from '../models/address-data.model';
import {isPlatformBrowser} from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class WizardService {
  private platformId = inject(PLATFORM_ID);

  // the data which is parsed from the session storage, gets validated
  // so that it is not possible to enter invalid values into the session storage and just reload when on summary site
  personalData: WritableSignal<PersonalDataModel | null>;
  addressData: WritableSignal<AddressDataModel | null>;
  // if form is not valid but has values, they should get saved even if navigated back to step 1
  // in this case, addressData is set to null if it was valid and filled before
  // however addressDraft is still saved
  addressDraft: WritableSignal<Partial<AddressDataModel> | null>;

  personalDataValid = computed(() => this.personalData() !== null);
  addressDataValid = computed(() => this.addressData() !== null);

  constructor() {
    this.personalData = signal(
      this.load<PersonalDataModel>('personalData', (val) =>
        !!val.firstName?.trim() &&
        !!val.lastName?.trim() &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.email)
      )
    );
    this.addressData = signal(
      this.load<AddressDataModel>('addressData', (val) =>
        !!val.street?.trim() &&
        !!val.city?.trim() &&
        !!val.zipCode?.trim() &&
        !!val.country?.trim() &&
        (val.country !== 'Other' || !!val.customCountry?.trim())
      )
    );
    this.addressDraft = signal(this.load<AddressDataModel>('addressDraft', () => true));

    effect(() => this.save('personalData', this.personalData()));
    effect(() => this.save('addressData', this.addressData()));
    effect(() => this.save('addressDraft', this.addressDraft()));
  }

  reset(): void {
    this.personalData.set(null);
    this.addressData.set(null);
    this.addressDraft.set(null);
  }

  private save(key: string, value: unknown): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (value === null) {
      sessionStorage.removeItem(key);
    } else {
      sessionStorage.setItem(key, JSON.stringify(value));
    }
  }

  private load<T>(key: string, validator: (val: T) => boolean): T | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    const item = sessionStorage.getItem(key);
    if (!item) return null;

    try {
      const parsed = JSON.parse(item) as T;
      return validator(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
}
