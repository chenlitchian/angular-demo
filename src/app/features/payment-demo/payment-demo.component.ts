import {
  Component,
  OnInit,
  AfterViewInit,
  OnDestroy,
  PLATFORM_ID,
  inject,
  signal,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

declare var Stripe: any;

@Component({
  selector: 'app-payment-demo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <!-- Header -->
      <div class="relative overflow-hidden rounded-[3rem] bg-slate-900 p-12 text-white shadow-2xl">
        <div class="relative z-10">
          <div class="flex items-center gap-4 mb-4">
            <span
              class="px-4 py-1.5 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-xs font-black uppercase tracking-widest text-emerald-300"
            >
              Secure Checkout
            </span>
          </div>
          <h1 class="text-5xl font-black tracking-tight flex items-center gap-4">
            <span class="p-4 bg-emerald-600 rounded-3xl shadow-lg shadow-emerald-600/50">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                ></path>
              </svg>
            </span>
            Stripe <span class="text-emerald-400 italic font-serif">Payments</span>
          </h1>
          <p class="mt-4 text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">
            Experience a premium, secure checkout flow. This demo integrates
            <b>Stripe Elements</b> for robust, PCI-compliant card handling.
          </p>
        </div>
        <!-- Decorative background -->
        <div
          class="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"
        ></div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <!-- Order Summary -->
        <div
          class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm order-2 md:order-1"
        >
          <h2 class="text-xl font-black text-slate-900 mb-6 uppercase tracking-wider">
            Order Summary
          </h2>
          <div class="space-y-4">
            <div
              class="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100"
            >
              <div
                class="w-16 h-16 bg-slate-200 rounded-xl overflow-hidden flex items-center justify-center text-slate-400"
              >
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"
                  ></path>
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="font-bold text-slate-900">Developer License</h3>
                <p class="text-xs font-bold text-slate-500 uppercase">Yearly Subscription</p>
              </div>
              <span class="font-black text-slate-900">$99.00</span>
            </div>

            <div class="pt-4 border-t border-slate-100 space-y-2">
              <div class="flex justify-between text-sm font-bold text-slate-500 italic">
                <span>Subtotal</span>
                <span>$99.00</span>
              </div>
              <div class="flex justify-between text-sm font-bold text-slate-500 italic">
                <span>Tax (0%)</span>
                <span>$0.00</span>
              </div>
              <div
                class="flex justify-between text-xl font-black text-slate-900 pt-2 border-t border-slate-100"
              >
                <span>Total</span>
                <span>$99.00</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Payment Form -->
        <div
          class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl order-1 md:order-2"
        >
          <form (submit)="handlePayment($event)" class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1"
                >Card Details</label
              >
              <div
                class="p-4 bg-slate-50 border border-slate-200 rounded-2xl focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all duration-300 min-h-[56px] relative"
              >
                <!-- Dedicated empty container for Stripe Elements -->
                <div #cardElementRef></div>

                @if (!stripeLoaded()) {
                  <div class="absolute inset-0 flex items-center justify-center bg-slate-50 rounded-2xl z-10">
                    <span
                      class="animate-spin border-2 border-emerald-500/30 border-t-emerald-500 rounded-full w-4 h-4 mr-2 inline-block"
                    ></span>
                    <span class="text-xs text-slate-400 font-bold uppercase tracking-wider"
                      >Initializing Stripe...</span
                    >
                  </div>
                }
              </div>
              <div
                id="card-errors"
                role="alert"
                [class.bg-rose-50]="errorMessage()"
                class="text-rose-500 text-[11px] font-bold mt-2 px-2 py-1 rounded-lg min-h-[1.5rem] leading-relaxed italic transition-all duration-300 flex items-center gap-1"
              >
                @if (errorMessage()) {
                  <svg class="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>
                }
                {{ errorMessage() }}
              </div>
            </div>

            <button
              type="submit"
              [disabled]="loading() || !stripeLoaded() || !cardReady()"
              class="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-sm shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden group"
            >
              <span
                class="relative z-10 transition-transform duration-500 flex items-center justify-center gap-2 group-hover:scale-110"
              >
                @if (loading()) {
                  <span
                    class="animate-spin border-2 border-white/30 border-t-white rounded-full w-4 h-4 mr-2 inline-block"
                  ></span>
                }
                {{ loading() ? 'Processing...' : 'Complete Payment' }}
              </span>

              <div
                class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12"
              ></div>
            </button>

            <p class="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest">
              Secure 256-bit SSL encrypted. No card data is stored.
            </p>
          </form>
        </div>
      </div>

      <!-- Error Toast Overlay -->
      @if (showErrorToast()) {
        <div class="fixed top-8 right-8 z-[60] animate-in slide-in-from-right duration-500 max-w-sm w-full">
          <div class="bg-white border-l-4 border-rose-500 rounded-2xl shadow-2xl p-6 flex gap-4 items-start relative group">
            <div class="p-2 bg-rose-100 rounded-xl text-rose-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>
            <div class="flex-1">
              <h4 class="font-black text-slate-900 text-sm uppercase tracking-tight">Payment Error</h4>
              <p class="text-slate-500 text-xs font-bold leading-relaxed mt-1 italic">{{ errorMessage() }}</p>
            </div>
            <button (click)="showErrorToast.set(false)" class="text-slate-300 hover:text-slate-900 transition-colors">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>
      }

      <!-- Success State Overlay -->
      @if (success()) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xl animate-in fade-in duration-500 p-6"
        >
          <div
            class="bg-white p-12 rounded-[4rem] shadow-2xl border border-white/20 max-w-md w-full text-center space-y-8 animate-in zoom-in-95 duration-500"
          >
            <div
              class="w-24 h-24 bg-emerald-100 rounded-[2.5rem] flex items-center justify-center mx-auto text-emerald-600 shadow-inner"
            >
              <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="3"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
            </div>
            <div class="space-y-3">
              <h3 class="text-3xl font-black text-slate-900">Payment Successful!</h3>
              <p class="text-slate-500 font-medium">
                Your subscription is now active. Check your email for the receipt.
              </p>
            </div>
            <button
              (click)="reset()"
              class="w-full py-4 bg-slate-900 text-white rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-black transition-all"
            >
              Return to Dashboard
            </button>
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
    `,
  ],
})
export class PaymentDemoComponent implements OnInit, AfterViewInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  @ViewChild('cardElementRef') cardElementRef!: ElementRef;

  // Official Stripe Public Test Key
  private readonly PK = 'pk_test_TYooMQauvdEDq54NiTphI7jx';

  stripe: any;
  elements: any;
  card: any;

  loading = signal(false);
  success = signal(false);
  errorMessage = signal('');
  stripeLoaded = signal(false);
  cardReady = signal(false);
  showErrorToast = signal(false);

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initStripe();
    }
  }

  private async initStripe() {
    try {
      this.stripe = await this.loadStripe();
      this.stripeLoaded.set(true);
      // Wait for ViewChild to be ready before mounting
      setTimeout(() => this.setupStripe(), 0);
    } catch (err) {
      this.errorMessage.set('Failed to load Stripe payment system.');
      console.error(err);
    }
  }

  private loadStripe(): Promise<any> {
    const WINDOW = window as any;
    if (WINDOW.Stripe) return Promise.resolve(WINDOW.Stripe(this.PK));

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://js.stripe.com/v3/';
      script.async = true;
      script.onload = () => {
        if (WINDOW.Stripe) {
          resolve(WINDOW.Stripe(this.PK));
        } else {
          // Rare case where script loads but Stripe isn't on window yet
          let attempts = 0;
          const interval = setInterval(() => {
            attempts++;
            if (WINDOW.Stripe) {
              clearInterval(interval);
              resolve(WINDOW.Stripe(this.PK));
            }
            if (attempts > 10) {
              clearInterval(interval);
              reject(new Error('Stripe.js not found on window after script load'));
            }
          }, 50);
        }
      };
      script.onerror = () => reject(new Error('Stripe.js script load failed'));
      document.head.appendChild(script);
    });
  }

  ngAfterViewInit() {
    // Handled in waitForStripe to ensure script is ready
  }

  setupStripe() {
    if (!this.stripeLoaded()) return;

    try {
      this.stripe = Stripe(this.PK);
      this.elements = this.stripe.elements();

      const style = {
        base: {
          color: '#0f172a',
          fontFamily: '"Outfit", sans-serif',
          fontSmoothing: 'antialiased',
          fontSize: '16px',
          '::placeholder': {
            color: '#94a3b8',
          },
        },
        invalid: {
          color: '#e11d48',
          iconColor: '#e11d48',
        },
      };

      this.card = this.elements.create('card', {
        style,
        hidePostalCode: true,
      });
      
      // Mount to the dedicated ViewChild element
      this.card.mount(this.cardElementRef.nativeElement);

      this.card.on('ready', () => {
        this.cardReady.set(true);
      });

      this.card.on('change', (event: any) => {
        if (event.error) {
          this.errorMessage.set(event.error.message);
        } else {
          this.errorMessage.set('');
        }
      });
    } catch (e) {
      console.warn('Stripe setup failed:', e);
      this.errorMessage.set('Payment system initializing...');
    }
  }

  handlePayment(event: Event) {
    event.preventDefault();
    if (this.loading() || !this.cardReady()) return;

    this.loading.set(true);
    this.errorMessage.set('');

    // Real Stripe Sandbox call (createPaymentMethod)
    // This sends the vaulted card data to Stripe and returns a PaymentMethod ID
    this.stripe
      .createPaymentMethod({
        type: 'card',
        card: this.card,
      })
      .then((result: any) => {
        this.loading.set(false);
        console.log('Stripe result:', result);
        if (result.error) {
          // Show error from Stripe's real-time validation
          this.errorMessage.set(result.error.message);
          this.showErrorToast.set(true);
        } else {
          // Success! Real PaymentMethod created in Stripe's sandbox
          console.log('Stripe PaymentMethod created:', result.paymentMethod);
          this.success.set(true);
        }
      })
      .catch((err: any) => {
        this.loading.set(false);
        this.errorMessage.set('An unexpected error occurred.');
        console.error('Stripe Error:', err);
      });
  }

  reset() {
    this.success.set(false);
    this.loading.set(false);
    this.errorMessage.set('');
  }

  ngOnDestroy() {
    if (this.card) {
      this.card.destroy();
    }
  }
}
