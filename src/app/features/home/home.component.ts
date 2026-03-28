import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <!-- Hero Section -->
    <div class="relative overflow-hidden bg-slate-900 border-b border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
        <h1
          class="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight relative z-10"
        >
          Angular 21
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400"
            >Showcase</span
          >
        </h1>
        <p class="text-xl text-slate-400 mb-10 max-w-3xl mx-auto leading-relaxed relative z-10">
          A definitive collection of production-ready integrations, complex UI components, and
          modern architecture patterns built beautifully with Angular Signals and Tailwind CSS.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
          <a
            routerLink="/file-demo"
            class="px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/30"
          >
            View Latest Demo
          </a>
          <a
            routerLink="/users"
            class="px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-2xl transition-all border border-slate-700"
          >
            Browse Directory
          </a>
        </div>

        <!-- Decoration -->
        <div
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"
        ></div>
      </div>
    </div>

    <!-- Features Grid -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div class="text-center mb-16">
        <h2 class="text-3xl font-bold text-slate-900 mb-4 tracking-tight">
          Explore the Architecture
        </h2>
        <p class="text-slate-500 max-w-2xl mx-auto">
          Dive into our comprehensive suite of modular examples designed to accelerate your next
          enterprise build.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <!-- Integration Card: Keycloak -->
        <a
          routerLink="/auth-demo"
          class="group block p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div
            class="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white text-orange-600 transition-colors"
          >
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h3
            class="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors"
          >
            Keycloak Auth
          </h3>
          <p class="text-slate-500 leading-relaxed text-sm">
            Industrial-grade authenticating flow with automatic token refreshes, silent SSO, and
            localStorage persistence natively handled using Signals.
          </p>
        </a>

        <!-- Integration Card: File Processing -->
        <a
          routerLink="/file-demo"
          class="group block p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div
            class="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-pink-500 group-hover:text-white text-pink-600 transition-colors"
          >
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
              />
            </svg>
          </div>
          <h3
            class="text-xl font-bold text-slate-900 mb-3 group-hover:text-pink-600 transition-colors"
          >
            File Processing
          </h3>
          <p class="text-slate-500 leading-relaxed text-sm">
            Drag and drop file parsing for JSON, CSV, text, and Images. Includes a serverless
            CORS-bypassed binary uploader to Filebin APIs.
          </p>
        </a>

        <!-- Integration Card: Map -->
        <a
          routerLink="/map-demo"
          class="group block p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div
            class="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white text-teal-600 transition-colors"
          >
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3
            class="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors"
          >
            Interactive Maps
          </h3>
          <p class="text-slate-500 leading-relaxed text-sm">
            Dynamic Leaflet-based mapping tool featuring custom markers, smooth fly-to animations,
            and dark mode tile layers.
          </p>
        </a>

        <!-- Integration Card: Charts -->
        <a
          routerLink="/apex-demo"
          class="group block p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div
            class="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white text-purple-600 transition-colors"
          >
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
              />
            </svg>
          </div>
          <h3
            class="text-xl font-bold text-slate-900 mb-3 group-hover:text-purple-600 transition-colors"
          >
            Analytics Dashboard
          </h3>
          <p class="text-slate-500 leading-relaxed text-sm">
            Real-time reactive charts powered by ApexCharts. Watch data seamlessly flow through
            line, bar, and radial metrics without reflows.
          </p>
        </a>

        <!-- Integration Card: Stripe Payment -->
        <a
          routerLink="/payment-demo"
          class="group block p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div
            class="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white text-blue-600 transition-colors"
          >
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              />
            </svg>
          </div>
          <h3
            class="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors"
          >
            Stripe Payments
          </h3>
          <p class="text-slate-500 leading-relaxed text-sm">
            A PCI-compliant embedded checkout UI utilizing Stripe Elements. Test error handling,
            card validation, and successful purchase flows.
          </p>
        </a>

        <!-- Integration Card: Signals Core -->
        <a
          routerLink="/signals-demo"
          class="group block p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div
            class="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white text-indigo-600 transition-colors"
          >
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <h3
            class="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors"
          >
            Core Signals Engine
          </h3>
          <p class="text-slate-500 leading-relaxed text-sm">
            Experience the raw power of Angular's new reactive primitive. Features complex computed
            chains and a zoneless-compatible counter.
          </p>
        </a>

        <!-- Integration Card: i18n -->
        <a
          routerLink="/i18n-demo"
          class="group block p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          <div
            class="w-14 h-14 bg-violet-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-violet-600 group-hover:text-white text-violet-600 transition-colors"
          >
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
              />
            </svg>
          </div>
          <h3
            class="text-xl font-bold text-slate-900 mb-3 group-hover:text-violet-600 transition-colors"
          >
            i18n / Localization
          </h3>
          <p class="text-slate-500 leading-relaxed text-sm">
            Live language switching with @angular/localize. Demos locale-aware date, number,
            currency, and percent pipes alongside runtime translation maps for EN / 中文 / FR.
          </p>
        </a>
      </div>
    </div>
  `,
  styles: ``,
})
export class HomeComponent {}
