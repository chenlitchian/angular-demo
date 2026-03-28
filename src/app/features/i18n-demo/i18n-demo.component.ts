import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { DatePipe, DecimalPipe, CurrencyPipe, PercentPipe, registerLocaleData } from '@angular/common';
import localeZhHant from '@angular/common/locales/zh-Hant';
import localeFr from '@angular/common/locales/fr';

import enMessages from '../../../locale/messages.en.json';
import zhHantMessages from '../../../locale/messages.zh-Hant.json';
import frMessages from '../../../locale/messages.fr.json';

registerLocaleData(localeZhHant);
registerLocaleData(localeFr);

type LocaleKey = 'en' | 'zh-Hant' | 'fr';

const TRANSLATIONS: Record<LocaleKey, Record<string, string>> = {
  'en': enMessages as Record<string, string>,
  'zh-Hant': zhHantMessages as Record<string, string>,
  'fr': frMessages as Record<string, string>,
};

const LOCALE_LABELS: Record<LocaleKey, { flag: string; label: string; angularLocale: string }> = {
  'en':      { flag: '🇺🇸', label: 'EN',  angularLocale: 'en' },
  'zh-Hant': { flag: '🇹🇼', label: '中文', angularLocale: 'zh-Hant' },
  'fr':      { flag: '🇫🇷', label: 'FR',  angularLocale: 'fr' },
};

