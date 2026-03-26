import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeminiService, SymbolDetails } from '../../core/services/gemini.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-api-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-6xl mx-auto p-6 space-y-8">
      <!-- Header -->
      <section class="text-center space-y-2">
        <h1 class="text-4xl font-black text-slate-900 tracking-tight">
          Crypto <span class="text-amber-500">Explorer</span>
        </h1>
        <p class="text-slate-500 text-lg">Real-time data from Gemini Public API</p>
      </section>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <!-- Symbols List -->
        <div class="md:col-span-1 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-slate-800">Available Symbols</h2>
            <span class="px-2 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-500">{{ symbols().length }} Total</span>
          </div>
          
          <div class="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm flex flex-col h-[600px]">
            <div class="p-4 border-b border-slate-100 bg-slate-50/50">
              <input 
                type="text" 
                (input)="filterText.set($any($event.target).value)"
                placeholder="Search symbols..."
                class="w-full px-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all text-sm"
              />
            </div>
            
            <div class="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
              @if (loading()) {
                @for (i of [1,2,3,4,5,6,7,8]; track i) {
                  <div class="h-10 bg-slate-50 animate-pulse rounded-xl"></div>
                }
              } @else if (error()) {
                <div class="p-4 text-center text-red-500 text-sm font-medium">
                  {{ error() }}
                </div>
              } @else {
                @for (symbol of filteredSymbols(); track symbol) {
                  <button 
                    (click)="selectSymbol(symbol)"
                    [class.bg-amber-50]="selectedSymbol() === symbol"
                    [class.border-amber-200]="selectedSymbol() === symbol"
                    [class.text-amber-700]="selectedSymbol() === symbol"
                    class="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 border border-transparent transition-all font-bold text-slate-700 uppercase text-sm flex items-center justify-between group"
                  >
                    {{ symbol }}
                    <svg class="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                  </button>
                }
              }
            </div>
          </div>
        </div>

        <!-- Symbol Details -->
        <div class="md:col-span-2 space-y-4">
          <h2 class="text-xl font-bold text-slate-800">Symbol Details</h2>
          
          <div class="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm p-8 h-full flex flex-col items-center justify-center min-h-[400px]">
             @if (detailsLoading()) {
               <div class="flex flex-col items-center gap-4">
                 <div class="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
                 <p class="text-slate-400 font-medium animate-pulse">Fetching details for {{ selectedSymbol() }}...</p>
               </div>
             } @else if (details()) {
               <div class="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <div class="flex items-center justify-between border-b border-slate-100 pb-6">
                    <div>
                      <h3 class="text-5xl font-black text-slate-900 uppercase tracking-tighter">{{ details()?.symbol }}</h3>
                      <p class="text-slate-500 font-bold mt-1">{{ details()?.base_currency }} / {{ details()?.quote_currency }}</p>
                    </div>
                    <div class="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-2xl font-black uppercase text-xs tracking-widest border border-emerald-100">
                      {{ details()?.status }}
                    </div>
                 </div>

                 <div class="grid grid-cols-2 lg:grid-cols-3 gap-6">
                    <div class="p-4 bg-slate-50 rounded-2xl space-y-1">
                      <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tick Size</span>
                      <p class="text-slate-800 font-black tabular-nums">{{ details()?.tick_size }}</p>
                    </div>
                    <div class="p-4 bg-slate-50 rounded-2xl space-y-1">
                      <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Quote Inc</span>
                      <p class="text-slate-800 font-black tabular-nums">{{ details()?.quote_increment }}</p>
                    </div>
                    <div class="p-4 bg-slate-50 rounded-2xl space-y-1">
                      <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Min Order</span>
                      <p class="text-slate-800 font-black tabular-nums">{{ details()?.min_order_size }}</p>
                    </div>
                    <div class="p-4 bg-slate-50 rounded-2xl space-y-1">
                      <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Product</span>
                      <p class="text-slate-800 font-black capitalize">{{ details()?.product_type }}</p>
                    </div>
                    @if (details()?.contract_type) {
                      <div class="p-4 bg-slate-50 rounded-2xl space-y-1">
                        <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contract</span>
                        <p class="text-slate-800 font-black capitalize">{{ details()?.contract_type }}</p>
                      </div>
                    }
                    <div class="p-4 bg-slate-50 rounded-2xl space-y-1">
                      <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Wrapped</span>
                      <p class="text-slate-800 font-black capitalize">{{ details()?.wrap_enabled ? 'Yes' : 'No' }}</p>
                    </div>
                 </div>

                 <div class="pt-6">
                    <div class="p-4 bg-amber-50 border border-amber-100 rounded-3xl flex gap-3 text-amber-800">
                      <svg class="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                      <p class="text-sm font-medium leading-relaxed">
                        The <b>{{ details()?.symbol }}</b> market is currently <b>{{ details()?.status }}</b>.
                        Minimum order size is <b>{{ details()?.min_order_size }} {{ details()?.base_currency }}</b>.
                      </p>
                    </div>
                 </div>
               </div>
             } @else {
               <div class="text-center space-y-4 max-w-xs">
                 <div class="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto text-slate-300">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                 </div>
                 <p class="text-slate-500 font-bold">Select a currency pair to view its market specifications and details.</p>
               </div>
             }
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #f8fafc;
    }
    .custom-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 2px; }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #cbd5e1; }
  `]
})
export class ApiDemoComponent implements OnInit {
  private geminiService = inject(GeminiService);

  // Symbols list state
  symbols = signal<string[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  
  // Search filter
  filterText = signal('');
  filteredSymbols = computed(() => {
    const term = this.filterText().toLowerCase();
    return this.symbols().filter(s => s.toLowerCase().includes(term));
  });

  // Selected symbol state
  selectedSymbol = signal<string | null>(null);
  details = signal<SymbolDetails | null>(null);
  detailsLoading = signal(false);

  ngOnInit() {
    this.fetchSymbols();
  }

  fetchSymbols() {
    this.loading.set(true);
    this.error.set(null);
    
    this.geminiService.getSymbols().pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: (data) => this.symbols.set(data),
      error: (err) => {
        console.error('Symbols fetch failed:', err);
        this.error.set('Failed to load symbols. Please try again later.');
      }
    });
  }

  selectSymbol(symbol: string) {
    this.selectedSymbol.set(symbol);
    this.detailsLoading.set(true);
    this.details.set(null);

    this.geminiService.getSymbolDetails(symbol).pipe(
      finalize(() => this.detailsLoading.set(false))
    ).subscribe({
      next: (data) => this.details.set(data),
      error: (err) => {
        console.error('Symbol details fetch failed:', err);
        alert(`Failed to load details for ${symbol}`);
      }
    });
  }
}
