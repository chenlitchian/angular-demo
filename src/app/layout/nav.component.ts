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
          <li>
            <a
              routerLink="/contact"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Contact
            </a>
          </li>
          <li>
            <a
              routerLink="/signals-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Signals
            </a>
          </li>
          <li>
            <a
              routerLink="/forms-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Forms
            </a>
          </li>
          <li>
            <a
              routerLink="/api-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              HTTP
            </a>
          </li>
          <li>
            <a
              routerLink="/alert-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Alert
            </a>
          </li>
          <li>
            <a
              routerLink="/map-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Map
            </a>
          </li>
          <li>
            <a
              routerLink="/storage-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Storage
            </a>
          </li>
          <li>
            <a
              routerLink="/sse-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              SSE
            </a>
          </li>
          <li>
            <a
              routerLink="/apex-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Charts
            </a>
          </li>
          <li>
            <a
              routerLink="/payment-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Payment
            </a>
          </li>
          <li>
            <a
              routerLink="/auth-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              Auth
            </a>
          </li>
          <li>
            <a
              routerLink="/file-demo"
              routerLinkActive="bg-blue-50 text-blue-700"
              class="px-4 py-2 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center"
            >
              File Upload
            </a>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styles: ``,
})
export class NavComponent {}