@Component({
  selector: 'app-i18n-demo',
  standalone: true,
  imports: [],
  providers: [DatePipe, DecimalPipe, CurrencyPipe, PercentPipe],
  template: `
    <div class="max-w-5xl mx-auto p-6 space-y-10">

      <!-- ═════════════ HEADER ═════════════ -->
      <section class="text-center space-y-4 pt-4">
        <div class="flex justify-center gap-2 flex-wrap">
          <span class="px-3 py-1 text-xs font-bold rounded-full bg-violet-100 text-violet-700 uppercase tracking-wider">{{ t('i18n.badge.builtin') }}</span>
          <span class="px-3 py-1 text-xs font-bold rounded-full bg-blue-100 text-blue-700 uppercase tracking-wider">{{ t('i18n.badge.ssr') }}</span>
          <span class="px-3 py-1 text-xs font-bold rounded-full bg-emerald-100 text-emerald-700 uppercase tracking-wider">{{ t('i18n.badge.pipes') }}</span>
        </div>

        <h1 class="text-4xl font-black text-slate-900 tracking-tight">
          {{ t('i18n.title') }}
        </h1>
        <p class="text-slate-500 text-lg max-w-2xl mx-auto">{{ t('i18n.subtitle') }}</p>

        <!-- Language Switcher -->
        <div class="flex justify-center gap-3 pt-2">
          @for (locale of localeKeys; track locale) {
            <button
              id="lang-btn-{{ locale }}"
              (click)="switchLocale(locale)"
              [class]="currentLocale() === locale
                ? 'px-5 py-2.5 rounded-2xl text-sm font-bold bg-violet-600 text-white shadow-lg shadow-violet-200 scale-105 transition-all'
                : 'px-5 py-2.5 rounded-2xl text-sm font-bold bg-white border border-slate-200 text-slate-600 hover:border-violet-300 hover:text-violet-700 transition-all'"
            >
              {{ localeLabels[locale].flag }}&nbsp;{{ localeLabels[locale].label }}
            </button>
          }
        </div>

        <!-- Active locale chip -->
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-sm text-slate-500">
          <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          {{ t('i18n.locale_label') }}:&nbsp;<code class="font-mono font-bold text-slate-700">{{ angularLocale() }}</code>
        </div>
      </section>

      <!-- ═════════════ LOCALE-AWARE PIPES ═════════════ -->
      <section class="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 space-y-6">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center text-violet-600 shrink-0">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>
          <div>
            <h2 class="text-xl font-bold text-slate-800">{{ t('i18n.section.pipes') }}</h2>
            <p class="text-slate-500 text-sm mt-0.5">{{ t('i18n.section.pipes.desc') }}</p>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-4">
          <!-- Date -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-violet-200 hover:bg-violet-50/40 transition-all">
            <div class="flex items-center gap-2 mb-3">
              <span>📅</span>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">{{ t('i18n.pipe.date') }}</span>
            </div>
            <p class="text-xl font-bold text-slate-900">{{ formattedDate() }}</p>
            <code class="text-xs text-slate-400 mt-2 block">date pipe · {{ angularLocale() }}</code>
          </div>

          <!-- Number -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-violet-200 hover:bg-violet-50/40 transition-all">
            <div class="flex items-center gap-2 mb-3">
              <span>🔢</span>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">{{ t('i18n.pipe.number') }}</span>
            </div>
            <p class="text-xl font-bold text-slate-900">{{ formattedNumber() }}</p>
            <code class="text-xs text-slate-400 mt-2 block">number pipe · 1234567.89</code>
          </div>

          <!-- Currency -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-violet-200 hover:bg-violet-50/40 transition-all">
            <div class="flex items-center gap-2 mb-3">
              <span>💰</span>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">{{ t('i18n.pipe.currency') }}</span>
            </div>
            <p class="text-xl font-bold text-slate-900">{{ formattedCurrency() }}</p>
            <code class="text-xs text-slate-400 mt-2 block">currency pipe · USD 99.99</code>
          </div>

          <!-- Percent -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-violet-200 hover:bg-violet-50/40 transition-all">
            <div class="flex items-center gap-2 mb-3">
              <span>📊</span>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">{{ t('i18n.pipe.percent') }}</span>
            </div>
            <p class="text-xl font-bold text-slate-900">{{ formattedPercent() }}</p>
            <code class="text-xs text-slate-400 mt-2 block">percent pipe · 0.754</code>
          </div>
        </div>
      </section>

      <!-- ═════════════ TRANSLATED STRINGS ═════════════ -->
      <section class="bg-white rounded-[2rem] border border-slate-200 shadow-sm p-8 space-y-6">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/>
            </svg>
          </div>
          <div>
            <h2 class="text-xl font-bold text-slate-800">{{ t('i18n.section.strings') }}</h2>
            <p class="text-slate-500 text-sm mt-0.5">{{ t('i18n.section.strings.desc') }}</p>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 space-y-3">
          <h3 class="text-2xl font-black text-slate-900">{{ t('i18n.greeting') }}</h3>
          <p class="text-slate-600 leading-relaxed">{{ t('i18n.description') }}</p>
        </div>

        <!-- Cart plural demo -->
        <div class="space-y-2">
          <div class="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <p class="font-semibold text-slate-700">{{ cartMessage() }}</p>
            <div class="flex items-center gap-2">
              <button
                id="cart-remove-btn"
                (click)="removeItem()"
                [disabled]="cartCount() === 0"
                class="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 font-bold hover:border-red-300 hover:text-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center"
              >−</button>
              <span class="w-9 h-9 rounded-xl bg-violet-600 text-white font-black flex items-center justify-center text-sm">{{ cartCount() }}</span>
              <button
                id="cart-add-btn"
                (click)="addItem()"
                class="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-600 font-bold hover:border-emerald-300 hover:text-emerald-600 transition-all flex items-center justify-center"
              >+</button>
            </div>
          </div>
          <p class="text-xs text-slate-400 px-1">↑ {{ t('i18n.cart.add') }} / {{ t('i18n.cart.remove') }} — watch plural rules change across locales</p>
        </div>
      </section>

      <!-- ═════════════ HOW IT WORKS ═════════════ -->
      <section class="space-y-5">
        <h2 class="text-2xl font-bold text-slate-900 text-center">{{ t('i18n.section.xliff') }}</h2>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          @for (step of workflowSteps; track step.key; let i = $index) {
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-3 hover:shadow-md transition-shadow">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg"
                   [style.background]="step.bgColor" [style.color]="step.color">
                {{ i + 1 }}
              </div>
              <h3 class="font-bold text-slate-800">{{ t(step.titleKey) }}</h3>
              <p class="text-sm text-slate-500 leading-relaxed">{{ t(step.descKey) }}</p>
              <code class="text-xs font-mono bg-slate-50 border border-slate-100 text-slate-600 px-2 py-1 rounded-lg block">{{ step.code }}</code>
            </div>
          }
        </div>
      </section>

      <!-- ═════════════ CODE EXAMPLES ═════════════ -->
      <section class="bg-slate-900 rounded-[2rem] p-8 space-y-6 text-white">
        <h2 class="text-xl font-bold">Usage Examples</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <p class="text-slate-400 text-xs font-bold uppercase tracking-wider">Template — i18n attribute</p>
            <pre class="text-sm font-mono text-emerald-300 bg-white/5 rounded-xl p-4 overflow-x-auto leading-relaxed"><code>&lt;h1 i18n="&#64;&#64;page.title"&gt;
  Hello World
&lt;/h1&gt;

&lt;p i18n="&#64;&#64;page.desc"&gt;
  Description here.
&lt;/p&gt;</code></pre>
          </div>
          <div class="space-y-2">
            <p class="text-slate-400 text-xs font-bold uppercase tracking-wider">TypeScript — $localize tag</p>
            <pre class="text-sm font-mono text-blue-300 bg-white/5 rounded-xl p-4 overflow-x-auto leading-relaxed"><code>import '@angular/localize/init';

// Tag a template literal:
const msg = $localize&#96;Hello World&#96;;

// Extract messages:
// ng extract-i18n --format=xlf2</code></pre>
          </div>
        </div>
        <div class="pt-2 border-t border-white/10 text-sm text-slate-400 leading-relaxed">
          💡 Run
          <code class="bg-white/10 px-1.5 py-0.5 rounded text-slate-300">ng extract-i18n</code>
          to generate <code class="bg-white/10 px-1.5 py-0.5 rounded text-slate-300">messages.xlf</code>,
          then <code class="bg-white/10 px-1.5 py-0.5 rounded text-slate-300">ng build --localize</code>
          to produce one bundle per locale.
        </div>
      </section>

    </div>
  `,
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #f8fafc;
      padding-bottom: 4rem;
    }
  `]
})
export class I18nDemoComponent {

  readonly localeKeys: LocaleKey[] = ['en', 'zh-Hant', 'fr'];
  readonly localeLabels = LOCALE_LABELS;

  currentLocale = signal<LocaleKey>('en');
  cartCount = signal(0);

  angularLocale = computed(() => LOCALE_LABELS[this.currentLocale()].angularLocale);

  readonly workflowSteps = [
    { key: 'step1', titleKey: 'i18n.xliff.step1.title', descKey: 'i18n.xliff.step1.desc', code: 'i18n="@@my.id"',        bgColor: '#ede9fe', color: '#7c3aed' },
    { key: 'step2', titleKey: 'i18n.xliff.step2.title', descKey: 'i18n.xliff.step2.desc', code: 'ng extract-i18n',        bgColor: '#dbeafe', color: '#1d4ed8' },
    { key: 'step3', titleKey: 'i18n.xliff.step3.title', descKey: 'i18n.xliff.step3.desc', code: 'messages.*.xlf',         bgColor: '#dcfce7', color: '#16a34a' },
    { key: 'step4', titleKey: 'i18n.xliff.step4.title', descKey: 'i18n.xliff.step4.desc', code: 'ng build --localize',    bgColor: '#fef3c7', color: '#d97706' },
  ];

  private datePipe    = inject(DatePipe);
  private decimalPipe = inject(DecimalPipe);
  private currencyPipe = inject(CurrencyPipe);
  private percentPipe = inject(PercentPipe);

  readonly today = new Date();

  formattedDate = computed(() =>
    this.datePipe.transform(this.today, 'fullDate', undefined, this.angularLocale()) ?? ''
  );

  formattedNumber = computed(() =>
    this.decimalPipe.transform(1234567.89, '1.2-2', this.angularLocale()) ?? ''
  );

  formattedCurrency = computed(() =>
    this.currencyPipe.transform(99.99, 'USD', 'symbol', undefined, this.angularLocale()) ?? ''
  );

  formattedPercent = computed(() =>
    this.percentPipe.transform(0.754, '1.0-1', this.angularLocale()) ?? ''
  );

  cartMessage = computed(() => {
    const count = this.cartCount();
    const msgs = TRANSLATIONS[this.currentLocale()];
    if (count === 0) return msgs['i18n.items.zero'];
    if (count === 1) return msgs['i18n.items.one'];
    return (msgs['i18n.items.other'] ?? '').replace('{count}', String(count));
  });



  t(key: string): string {
    return TRANSLATIONS[this.currentLocale()][key] ?? key;
  }

  switchLocale(locale: LocaleKey): void {
    this.currentLocale.set(locale);
  }

  addItem(): void {
    this.cartCount.update(c => c + 1);
  }

  removeItem(): void {
    this.cartCount.update(c => Math.max(0, c - 1));
  }
}
