import { Component, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-storage-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <!-- Header -->
      <div class="relative overflow-hidden rounded-[3rem] bg-slate-900 p-12 text-white shadow-2xl">
        <div class="relative z-10">
          <h1 class="text-5xl font-black tracking-tight flex items-center gap-4">
            <span class="p-3 bg-blue-500 rounded-2xl shadow-lg shadow-blue-500/50">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
            </span>
            Storage <span class="text-blue-400 italic font-serif">Explorer</span>
          </h1>
          <p class="mt-4 text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">
            Interact with browser storage mechanisms. Compare how data persists across reloads, sessions, and tabs.
          </p>
        </div>
        <!-- Decorative background -->
        <div class="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <!-- Local Storage -->
        <div class="group bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
            </div>
            <div>
              <h2 class="text-xl font-bold text-slate-900">Local Storage</h2>
              <span class="text-[10px] font-black uppercase tracking-widest text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">Persistent</span>
            </div>
          </div>
          
          <div class="space-y-4">
            <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 min-h-[100px] flex flex-col justify-center">
              <span class="text-[10px] uppercase font-black text-slate-400 mb-1">Current Value</span>
              <p class="text-slate-900 font-mono break-all">{{ localVal() || '(Empty)' }}</p>
            </div>
            
            <div class="space-y-2">
              <input type="text" [(ngModel)]="localInput" placeholder="Enter value..." 
                class="w-full px-5 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium">
              <div class="flex gap-2">
                <button (click)="setLocal()" class="flex-1 px-4 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 active:scale-95 transition-all outline-none">Set</button>
                <button (click)="clearLocal()" class="px-4 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 active:scale-95 transition-all outline-none">Delete</button>
              </div>
            </div>
          </div>
          <p class="mt-6 text-xs text-slate-500 leading-relaxed font-medium capitalize">Data remains even after closing the browser or restarting the computer.</p>
        </div>

        <!-- Session Storage -->
        <div class="group bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <div>
              <h2 class="text-xl font-bold text-slate-900">Session Storage</h2>
              <span class="text-[10px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">Tab-Specific</span>
            </div>
          </div>
          
          <div class="space-y-4">
            <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 min-h-[100px] flex flex-col justify-center">
              <span class="text-[10px] uppercase font-black text-slate-400 mb-1">Current Value</span>
              <p class="text-slate-900 font-mono break-all">{{ sessionVal() || '(Empty)' }}</p>
            </div>
            
            <div class="space-y-2">
              <input type="text" [(ngModel)]="sessionInput" placeholder="Enter value..." 
                class="w-full px-5 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium">
              <div class="flex gap-2">
                <button (click)="setSession()" class="flex-1 px-4 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 active:scale-95 transition-all outline-none">Set</button>
                <button (click)="clearSession()" class="px-4 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 active:scale-95 transition-all outline-none">Delete</button>
              </div>
            </div>
          </div>
          <p class="mt-6 text-xs text-slate-500 leading-relaxed font-medium capitalize">Data is lost when the browser tab is closed. It isn't shared between tabs.</p>
        </div>

        <!-- Cookies -->
        <div class="group bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
          <div class="flex items-center gap-4 mb-6">
            <div class="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0c0 1.105-.895 2-2 2a1 1 0 100 2c1.105 0 2 .895 2 2a1 1 0 102 0c0-1.105.895-2 2-2a1 1 0 100-2c-1.105 0-2-.895-2-2zM5 8a1 1 0 100-2 1 1 0 000 2zm10 0a1 1 0 100-2 1 1 0 000 2zm-5 5a1 1 0 100-2 1 1 0 000 2zm5 5a1 1 0 100-2 1 1 0 000 2zm-10 0a1 1 0 100-2 1 1 0 000 2z"></path></svg>
            </div>
            <div>
              <h2 class="text-xl font-bold text-slate-900">Cookies</h2>
              <span class="text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">Server-Aware</span>
            </div>
          </div>
          
          <div class="space-y-4">
            <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 min-h-[100px] flex flex-col justify-center">
              <span class="text-[10px] uppercase font-black text-slate-400 mb-1">Current Cookie</span>
              <p class="text-slate-900 font-mono break-all">{{ cookieVal() || '(None)' }}</p>
            </div>
            
            <div class="space-y-2">
              <input type="text" [(ngModel)]="cookieInput" placeholder="Enter value..." 
                class="w-full px-5 py-3 rounded-xl bg-white border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium">
              <div class="flex gap-2">
                <button (click)="setCookie()" class="flex-1 px-4 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 active:scale-95 transition-all outline-none">Set</button>
                <button (click)="clearCookie()" class="px-4 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 active:scale-95 transition-all outline-none">Delete</button>
              </div>
            </div>
          </div>
          <p class="mt-6 text-xs text-slate-500 leading-relaxed font-medium capitalize">Small data fragments that can travel between the server and client. Have expiration.</p>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      padding-top: 2rem;
      padding-bottom: 4rem;
    }
  `]
})
export class StorageDemoComponent {
  private readonly platformId = inject(PLATFORM_ID);
  
  // Storage Keys
  private readonly LOCAL_KEY = 'lc_demo_local';
  private readonly SESSION_KEY = 'lc_demo_session';
  private readonly COOKIE_KEY = 'lc_demo_cookie';

  // Signals for UI
  localVal = signal<string | null>(null);
  sessionVal = signal<string | null>(null);
  cookieVal = signal<string | null>(null);

  // Inputs
  localInput = '';
  sessionInput = '';
  cookieInput = '';

  constructor() {
    this.refreshAll();
  }

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  refreshAll() {
    if (!this.isBrowser()) return;

    this.localVal.set(localStorage.getItem(this.LOCAL_KEY));
    this.sessionVal.set(sessionStorage.getItem(this.SESSION_KEY));
    this.cookieVal.set(this.getCookie(this.COOKIE_KEY));
  }

  // Local Storage
  setLocal() {
    if (!this.isBrowser() || !this.localInput) return;
    localStorage.setItem(this.LOCAL_KEY, this.localInput);
    this.localVal.set(this.localInput);
    this.localInput = '';
  }

  clearLocal() {
    if (!this.isBrowser()) return;
    localStorage.removeItem(this.LOCAL_KEY);
    this.localVal.set(null);
  }

  // Session Storage
  setSession() {
    if (!this.isBrowser() || !this.sessionInput) return;
    sessionStorage.setItem(this.SESSION_KEY, this.sessionInput);
    this.sessionVal.set(this.sessionInput);
    this.sessionInput = '';
  }

  clearSession() {
    if (!this.isBrowser()) return;
    sessionStorage.removeItem(this.SESSION_KEY);
    this.sessionVal.set(null);
  }

  // Cookies
  setCookie() {
    if (!this.isBrowser() || !this.cookieInput) return;
    // Set cookie for 7 days
    const date = new Date();
    date.setTime(date.getTime() + (7 * 24 * 60 * 60 * 1000));
    document.cookie = `${this.COOKIE_KEY}=${this.cookieInput}; expires=${date.toUTCString()}; path=/`;
    this.cookieVal.set(this.cookieInput);
    this.cookieInput = '';
  }

  clearCookie() {
    if (!this.isBrowser()) return;
    document.cookie = `${this.COOKIE_KEY}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    this.cookieVal.set(null);
  }

  private getCookie(name: string): string | null {
    if (!this.isBrowser()) return null;
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }
}
