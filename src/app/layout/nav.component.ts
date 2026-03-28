import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div class="flex items-center gap-2 group cursor-pointer" routerLink="/home">
          <div
            class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform"
          >
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.5"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              ></path>
            </svg>
          </div>
          <span class="text-xl font-black text-slate-900 tracking-tight"
            >Angular<span class="text-blue-600">Samples</span></span
          >
        </div>

        <ul class="flex items-center gap-1 md:gap-2">
          <li>
            <a
              routerLink="/home"
              routerLinkActive="bg-blue-50 text-blue-700"
              [routerLinkActiveOptions]="{ exact: true }"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Home
            </a>
          </li>
          <li>
            <a
              routerLink="/users"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Directory
            </a>
          </li>

          <!-- Core Features Dropdown -->
          <li class="relative group">
            <button class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-1 cursor-default">
              Core Demos
              <svg class="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div class="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[200px]">
              <div class="bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 p-2 flex flex-col gap-1">
                <a routerLink="/signals-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-blue-400"></span> Signals
                </a>
                <a routerLink="/forms-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-indigo-400"></span> Forms
                </a>
                <a routerLink="/api-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> HTTP API
                </a>
                <a routerLink="/alert-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-red-400"></span> Alert Toast
                </a>
                <a routerLink="/storage-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span> Storage
                </a>
                <a routerLink="/sse-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> SSE Real-time
                </a>
                <a routerLink="/i18n-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-violet-400"></span> i18n / Localize
                </a>
              </div>
            </div>
          </li>

          <!-- Integrations Dropdown -->
          <li class="relative group">
            <button class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-1 cursor-default">
              Integrations
              <svg class="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
            </button>
            <div class="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[220px]">
              <div class="bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 p-2 flex flex-col gap-1">
                <a routerLink="/map-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-teal-400"></span> Maps & Geo
                </a>
                <a routerLink="/apex-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-purple-400"></span> Analytics Charts
                </a>
                <a routerLink="/payment-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Stripe Payment
                </a>
                <a routerLink="/auth-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Keycloak Auth
                </a>
                <a routerLink="/file-demo" routerLinkActive="bg-blue-50 text-blue-700 text-blue-600" class="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all block flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-pink-500"></span> File Processing
                </a>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: ``,
})
export class NavComponent {}
