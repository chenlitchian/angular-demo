import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-alert-demo',
  standalone: true,
  imports: [CommonModule, SweetAlert2Module],
  template: `
    <div class="max-w-4xl mx-auto p-6 space-y-12">
      <!-- Header -->
      <section class="text-center space-y-2">
        <h1 class="text-4xl font-black text-slate-900 tracking-tight">
          Alert <span class="text-rose-600">Mastery</span> demo
        </h1>
        <p class="text-slate-500 text-lg">Modern dialogs with SweetAlert2 Integration</p>
      </section>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Basic Alerts -->
        <div class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
          <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
            <span
              class="w-8 h-8 bg-rose-100 text-rose-600 rounded-lg flex items-center justify-center text-sm"
              >1</span
            >
            Basic Types
          </h2>
          <div class="grid grid-cols-2 gap-3">
            <button
              (click)="showSuccess()"
              class="px-4 py-3 bg-emerald-50 text-emerald-700 font-bold rounded-2xl border border-emerald-100 hover:bg-emerald-100 transition-all"
            >
              Success
            </button>
            <button
              (click)="showError()"
              class="px-4 py-3 bg-rose-50 text-rose-700 font-bold rounded-2xl border border-rose-100 hover:bg-rose-100 transition-all"
            >
              Error
            </button>
            <button
              (click)="showInfo()"
              class="px-4 py-3 bg-sky-50 text-sky-700 font-bold rounded-2xl border border-sky-100 hover:bg-sky-100 transition-all"
            >
              Info
            </button>
            <button
              (click)="showWarning()"
              class="px-4 py-3 bg-amber-50 text-amber-700 font-bold rounded-2xl border border-amber-100 hover:bg-amber-100 transition-all"
            >
              Warning
            </button>
          </div>
        </div>

        <!-- Declarative Alerts (Directives) -->
        <div class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-6">
          <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
            <span
              class="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm"
              >2</span
            >
            Declarative (Directive)
          </h2>
          <div class="space-y-3">
            <button
              [swal]="{
                title: 'Directive Alert',
                text: 'This was triggered purely via the [swal] directive!',
                icon: 'success',
              }"
              class="w-full px-6 py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            >
              Open via Directive
            </button>

            <button
              [swal]="deleteSwal"
              class="w-full px-6 py-4 bg-white border-2 border-slate-200 text-slate-700 font-black rounded-2xl hover:border-rose-500 hover:text-rose-500 transition-all"
            >
              Custom Confirmation
            </button>

            <swal
              #deleteSwal
              title="Delete account?"
              text="This action cannot be undone. Are you absolutely sure?"
              icon="warning"
              [showCancelButton]="true"
              [focusCancel]="true"
              confirmButtonText="Yes, delete it!"
              confirmButtonColor="#e11d48"
              (confirm)="onDeleteConfirm()"
              (cancel)="onDeleteCancel()"
            >
            </swal>
          </div>
        </div>

        <!-- Advanced Interactions -->
        <div
          class="md:col-span-2 bg-slate-900 p-8 rounded-[3rem] text-white space-y-8 relative overflow-hidden"
        >
          <div
            class="absolute top-0 right-0 w-64 h-64 bg-rose-600/10 blur-[100px] rounded-full pointer-events-none"
          ></div>

          <div class="flex items-center gap-4">
            <div
              class="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-rose-400"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                ></path>
              </svg>
            </div>
            <div>
              <h2 class="text-2xl font-black italic uppercase tracking-tighter">
                Advanced Workflow
              </h2>
              <p class="text-slate-400 text-sm font-medium">Chain reactions and dynamic inputs</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              (click)="showChain()"
              class="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all text-center space-y-3 group"
            >
              <div class="text-3xl group-hover:scale-110 transition-transform">⛓️</div>
              <div class="font-black text-xs uppercase tracking-widest">Alert Chain</div>
            </button>
            <button
              (click)="showInput()"
              class="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all text-center space-y-3 group"
            >
              <div class="text-3xl group-hover:scale-110 transition-transform">⌨️</div>
              <div class="font-black text-xs uppercase tracking-widest">Input Dialog</div>
            </button>
            <button
              (click)="showLoading()"
              class="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all text-center space-y-3 group"
            >
              <div class="text-3xl group-hover:scale-110 transition-transform">⏳</div>
              <div class="font-black text-xs uppercase tracking-widest">Auto-close Timer</div>
            </button>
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
export class AlertDemoComponent {
  showSuccess() {
    Swal.fire({
      title: 'Success!',
      text: 'Operation completed successfully.',
      icon: 'success',
      confirmButtonColor: '#10b981',
      heightAuto: false,
    });
  }

  showError() {
    Swal.fire({
      title: 'Error',
      text: 'Something went wrong on our end.',
      icon: 'error',
      confirmButtonColor: '#e11d48',
      heightAuto: false,
    });
  }

  showInfo() {
    Swal.fire({
      title: 'Information',
      text: 'This is a helpful information message.',
      icon: 'info',
      confirmButtonColor: '#0ea5e9',
      heightAuto: false,
    });
  }

  showWarning() {
    Swal.fire({
      title: 'Warning',
      text: 'Please review your changes before proceeding.',
      icon: 'warning',
      confirmButtonColor: '#f59e0b',
      heightAuto: false,
    });
  }

  onDeleteConfirm() {
    Swal.fire({
      title: 'Deleted!',
      text: 'Your account has been successfully removed.',
      icon: 'success',
      confirmButtonColor: '#10b981',
      heightAuto: false,
    });
  }

  onDeleteCancel() {
    console.log('Delete cancelled');
  }

  async showChain() {
    const { value: accept } = await Swal.fire({
      title: 'Step 1 of 2',
      text: 'Do you agree to the terms?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      heightAuto: false,
    });

    if (accept) {
      Swal.fire({
        title: 'Step 2 of 2',
        text: 'Agreement received! We are now setting up your profile.',
        icon: 'success',
        confirmButtonColor: '#10b981',
        heightAuto: false,
      });
    }
  }

  async showInput() {
    const { value: name } = await Swal.fire({
      title: 'Identity Check',
      input: 'text',
      inputLabel: 'What is your username?',
      inputPlaceholder: 'Enter your name...',
      inputAttributes: {
        autocapitalize: 'off',
        autocorrect: 'off',
      },
      showCancelButton: true,
      confirmButtonColor: '#6366f1',
      heightAuto: false,
    });

    if (name) {
      Swal.fire({
        title: `Welcome, ${name}!`,
        icon: 'success',
        confirmButtonColor: '#10b981',
        heightAuto: false,
      });
    }
  }

  showLoading() {
    let timerInterval: any;
    Swal.fire({
      title: 'Auto-close Alert',
      html: 'I will close in <b></b> milliseconds.',
      timer: 2000,
      timerProgressBar: true,
      heightAuto: false,
      didOpen: () => {
        Swal.showLoading();
        const b = Swal.getHtmlContainer()?.querySelector('b');
        if (b) {
          timerInterval = setInterval(() => {
            b.textContent = Swal.getTimerLeft()?.toString() || '';
          }, 100);
        }
      },
      willClose: () => {
        clearInterval(timerInterval);
      },
    });
  }
}
