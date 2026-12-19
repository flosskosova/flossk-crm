import { Component, computed, ElementRef, inject, signal } from '@angular/core';
import { formatDate } from '@angular/common';
import { NgForm } from '@angular/forms';
import { COUNTRIES, DEFAULT_COUNTRY } from './countries';

// The age below which a parent or guardian signs instead of the applicant.
const GUARDIAN_AGE = 14;

const MESSAGES: Record<string, Record<string, string>> = {
  fullName: {
    required: 'Name is required.',
    pattern: "Name can only contain letters, spaces and . , ' -",
  },
  address: { required: 'Address is required.' },
  city: { required: 'City is required.', pattern: 'City can only contain letters and spaces.' },
  phone: { required: 'Phone is required.', pattern: 'Phone can only contain numbers and spaces.' },
  email: { required: 'Email is required.', pattern: 'Enter a valid email address.' },
  schoolOrCompany: { required: 'School or company is required.' },
  dateOfBirth: { required: 'Date of birth is required.' },
  statement: { required: 'Statement is required.' },
  applicantSignature: { required: 'Please provide your signature.' },
  guardianSignature: {
    required: `A parent or guardian must sign for applicants under ${GUARDIAN_AGE}.`,
  },
};

// Whole years between a yyyy-MM-dd birth date and today, read as local calendar dates.
export function ageOn(birthDate: string, today: Date): number {
  const [year, month, day] = birthDate.split('-').map(Number);
  const beforeBirthday =
    today.getMonth() + 1 < month || (today.getMonth() + 1 === month && today.getDate() < day);
  return today.getFullYear() - year - (beforeBirthday ? 1 : 0);
}

@Component({
  selector: 'app-membership-application',
  standalone: false,
  templateUrl: './membership-application.html',
})
export class MembershipApplication {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly countries = COUNTRIES;
  protected readonly today = formatDate(new Date(), 'yyyy-MM-dd', 'en-US');
  protected readonly guardianAge = GUARDIAN_AGE;

  protected readonly fullName = signal('');
  protected readonly address = signal('');
  protected readonly city = signal('');
  protected readonly country = signal(DEFAULT_COUNTRY);
  protected readonly phone = signal('');
  protected readonly email = signal('');
  protected readonly schoolOrCompany = signal('');
  protected readonly dateOfBirth = signal('');
  protected readonly statement = signal('');
  protected readonly applicantSignature = signal('');
  protected readonly guardianSignature = signal('');

  protected readonly error = signal('');
  protected readonly sent = signal(false);

  protected readonly needsGuardian = computed(() => {
    const birthDate = this.dateOfBirth();
    return !!birthDate && ageOn(birthDate, new Date()) < GUARDIAN_AGE;
  });

  protected errorFor(form: NgForm, name: string): string | null {
    const control = form.form.get(name);
    if (!control?.invalid || !(control.touched || form.submitted)) {
      return null;
    }
    const messages = MESSAGES[name] ?? {};
    const key = Object.keys(control.errors ?? {}).find((error) => error in messages);
    return key ? messages[key] : null;
  }

  // Who signs depends on age, so a new birth date starts both signatures over.
  protected clearSignatures() {
    this.applicantSignature.set('');
    this.guardianSignature.set('');
  }

  protected submit(form: NgForm) {
    if (form.invalid) {
      this.error.set('Some fields need your attention.');
      this.host.nativeElement
        .querySelector<HTMLElement>('input.ng-invalid, select.ng-invalid, textarea.ng-invalid')
        ?.focus();
      return;
    }
    this.error.set('');
    this.sent.set(true);
  }
}
