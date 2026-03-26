import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

@Component({
  selector: 'app-forms-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="max-w-6xl mx-auto p-6 space-y-12">
      <!-- Header -->
      <section class="text-center space-y-2">
        <h1 class="text-4xl font-black text-slate-900 tracking-tight">
          Forms <span class="text-emerald-600">Integration</span> Demo
        </h1>
        <p class="text-slate-500 text-lg">Comparing Reactive and Template-driven approaches</p>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Reactive Forms Column -->
        <div class="space-y-6">
          <div class="flex items-center gap-3 mb-4">
            <div
              class="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 shadow-sm"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                ></path>
              </svg>
            </div>
            <div>
              <h2 class="text-2xl font-black text-slate-800">Reactive Forms</h2>
              <p class="text-sm text-slate-500 font-medium">
                Robust, scalable, and testable approach
              </p>
            </div>
          </div>

          <div
            class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-8"
          >
            <form [formGroup]="reactiveForm" (ngSubmit)="onReactiveSubmit()" class="space-y-6">
              <!-- Username Field -->
              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700 ml-1">Username</label>
                <input
                  type="text"
                  formControlName="username"
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 outline-none transition-all"
                  placeholder="antigravity_dev"
                />
                @if (isReactiveInvalid('username')) {
                  <div
                    class="text-xs font-bold text-red-500 ml-1 animate-in fade-in slide-in-from-top-1"
                  >
                    {{ getReactiveErrorMessage('username') }}
                  </div>
                }
              </div>

              <!-- Email Field -->
              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700 ml-1">Email</label>
                <input
                  type="email"
                  formControlName="email"
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 outline-none transition-all"
                  placeholder="hello@example.com"
                />
                @if (isReactiveInvalid('email')) {
                  <div class="text-xs font-bold text-red-500 ml-1">
                    {{ getReactiveErrorMessage('email') }}
                  </div>
                }
              </div>

              <!-- Password Field -->
              <div class="space-y-2" formGroupName="passwordGroup">
                <label class="text-sm font-bold text-slate-700 ml-1">Password</label>
                <input
                  type="password"
                  formControlName="password"
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 outline-none transition-all"
                />
                @if (isReactiveInvalid('passwordGroup.password')) {
                  <div class="text-xs font-bold text-red-500 ml-1 mt-1">
                    {{ getReactiveErrorMessage('passwordGroup.password') }}
                  </div>
                }
                <div class="mt-4 space-y-2">
                  <label class="text-sm font-bold text-slate-700 ml-1">Confirm Password</label>
                  <input
                    type="password"
                    formControlName="confirmPassword"
                    class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-emerald-100 focus:border-emerald-500 outline-none transition-all"
                  />
                  @if (isReactiveInvalid('passwordGroup.confirmPassword')) {
                    <div class="text-xs font-bold text-red-500 ml-1 mt-1">
                      Confirm password is required.
                    </div>
                  }
                </div>
                @if (
                  reactiveForm.get('passwordGroup')?.errors?.['mismatch'] &&
                  (reactiveForm.get('passwordGroup.confirmPassword')?.touched ||
                    reactiveForm.get('passwordGroup.confirmPassword')?.dirty)
                ) {
                  <div class="text-xs font-bold text-red-500 ml-1 mt-1">
                    Passwords do not match.
                  </div>
                }
              </div>

              <button
                type="submit"
                [disabled]="reactiveForm.invalid"
                class="w-full py-4 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-700 disabled:bg-slate-200 transition-all shadow-lg shadow-emerald-100 uppercase tracking-widest text-xs"
              >
                Create Account (Reactive)
              </button>
            </form>

            <div class="pt-6 border-t border-slate-100">
              <h4 class="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                Reactive Data Preview
              </h4>
              <pre
                class="p-4 bg-slate-900 text-emerald-400 rounded-2xl text-[10px] overflow-x-auto"
                >{{ reactiveForm.value | json }}</pre
              >
            </div>
          </div>
        </div>

        <!-- Template-driven Forms Column -->
        <div class="space-y-6">
          <div class="flex items-center gap-3 mb-4">
            <div
              class="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                ></path>
              </svg>
            </div>
            <div>
              <h2 class="text-2xl font-black text-slate-800">Template-driven</h2>
              <p class="text-sm text-slate-500 font-medium">
                Simple, declarative, and local approach
              </p>
            </div>
          </div>

          <div
            class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-8"
          >
            <form
              #templateForm="ngForm"
              (ngSubmit)="onTemplateSubmit(templateForm)"
              class="space-y-6"
            >
              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700 ml-1">Guest Name</label>
                <input
                  type="text"
                  name="guestName"
                  ngModel
                  required
                  #guestName="ngModel"
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all"
                  placeholder="Your name"
                />
                @if (guestName.invalid && guestName.touched) {
                  <div class="text-xs font-bold text-red-500 ml-1">Guest name is required.</div>
                }
              </div>

              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700 ml-1">Comment</label>
                <textarea
                  name="comment"
                  [(ngModel)]="templateData.comment"
                  required
                  rows="5"
                  #comment="ngModel"
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-none"
                  placeholder="Say something nice..."
                ></textarea>
                @if (comment.invalid && comment.touched) {
                  <div class="text-xs font-bold text-red-500 ml-1">Comment is required.</div>
                }
              </div>

              <div class="p-4 bg-blue-50 rounded-2xl border border-blue-100 border-dashed">
                <label class="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="newsletter"
                    ngModel
                    class="w-5 h-5 rounded-lg text-blue-600 focus:ring-blue-500 border-slate-300"
                  />
                  <span class="text-sm font-bold text-blue-800">Subscribe to newsletter</span>
                </label>
              </div>

              <button
                type="submit"
                [disabled]="templateForm.invalid"
                class="w-full py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 disabled:bg-slate-200 transition-all shadow-lg shadow-blue-100 uppercase tracking-widest text-xs"
              >
                Send Feedback (Template)
              </button>
            </form>

            <div class="pt-6 border-t border-slate-100">
              <h4 class="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">
                Template Data Preview
              </h4>
              <pre class="p-4 bg-slate-900 text-blue-400 rounded-2xl text-[10px] overflow-x-auto">{{
                templateForm.value | json
              }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100vh;
        background-color: #f8fafc;
      }
    `,
  ],
})
export class FormsDemoComponent {
  // Reactive Form Logic
  reactiveForm: FormGroup;
  reactiveSubmittedData: any = null;

  constructor(private fb: FormBuilder) {
    this.reactiveForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      passwordGroup: this.fb.group(
        {
          password: ['', [Validators.required, Validators.minLength(6)]],
          confirmPassword: ['', [Validators.required]],
        },
        { validators: this.passwordMatchValidator },
      ),
    });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    if (!password || !confirmPassword) return null;
    return password.value === confirmPassword.value ? null : { mismatch: true };
  }

  isReactiveInvalid(fieldName: string): boolean {
    const control = this.reactiveForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getReactiveErrorMessage(fieldName: string): string {
    const control = this.reactiveForm.get(fieldName);
    if (!control || !control.errors) return '';

    if (control.errors['required']) return `${fieldName.split('.').pop()} is required`;
    if (control.errors['email']) return 'Invalid email format';
    if (control.errors['minlength'])
      return `${fieldName.split('.').pop()} must be at least ${control.errors['minlength'].requiredLength} characters`;

    return 'Invalid field';
  }

  onReactiveSubmit() {
    if (this.reactiveForm.valid) {
      console.log('Reactive Form Submitted:', this.reactiveForm.value);
      alert('Reactive Form Submitted Successfully!');
    }
  }

  // Template-driven Form Logic
  templateData = {
    guestName: '',
    comment: '',
    newsletter: false,
  };

  onTemplateSubmit(form: any) {
    if (form.valid) {
      console.log('Template Form Submitted:', form.value);
      alert('Template Form Submitted Successfully!');
    }
  }
}
