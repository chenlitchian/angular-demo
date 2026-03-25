import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-xl mx-auto px-4 py-12">
      <div class="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-sm">
        <h2 class="text-3xl font-bold text-slate-900 tracking-tight mb-2">Contact Us</h2>
        <p class="text-lg text-slate-600 mb-10">Have a question? We'd love to hear from you. Send us a message and we'll get back to you shortly.</p>

        @if (submittedSuccessfully) {
          <div class="p-6 mb-8 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-2xl flex flex-col items-center text-center">
            <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 class="text-xl font-bold mb-2">Message Sent!</h3>
            <p class="text-emerald-600/80 mb-6">Thank you! Your message has been received successfully. Our team will contact you soon.</p>
            <button class="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-sm" (click)="resetForm()">
              Send Another Message
            </button>
          </div>
        } @else {
          <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-6">
            
            <div class="space-y-2">
              <label for="name" class="block text-sm font-bold text-slate-700 ml-1">Name <span class="text-red-500">*</span></label>
              <input 
                type="text" 
                id="name" 
                formControlName="name" 
                [class.border-red-300]="isFieldInvalid('name')"
                [class.bg-red-50]="isFieldInvalid('name')"
                class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
                placeholder="John Doe"
              >
              @if (isFieldInvalid('name')) {
                <div class="text-xs font-bold text-red-500 flex items-center ml-1">
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                  @if (contactForm.get('name')?.errors?.['required']) {
                    Name is required.
                  }
                  @if (contactForm.get('name')?.errors?.['minlength']) {
                    Name must be at least 2 characters.
                  }
                </div>
              }
            </div>

            <div class="space-y-2">
              <label for="email" class="block text-sm font-bold text-slate-700 ml-1">Email <span class="text-red-500">*</span></label>
              <input 
                type="email" 
                id="email" 
                formControlName="email" 
                [class.border-red-300]="isFieldInvalid('email')"
                [class.bg-red-50]="isFieldInvalid('email')"
                class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
                placeholder="john@example.com"
              >
              @if (isFieldInvalid('email')) {
                <div class="text-xs font-bold text-red-500 flex items-center ml-1">
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                  @if (contactForm.get('email')?.errors?.['required']) {
                    Email is required.
                  }
                  @if (contactForm.get('email')?.errors?.['email']) {
                    Please enter a valid email address.
                  }
                </div>
              }
            </div>

            <div class="space-y-2">
              <label for="message" class="block text-sm font-bold text-slate-700 ml-1">Message <span class="text-red-500">*</span></label>
              <textarea 
                id="message" 
                rows="4" 
                formControlName="message" 
                [class.border-red-300]="isFieldInvalid('message')"
                [class.bg-red-50]="isFieldInvalid('message')"
                class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400 resize-none"
                placeholder="How can we help you today?"
              ></textarea>
              @if (isFieldInvalid('message')) {
                <div class="text-xs font-bold text-red-500 flex items-center ml-1">
                  <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                  @if (contactForm.get('message')?.errors?.['required']) {
                    Message is required.
                  }
                </div>
              }
            </div>

            <button 
              type="submit" 
              [disabled]="contactForm.invalid"
              class="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-sm active:scale-[0.98] mt-4"
            >
              Submit Message
            </button>
          </form>
        }
      </div>
    </div>
  `,
  styles: ``
})
export class ContactFormComponent {
  contactForm: FormGroup;
  submittedSuccessfully = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required]]
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return field ? field.invalid && (field.dirty || field.touched) : false;
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      console.log('Form Submitted Data:', this.contactForm.value);
      this.submittedSuccessfully = true;
    } else {
      this.contactForm.markAllAsTouched();
    }
  }

  resetForm(): void {
    this.submittedSuccessfully = false;
    this.contactForm.reset();
  }
}
