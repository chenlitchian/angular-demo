import {
  Component,
  OnInit,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
  computed,
  effect,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

declare var Keycloak: any;

@Component({
  selector: 'app-auth-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
      <!-- Header -->
      <div class="relative overflow-hidden rounded-[3rem] bg-slate-900 p-12 text-white shadow-2xl">
        <div class="relative z-10">
          <div class="flex items-center gap-4 mb-4">
            <span
              class="px-4 py-1.5 bg-indigo-500/20 border border-indigo-400/30 rounded-full text-xs font-black uppercase tracking-widest text-indigo-300"
            >
              Identity & Access
            </span>
            <div class="flex items-center gap-2">
              <span
                class="w-2 h-2 rounded-full"
                [class]="authenticated() ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'"
              ></span>
              <span class="text-xs font-bold text-slate-300">
                {{ authenticated() ? 'Authenticated' : 'Unauthenticated' }}
              </span>
            </div>
          </div>
          <h1 class="text-5xl font-black tracking-tight flex items-center gap-4">
            <span class="p-3 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-600/50">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                ></path>
              </svg>
            </span>
            Keycloak <span class="text-indigo-400 italic font-serif">Security</span>
          </h1>
          <p class="mt-4 text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">
            Enterprise-grade identity management. Explore OpenID Connect (OIDC) flows, Role-Based
            Access Control (RBAC), and session introspection.
          </p>
        </div>
        <!-- Decorative background -->
        <div
          class="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"
        ></div>
      </div>

      @if (!scriptLoaded()) {
        <div
          class="flex flex-col items-center justify-center py-20 bg-white rounded-[3rem] border border-slate-200 shadow-sm space-y-4"
        >
          <div
            class="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500/20 border-t-indigo-500"
          ></div>
          <p class="text-slate-400 font-bold uppercase tracking-widest text-xs">
            Connecting to Keycloak Server...
          </p>
        </div>
      } @else {
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Auth Status & Profile -->
          <div class="lg:col-span-2 space-y-8">
            <div
              class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden"
            >
              @if (!authenticated()) {
                <div class="text-center py-10 space-y-6">
                  <div
                    class="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto text-slate-300"
                  >
                    <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h2 class="text-2xl font-black text-slate-900">Protected Experience</h2>
                    <p class="text-slate-500 font-medium">
                      Please sign in to access your profile and dashboard.
                    </p>
                  </div>
                  <button
                    (click)="login()"
                    class="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 active:scale-95 transition-all"
                  >
                    Sign In with Keycloak
                  </button>
                </div>
              } @else {
                <div class="flex items-start justify-between mb-8">
                  <div class="flex items-center gap-6">
                    <div
                      class="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 text-3xl font-black shadow-inner"
                    >
                      {{ userProfile()?.username?.charAt(0).toUpperCase() }}
                    </div>
                    <div>
                      <h2 class="text-3xl font-black text-slate-900">
                        {{ userProfile()?.firstName }} {{ userProfile()?.lastName }}
                      </h2>
                      <p class="text-slate-500 font-bold tracking-tight">
                        {{ userProfile()?.email }}
                      </p>
                    </div>
                  </div>
                  <button
                    (click)="logout()"
                    class="px-6 py-3 bg-rose-50 text-rose-600 rounded-xl font-bold hover:bg-rose-100 active:scale-95 transition-all outline-none text-xs uppercase tracking-widest"
                  >
                    Sign Out
                  </button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div class="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <span class="text-[10px] uppercase font-black text-slate-400 block mb-2"
                      >Username</span
                    >
                    <span class="font-bold text-slate-900">{{ userProfile()?.username }}</span>
                  </div>
                  <div class="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <span class="text-[10px] uppercase font-black text-slate-400 block mb-2"
                      >Internal ID</span
                    >
                    <span class="font-mono text-[11px] text-slate-500 truncate block">{{
                      userProfile()?.id
                    }}</span>
                  </div>
                </div>

                <!-- Session Time -->
                <div
                  class="mt-8 p-6 bg-indigo-900 rounded-[2rem] text-white flex items-center justify-between shadow-lg shadow-indigo-900/20"
                >
                  <div class="flex items-center gap-4">
                    <div class="p-3 bg-white/10 rounded-xl">
                      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        ></path>
                      </svg>
                    </div>
                    <div>
                      <p class="text-[10px] font-black uppercase tracking-widest text-indigo-300">
                        Session Expiry
                      </p>
                      <p class="text-xl font-black">{{ readableExpiry() }}</p>
                    </div>
                  </div>
                  <div class="text-right">
                    <p class="text-[10px] font-black uppercase tracking-widest text-indigo-300">
                      Status
                    </p>
                    <p class="text-sm font-bold text-emerald-400">SESSION ACTIVE</p>
                  </div>
                </div>
              }
            </div>

            <!-- Token Inspector -->
            @if (authenticated()) {
              <div
                class="bg-slate-900 p-8 rounded-[2.5rem] text-slate-300 shadow-xl border border-slate-800 animate-in fade-in slide-in-from-bottom-4 duration-500"
              >
                <div class="flex items-center justify-between mb-6">
                  <h3 class="text-sm font-black uppercase tracking-[0.2em] text-indigo-400">
                    JWT Access Token
                  </h3>
                  <button
                    (click)="copyToken()"
                    class="text-[10px] font-black uppercase bg-white/5 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    Copy Payload
                  </button>
                </div>
                <div
                  class="bg-black/40 p-6 rounded-2xl overflow-x-auto custom-scrollbar border border-white/5"
                >
                  <pre class="text-[11px] font-mono leading-relaxed text-indigo-200/80">{{
                    tokenPayload() | json
                  }}</pre>
                </div>
              </div>
            }
          </div>

          <!-- Dynamic Roles & Permissions -->
          <div class="space-y-8">
            <div
              class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm h-full flex flex-col"
            >
              <h3
                class="text-lg font-black text-slate-900 mb-6 uppercase tracking-wider flex items-center gap-2"
              >
                <svg
                  class="w-5 h-5 text-indigo-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2.5"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  ></path>
                </svg>
                Dynamic Roles
              </h3>

              @if (!authenticated()) {
                <div
                  class="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-4"
                >
                  <p
                    class="text-xs font-bold text-slate-400 uppercase tracking-widest leading-relaxed"
                  >
                    No roles detected.<br />Authentication required.
                  </p>
                </div>
              } @else {
                <div class="space-y-4 flex-1">
                  @for (role of roles(); track role) {
                    <div
                      class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all"
                    >
                      <span class="text-sm font-bold text-slate-700 capitalize">{{ role }}</span>
                      <span
                        class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                      ></span>
                    </div>
                  } @empty {
                    <p class="text-xs text-slate-400 italic">No specific app roles assigned.</p>
                  }
                </div>

                <!-- Role-Based UI Toggle -->
                <div class="mt-8 pt-8 border-t border-slate-100">
                  <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                    RBAC Features (Demo)
                  </h4>
                  <div class="space-y-3">
                    <div
                      [class.opacity-30]="!hasRole('admin')"
                      class="p-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-lg shadow-indigo-500/20"
                    >
                      <h5 class="text-xs font-black uppercase tracking-wider mb-1">
                        Admin Dashboard
                      </h5>
                      <p class="text-[10px] font-medium text-white/70">
                        Only visible to members of the 'admin' role.
                      </p>
                    </div>
                    <div
                      [class.opacity-30]="!hasRole('trader')"
                      class="p-4 rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                    >
                      <h5 class="text-xs font-black uppercase tracking-wider mb-1">
                        Trade Terminal
                      </h5>
                      <p class="text-[10px] font-medium text-white/70">
                        Permission granted for 'trader' role.
                      </p>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [
    `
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
        background: rgba(255, 255, 255, 0.1);
        border-radius: 10px;
      }
    `,
  ],
})
export class AuthDemoComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  // Script loaded state
  scriptLoaded = signal(false);

  // Keycloak state
  keycloak: any;
  authenticated = signal(false);
  userProfile = signal<any>(null);
  roles = signal<string[]>([]);
  tokenPayload = signal<any>(null);

  // Real-time ticking signal
  nowSec = signal<number>(Math.floor(Date.now() / 1000));
  private timerId: any;

  constructor() {
    // Run interval inside constructor safely binds it to Angular's Zone
    this.timerId = setInterval(() => {
      this.nowSec.set(Math.floor(Date.now() / 1000));
    }, 1000);
  }

  ngOnDestroy() {
    if (this.timerId) clearInterval(this.timerId);
  }

  // Pure computed signal automatically derives expiry from nowSec
  expirySec = computed(() => {
    if (!this.keycloak?.tokenParsed) return 0;
    const skew = this.keycloak.timeSkew || 0;
    const exp = this.keycloak.tokenParsed.exp;
    return Math.max(0, exp + skew - this.nowSec());
  });

  readableExpiry = computed(() => {
    const s = this.expirySec();
    if (s <= 0) return 'EXPIRED';
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  });

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadKeycloakScript();
    }
  }

  private async loadKeycloakScript() {
    if ((window as any).Keycloak) {
      this.initKeycloak();
      return;
    }

    try {
      const script = document.createElement('script');
      /**
       * Note: We use the local asset as the primary source to support
       * offline environments and ensure version consistency.
       */
      script.src = '/assets/keycloak.min.js';
      script.async = true;
      script.onload = () => {
        console.log('Keycloak loaded from local assets');
        this.initKeycloak();
      };
      script.onerror = () => {
        console.warn('Local assets script failed. Attempting CDN fallback...');
        this.loadCdnFallback();
      };
      document.head.appendChild(script);
    } catch (e) {
      console.error('Failed to inject Keycloak script:', e);
    }
  }

  private loadCdnFallback() {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/keycloak-js@24.0.0/dist/keycloak.min.js';
    script.async = true;
    script.onload = () => {
      console.log('Keycloak loaded from CDN');
      this.initKeycloak();
    };
    script.onerror = () => {
      console.error('All Keycloak script loading attempts failed.');
      this.scriptLoaded.set(true);
    };
    document.head.appendChild(script);
  }

  private async initKeycloak() {
    this.scriptLoaded.set(true);

    try {
      this.keycloak = new Keycloak({
        url: 'http://localhost:8080',
        realm: 'demo-realm',
        clientId: 'angular-app',
      });

      // MUST be assigned before init() because Keycloak's internal setTimeout parses the reference immediately!
      this.keycloak.onTokenExpired = () => {
        console.log('Token expired. Attempting silent refresh...');
        this.keycloak
          .updateToken(30)
          .then((refreshed: boolean) => {
            if (refreshed) {
              console.log('Token successfully refreshed! Session extended.');
              localStorage.setItem('kc_token', this.keycloak.token);
              localStorage.setItem('kc_refreshToken', this.keycloak.refreshToken);
              localStorage.setItem('kc_idToken', this.keycloak.idToken);
              this.tokenPayload.set(this.keycloak.tokenParsed);
            }
          })
          .catch(() => {
            console.warn('Session expired permanently. Terminating...');
            this.logout();
          });
      };

      const auth = await this.keycloak.init({
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/assets/silent-check-sso.html',
        pkceMethod: 'S256',
        checkLoginIframe: false, // Disables the 5-second polling that falsely clears the session
        token: localStorage.getItem('kc_token') || undefined,
        refreshToken: localStorage.getItem('kc_refreshToken') || undefined,
        idToken: localStorage.getItem('kc_idToken') || undefined,
      });

      this.authenticated.set(auth);

      if (auth) {
        // Persist tokens securely so session survives page refresh
        localStorage.setItem('kc_token', this.keycloak.token);
        localStorage.setItem('kc_refreshToken', this.keycloak.refreshToken);
        localStorage.setItem('kc_idToken', this.keycloak.idToken);

        this.tokenPayload.set(this.keycloak.tokenParsed);
        this.roles.set(this.keycloak.realmAccess?.roles || []);

        // Fetch detailed profile
        try {
          const profile = await this.keycloak.loadUserProfile();
          this.userProfile.set(profile);
        } catch (e) {
          console.warn('Could not load user profile:', e);
        }

        // Countdown starts automatically via computed signal
      }
    } catch (err) {
      console.error('Keycloak initialization failed:', err);
    }
  }

  login() {
    if (this.keycloak) {
      this.keycloak.login();
    }
  }

  logout() {
    if (this.keycloak) {
      localStorage.removeItem('kc_token');
      localStorage.removeItem('kc_refreshToken');
      localStorage.removeItem('kc_idToken');
      this.keycloak.logout({ redirectUri: window.location.origin + '/auth-demo' });
    }
  }

  hasRole(role: string): boolean {
    return this.roles().includes(role);
  }

  copyToken() {
    const payload = JSON.stringify(this.tokenPayload(), null, 2);
    navigator.clipboard.writeText(payload);
  }
}
