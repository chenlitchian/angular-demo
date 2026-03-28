import { Component, signal, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface WikipediaEdit {
  id: number;
  user: string;
  title: string;
  comment: string;
  timestamp: string;
  server_name: string;
  type: string;
}

@Component({
  selector: 'app-sse-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <!-- Header -->
      <div class="relative overflow-hidden rounded-[3rem] bg-indigo-950 p-12 text-white shadow-2xl">
        <div class="relative z-10">
          <div class="flex items-center gap-4 mb-4">
            <span class="px-4 py-1.5 bg-indigo-500/20 border border-indigo-400/30 rounded-full text-xs font-black uppercase tracking-widest text-indigo-300">
              Live Stream
            </span>
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full" [ngClass]="connected() ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'"></span>
              <span class="text-xs font-bold text-slate-300">{{ connected() ? 'Connected' : 'Disconnected' }}</span>
            </div>
          </div>
          <h1 class="text-5xl font-black tracking-tight flex items-center gap-4">
            <span class="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-600/50">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </span>
            SSE <span class="text-indigo-400 italic font-serif">Real-time</span>
          </h1>
          <p class="mt-4 text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">
            Streaming live global edits from Wikimedia. This dashboard demonstrates high-frequency 
            <b>Server-Sent Events</b> integration with Angular Signals.
          </p>
        </div>
        <!-- Decorative background -->
        <div class="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <!-- Controls -->
      <div class="flex items-center justify-between bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
        <div class="flex items-center gap-6">
          <div class="flex flex-col">
            <span class="text-[10px] uppercase font-black text-slate-400 tracking-widest">Total Events</span>
            <span class="text-2xl font-black text-slate-900">{{ eventCount() }}</span>
          </div>
          <div class="w-px h-8 bg-slate-100"></div>
          <div class="flex flex-col">
            <span class="text-[10px] uppercase font-black text-slate-400 tracking-widest">Events/Sec</span>
            <span class="text-2xl font-black text-indigo-600">{{ eventsPerSec() }}</span>
          </div>
        </div>
        <div class="flex gap-3">
          <button 
            (click)="toggleConnection()" 
            [ngClass]="connected() ? 'bg-red-50 text-red-600' : 'bg-indigo-600 text-white'"
            class="px-8 py-3 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-indigo-600/10 outline-none">
            {{ connected() ? 'Stop Stream' : 'Start Stream' }}
          </button>
          <button (click)="clearEvents()" class="px-6 py-3 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all outline-none">
            Clear
          </button>
        </div>
      </div>

      <!-- Event Feed -->
      <div class="grid grid-cols-1 gap-4 h-[600px] overflow-y-auto pr-2 custom-scrollbar" id="feed-container">
        @for (edit of edits().slice().reverse(); track edit.id) {
          <div 
            class="group bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all duration-300 animate-in slide-in-from-right-4">
            <div class="flex items-start gap-4">
              <div class="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                <span class="text-xs font-black">{{ edit.type.charAt(0).toUpperCase() }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between mb-1">
                  <h3 class="font-bold text-slate-900 truncate">{{ edit.title }}</h3>
                  <span class="text-[10px] font-black p-1 bg-slate-50 text-slate-500 rounded-md uppercase">{{ edit.server_name }}</span>
                </div>
                <p class="text-sm text-slate-500 font-medium truncate mb-2">{{ edit.comment || 'No comment' }}</p>
                <div class="flex items-center gap-3">
                  <span class="flex items-center gap-1 text-[11px] font-bold text-slate-400">
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    {{ edit.user }}
                  </span>
                  <span class="text-slate-200">•</span>
                  <span class="text-[11px] font-bold text-slate-400">{{ formatTimestamp(edit.timestamp) }}</span>
                </div>
              </div>
            </div>
          </div>
        }

        @if (edits().length === 0) {
          <div class="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
            <div class="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center animate-pulse">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
            </div>
            <p class="font-black text-sm uppercase tracking-widest">{{ connected() ? 'Listening for events...' : 'Stream inactive' }}</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      padding-top: 2rem;
      padding-bottom: 4rem;
    }
    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #e2e8f0;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #cbd5e1;
    }
  `]
})
export class SseDemoComponent implements OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private eventSource: EventSource | null = null;
  
  // Real endpoint: Wikipedia Recent Changes stream
  private readonly STREAM_URL = 'https://stream.wikimedia.org/v2/stream/recentchange';

  // State Signals
  edits = signal<WikipediaEdit[]>([]);
  connected = signal<boolean>(false);
  eventCount = signal<number>(0);
  eventsPerSec = signal<number>(0);

  // Stats calculation
  private eventTimes: number[] = [];

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.startStream();
    }
  }

  toggleConnection() {
    if (this.connected()) {
      this.stopStream();
    } else {
      this.startStream();
    }
  }

  startStream() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    this.stopStream();
    
    this.eventSource = new EventSource(this.STREAM_URL);
    this.connected.set(true);

    this.eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        const edit: WikipediaEdit = {
          id: data.id,
          user: data.user,
          title: data.title,
          comment: data.comment,
          timestamp: data.meta.dt,
          server_name: data.server_name,
          type: data.type
        };

        this.edits.update(curr => {
          const next = [...curr, edit];
          return next.slice(-100); // Keep last 100 for performance
        });
        
        this.eventCount.update(c => c + 1);
        this.updateStats();
      } catch (e) {
        console.error('Error parsing SSE data:', e);
      }
    };

    this.eventSource.onerror = (err) => {
      console.error('SSE Error:', err);
      this.stopStream();
    };
  }

  stopStream() {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
    this.connected.set(false);
    this.eventsPerSec.set(0);
  }

  clearEvents() {
    this.edits.set([]);
    this.eventCount.set(0);
    this.eventTimes = [];
    this.eventsPerSec.set(0);
  }

  formatTimestamp(ts: string): string {
    return new Date(ts).toLocaleTimeString();
  }

  private updateStats() {
    const now = Date.now();
    this.eventTimes.push(now);
    
    // Calculate events in last second
    const oneSecAgo = now - 1000;
    this.eventTimes = this.eventTimes.filter(t => t > oneSecAgo);
    this.eventsPerSec.set(this.eventTimes.length);
  }

  ngOnDestroy() {
    this.stopStream();
  }
}
