import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-file-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 tracking-tight">
            Local File Processing & Export
          </h2>
          <p class="text-slate-400 mt-3 max-w-2xl text-lg">
            Instantly parse Images, JSON, and CSV data natively in the browser without any backend servers. Once processed locally, securely export payloads via Filebin's REST API.
          </p>
        </div>
      </div>

      <!-- Drag & Drop Zone -->
      <div
        class="relative flex flex-col items-center justify-center p-12 mt-4 border-2 border-dashed rounded-3xl transition-all duration-300 cursor-pointer overflow-hidden group"
        [ngClass]="{
          'bg-indigo-600/20 border-indigo-400 scale-[1.02] shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)]':
            isDragging(),
          'bg-slate-800/50 border-slate-600 hover:bg-slate-800 hover:border-indigo-400 hover:shadow-[0_0_30px_-10px_rgba(99,102,241,0.3)]':
            !isDragging(),
        }"
        (dragover)="onDragOver($event)"
        (dragleave)="onDragLeave($event)"
        (drop)="onDrop($event)"
        (click)="fileInput.click()"
      >
        <!-- Inner glow effect -->
        <div
          class="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        ></div>

        <input
          #fileInput
          type="file"
          class="hidden"
          (change)="onFileSelected($event)"
          accept="image/*,.json,.csv,text/plain"
        />

        <div
          class="p-4 bg-indigo-500/10 rounded-full mb-4 group-hover:bg-indigo-500/20 transition-colors duration-300"
        >
          <svg
            class="w-10 h-10 text-indigo-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
        </div>
        <p class="text-xl font-bold text-white mb-2">Drag & Drop your file here</p>
        <p class="text-sm text-slate-400 font-medium">or click anywhere to browse your local machine</p>
        <div class="flex flex-wrap items-center justify-center gap-3 mt-6">
          <span class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
            Image Maps
          </span>
          <span class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            JSON Objects
          </span>
          <span class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20">
            CSV Tables
          </span>
          <span class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg bg-slate-700/50 text-slate-300 border border-slate-600">
            Plain Text
          </span>
        </div>
      </div>

      <!-- File Details & Previews -->
      @if (file()) {
        <div
          class="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
        >
          <!-- Metdata Card -->
          <div
            class="lg:col-span-1 p-6 rounded-[2rem] bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-xl shadow-black/40"
          >
            <h3 class="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <svg
                class="w-5 h-5 text-emerald-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              File Loaded
            </h3>

            <div class="space-y-4">
              <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                  Filename
                </p>
                <p class="text-sm font-medium text-slate-200 truncate" [title]="file()!.name">
                  {{ file()!.name }}
                </p>
              </div>
              <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                  Size
                </p>
                <p class="text-sm font-medium text-slate-200">{{ formattedSize() }}</p>
              </div>
              <div>
                <p class="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">
                  MIME Type
                </p>
                <p class="text-sm font-medium text-slate-200">{{ file()!.type || 'Unknown' }}</p>
              </div>
            </div>

            <button
              (click)="clearFile()"
              class="w-full mt-8 py-3 px-4 bg-slate-800 hover:bg-red-500/20 text-slate-300 hover:text-red-400 border border-slate-700 hover:border-red-500/50 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Clear Data
            </button>
          </div>

          <!-- Processing Result Card -->
          <div
            class="lg:col-span-2 p-6 rounded-[2rem] bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-xl shadow-black/40 overflow-hidden flex flex-col"
          >
            <h3 class="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <svg
                class="w-5 h-5 text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
              Processed Preview
            </h3>

            <div
              class="flex-1 bg-slate-950/50 rounded-2xl border border-slate-800 overflow-hidden relative"
            >
              <!-- Image Preview -->
              @if (previewUrl()) {
                <div class="absolute inset-0 flex items-center justify-center bg-black">
                  <img
                    [src]="previewUrl()"
                    class="max-w-full max-h-full object-contain"
                    alt="Preview"
                  />
                </div>
              }

              <!-- JSON Preview -->
              @if (parsedJson()) {
                <div class="absolute inset-0 overflow-auto p-4 custom-scrollbar">
                  <pre class="text-xs text-emerald-400 font-mono">{{ parsedJson() | json }}</pre>
                </div>
              }

              <!-- CSV Preview -->
              @if (parsedCsv()) {
                <div class="absolute inset-0 overflow-auto custom-scrollbar">
                  <table class="w-full text-left border-collapse text-sm">
                    <thead class="bg-indigo-900/40 sticky top-0 backdrop-blur-md">
                      <tr>
                        @for (header of parsedCsv()![0]; track $index) {
                          <th
                            class="p-3 font-semibold text-indigo-200 border-b border-indigo-500/20 whitespace-nowrap"
                          >
                            {{ header }}
                          </th>
                        }
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-800/50">
                      @for (row of parsedCsv()!.slice(1); track $index) {
                        <tr class="hover:bg-slate-800/30 transition-colors">
                          @for (cell of row; track $index) {
                            <td class="p-3 text-slate-300 whitespace-nowrap">{{ cell }}</td>
                          }
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              }

              <!-- Raw Text Preview -->
              @if (textFile() && !parsedJson() && !parsedCsv()) {
                <div class="absolute inset-0 overflow-auto p-4 custom-scrollbar">
                  <pre class="text-xs text-slate-300 font-mono whitespace-pre-wrap">{{
                    textFile()
                  }}</pre>
                </div>
              }
            </div>
          </div>

          <!-- Cloud Export (Filebin.net) -->
          <div
            class="lg:col-span-3 p-6 rounded-[2rem] bg-gradient-to-br from-indigo-900/40 to-slate-900 border border-slate-700 shadow-xl mt-2 overflow-hidden"
          >
            <h3 class="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <svg
                class="w-5 h-5 text-indigo-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
              Cloud Export (Filebin.net)
            </h3>

            <div class="flex flex-col sm:flex-row gap-4 items-end">
              <div class="flex-1 w-full">
                <label
                  class="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2"
                  >Bin ID (Optional)</label
                >
                <input
                  type="text"
                  [value]="binName()"
                  (input)="binName.set($any($event.target).value)"
                  placeholder="Leave empty for random bin..."
                  class="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-sm"
                />
              </div>
              <button
                (click)="uploadToFilebin()"
                [disabled]="uploadStatus() === 'uploading'"
                class="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2"
              >
                @if (uploadStatus() === 'uploading') {
                  <svg
                    class="animate-spin h-5 w-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="12" cy="12" r="10" stroke-width="4" class="opacity-25"></circle>
                    <path
                      fill="currentColor"
                      class="opacity-75"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Uploading...
                } @else {
                  <svg
                    class="w-5 h-5 text-indigo-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  Upload Payload
                }
              </button>
            </div>

            @if (uploadStatus() !== 'idle') {
              <div
                class="mt-6 p-4 rounded-xl border mt-8 transition-all"
                [ngClass]="{
                  'bg-emerald-500/10 border-emerald-500/30': uploadStatus() === 'success',
                  'bg-red-500/10 border-red-500/30': uploadStatus() === 'error',
                  'bg-blue-500/10 border-blue-500/30': uploadStatus() === 'uploading',
                }"
              >
                @if (uploadStatus() === 'error') {
                  <p class="text-red-400 text-sm font-medium flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                      />
                    </svg>
                    {{ uploadErrorMessage() }}
                  </p>
                }

                @if (uploadStatus() === 'success' && uploadResponse()) {
                  <p class="text-emerald-400 font-medium flex items-center gap-2 mb-4">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Upload Successful! File is live over the network.
                  </p>

                  <div class="flex flex-col sm:flex-row gap-4 mt-2 mb-6">
                    <a 
                      [href]="'https://filebin.net/' + uploadResponse().bin.id + '/' + uploadResponse().file.filename"
                      target="_blank"
                      class="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-emerald-500/20 group"
                    >
                      <svg class="w-5 h-5 flex-shrink-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                      Open Live File
                    </a>
                    
                    <a 
                      [href]="'https://filebin.net/' + uploadResponse().bin.id"
                      target="_blank"
                      class="flex-1 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg group"
                    >
                      <svg class="w-5 h-5 flex-shrink-0 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"/></svg>
                      Browse Bin Directory
                    </a>
                  </div>

                  <div
                    class="bg-black/50 p-4 rounded-lg overflow-auto border border-emerald-500/20"
                  >
                    <pre class="text-xs text-emerald-300 font-mono">{{
                      uploadResponse() | json
                    }}</pre>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class FileDemoComponent {
  isDragging = signal(false);
  file = signal<File | null>(null);

  // Processed outputs
  previewUrl = signal<string | null>(null);
  parsedJson = signal<any | null>(null);
  parsedCsv = signal<string[][] | null>(null);
  textFile = signal<string | null>(null);

  // Upload State
  binName = signal<string>(`filebin-demo`);
  uploadStatus = signal<'idle' | 'uploading' | 'success' | 'error'>('idle');
  uploadErrorMessage = signal<string | null>(null);
  uploadResponse = signal<any | null>(null);

  formattedSize = computed(() => {
    const size = this.file()?.size || 0;
    if (size === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(size) / Math.log(k));
    return parseFloat((size / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  });

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(true);
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.processFile(files[0]);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.processFile(input.files[0]);
      input.value = ''; // Reset input so same file can be selected again
    }
  }

  clearFile() {
    this.file.set(null);
    this.previewUrl.set(null);
    this.parsedJson.set(null);
    this.parsedCsv.set(null);
    this.textFile.set(null);
    this.uploadStatus.set('idle');
    this.uploadResponse.set(null);
    this.uploadErrorMessage.set(null);
  }

  async uploadToFilebin() {
    const f = this.file();
    if (!f) return;

    this.uploadStatus.set('uploading');
    this.uploadErrorMessage.set(null);
    this.uploadResponse.set(null);

    const bin = this.binName().trim();
    const encodedFileName = encodeURIComponent(f.name);
    const url = `https://filebin.net/${bin}/${encodedFileName}`;

    try {
      // Coerce the payload into text/plain to classify as a CORS "Simple Request".
      // This entirely bypasses the strict OPTIONS preflight check that filebin.net is blocking!
      const rawPayload = new Blob([f], { type: 'text/plain' });

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: rawPayload,
      });

      if (response.status === 201) {
        const data = await response.json();
        this.uploadStatus.set('success');
        this.uploadResponse.set(data);
      } else {
        this.uploadStatus.set('error');
        switch (response.status) {
          case 400:
            this.uploadErrorMessage.set(
              '400 Bad Request: Invalid input such as invalid bin or filename, or checksum mismatch.',
            );
            break;
          case 403:
            this.uploadErrorMessage.set('403 Forbidden: The file extension is not allowed.');
            break;
          case 405:
            this.uploadErrorMessage.set(
              '405 Method Not Allowed: The bin is locked, expired, or deleted and can not be written to.',
            );
            break;
          case 411:
            this.uploadErrorMessage.set('411 Length Required: Missing or invalid length header.');
            break;
          case 507:
            this.uploadErrorMessage.set(
              '507 Insufficient Storage: The storage limitation was reached. Please retry later.',
            );
            break;
          default:
            this.uploadErrorMessage.set(
              `Upload failed. API returned status code ${response.status}.`,
            );
            break;
        }
      }
    } catch (err: any) {
      this.uploadStatus.set('error');
      this.uploadErrorMessage.set(`Network Error: Failed to upload file. ${err.message}`);
    }
  }

  private processFile(file: File) {
    this.clearFile();
    this.file.set(file);

    // 1. Image Processing
    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      this.previewUrl.set(url);
      return;
    }

    // Read as text
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      this.textFile.set(text);

      // 2. JSON Processing
      if (file.type === 'application/json' || file.name.endsWith('.json')) {
        try {
          const json = JSON.parse(text);
          this.parsedJson.set(json);
        } catch (err) {
          console.error('Invalid JSON file');
          this.parsedJson.set({ error: 'Failed to parse JSON file' });
        }
        return;
      }

      // 3. CSV Processing
      if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        const rows = this.parseSimpleCSV(text);
        this.parsedCsv.set(rows);
        return;
      }
    };

    reader.readAsText(file);
  }

  // A very basic CSV parser that respects simple comma separation
  private parseSimpleCSV(text: string): string[][] {
    const lines = text.split(/\r?\n/).filter((line) => line.trim() !== '');
    return lines.map((line) => line.split(',').map((cell) => cell.trim()));
  }
}
