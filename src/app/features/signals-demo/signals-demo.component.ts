import { Component, computed, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signals-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-4xl mx-auto p-6 space-y-8">
      <!-- Header -->
      <section class="text-center space-y-2">
        <h1 class="text-4xl font-black text-slate-900 tracking-tight">
          Signal <span class="text-blue-600">API</span> Demo
        </h1>
        <p class="text-slate-500 text-lg">Demonstrating modern state management in Angular</p>
      </section>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Basic Signal: Counter -->
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-6">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"></path></svg>
            </div>
            <h2 class="text-xl font-bold text-slate-800">Basic Signal</h2>
          </div>
          
          <div class="flex flex-col items-center gap-4 py-4">
            <span class="text-6xl font-black text-blue-600 tabular-nums">{{ counter() }}</span>
            <div class="flex gap-2">
              <button (click)="decrement()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors">-</button>
              <button (click)="reset()" class="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors">Reset</button>
              <button (click)="increment()" class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-sm shadow-blue-200">+</button>
            </div>
          </div>
          
          <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 italic text-sm text-slate-500">
            Counter is a <code>signal(0)</code>.
          </div>
        </div>

        <!-- Computed Signal: Parity & Statistics -->
        <div class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-6">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
            </div>
            <h2 class="text-xl font-bold text-slate-800">Computed Signal</h2>
          </div>

          <ul class="space-y-3 py-2">
            <li class="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span class="text-slate-600 font-medium">Value Parity</span>
              <span [class]="isEven() ? 'text-green-600 bg-green-50' : 'text-orange-600 bg-orange-50'" 
                    class="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                {{ isEven() ? 'Even' : 'Odd' }}
              </span>
            </li>
            <li class="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span class="text-slate-600 font-medium">Multiplied (x10)</span>
              <span class="font-black text-slate-900">{{ multiplied() }}</span>
            </li>
          </ul>

          <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 italic text-sm text-slate-500">
            Computed signals automatically update when the counter signal changes.
          </div>
        </div>
      </div>

      <!-- Advanced Demo: List Filtering -->
      <section class="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Dynamic Search</h2>
          </div>
          <div class="relative max-w-xs w-full">
            <input 
              type="text" 
              [ngModel]="searchValue()" 
              (ngModelChange)="searchValue.set($event)"
              placeholder="Search frameworks..." 
              class="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
            />
            <svg class="w-5 h-5 absolute left-3 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          @for (item of filteredItems(); track item) {
            <div class="p-4 rounded-2xl border border-slate-100 bg-slate-50 text-center font-bold text-slate-700 animate-in fade-in zoom-in duration-300">
              {{ item }}
            </div>
          }
          @if (filteredItems().length === 0) {
            <div class="col-span-full py-12 text-center space-y-2">
              <div class="text-4xl">🔍</div>
              <p class="text-slate-500 font-medium">No results found for "{{ searchValue() }}"</p>
            </div>
          }
        </div>
      </section>

      <!-- Effect Logging -->
      <section class="bg-slate-900 p-6 rounded-3xl text-white space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h2 class="text-lg font-bold">Side Effect (Effect)</h2>
        </div>
        <p class="text-slate-400 font-mono text-sm">{{ lastLogMessage() }}</p>
      </section>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #f8fafc;
    }
  `]
})
export class SignalsDemoComponent {
  // Basic Signal
  counter = signal(0);
  
  // Computed Signals
  isEven = computed(() => this.counter() % 2 === 0);
  multiplied = computed(() => this.counter() * 10);
  
  // Search State demo
  searchValue = signal('');
  items = signal(['Angular', 'React', 'Vue', 'Svelte', 'Solid', 'Qwik', 'Next.js', 'Nuxt.js']);
  
  filteredItems = computed(() => {
    const term = this.searchValue().toLowerCase();
    return this.items().filter(i => i.toLowerCase().includes(term));
  });

  // Logging side effect message
  lastLogMessage = signal('Welcome! Start interacting with signals.');

  constructor() {
    // Effect demo: Log count changes
    effect(() => {
      const count = this.counter();
      this.lastLogMessage.set(`[Effect] Counter changed to: ${count} at ${new Date().toLocaleTimeString()}`);
      console.log('Counter updated:', count);
    });
  }

  increment() {
    this.counter.update(v => v + 1);
  }

  decrement() {
    this.counter.update(v => v - 1);
  }

  reset() {
    this.counter.set(0);
  }
}
