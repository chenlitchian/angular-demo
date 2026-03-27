import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  signal,
  afterNextRender,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as maplibregl from 'maplibre-gl';

@Component({
  selector: 'app-map-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="h-screen w-full bg-slate-50 relative overflow-hidden">
      <!-- Overlay Header -->
      <div class="absolute top-20 left-10 z-10 space-y-2 pointer-events-none">
        <div
          class="bg-white/90 backdrop-blur-md border border-slate-200 p-6 rounded-[2rem] shadow-2xl pointer-events-auto max-w-xs animate-in slide-in-from-left-4 duration-700"
        >
          <h1 class="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            Map <span class="text-emerald-600 italic">Libre</span>
          </h1>
          <p class="text-slate-500 text-sm font-medium mt-1 leading-relaxed">
            Click anywhere on the map to drop a pin. Click a pin to remove it.
          </p>

          <div class="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span class="text-[10px] font-black uppercase tracking-widest text-slate-400"
              >Active Markers</span
            >
            <span class="px-3 py-1 bg-slate-900 text-white rounded-full text-xs font-black">{{
              markers().length
            }}</span>
          </div>
        </div>
      </div>

      <!-- Map Container -->
      <div #mapContainer class="w-full h-full cursor-crosshair"></div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100vh;
      }
      .maplibregl-marker {
        cursor: pointer;
        transition: transform 0.2s ease;
      }
      .maplibregl-marker:hover {
        transform: scale(1.2) translateY(-4px);
      }
    `,
  ],
})
export class MapDemoComponent implements OnInit, OnDestroy {
  @ViewChild('mapContainer') mapContainer!: ElementRef;

  map: maplibregl.Map | undefined;
  markers = signal<maplibregl.Marker[]>([]);

  constructor() {
    afterNextRender(() => {
      this.initMap();
    });
  }

  ngOnInit() {}

  private initMap() {
    this.map = new maplibregl.Map({
      container: this.mapContainer.nativeElement,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [-122.4194, 37.7749], // San Francisco
      zoom: 12,
      attributionControl: false,
    });

    this.map.addControl(new maplibregl.NavigationControl(), 'bottom-right');

    this.map.on('click', (e: maplibregl.MapMouseEvent) => {
      this.addMarker(e.lngLat);
    });
  }

  addMarker(lngLat: maplibregl.LngLat) {
    // Create a custom HTML element for the marker to style it and add click handler
    const el = document.createElement('div');
    el.className = 'w-10 h-10 flex items-center justify-center filter drop-shadow-lg';
    el.innerHTML = `
      <div class="relative flex items-center justify-center">
        <div class="absolute w-10 h-10 bg-emerald-500 rounded-full opacity-20 animate-ping"></div>
        <div class="w-6 h-6 bg-emerald-600 border-2 border-white rounded-full flex items-center justify-center">
          <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
        </div>
      </div>
    `;

    const marker = new maplibregl.Marker({ element: el }).setLngLat(lngLat).addTo(this.map!);

    // Handle marker removal on click
    el.addEventListener('click', (event) => {
      event.stopPropagation(); // Prevent the map's click handler from firing
      this.removeMarker(marker);
    });

    // Update signal
    this.markers.update((current) => [...current, marker]);
  }

  removeMarker(markerToRemove: maplibregl.Marker) {
    markerToRemove.remove();
    this.markers.update((current) => current.filter((m) => m !== markerToRemove));
  }

  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }
}
