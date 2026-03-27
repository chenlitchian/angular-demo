import { Component, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  ChartComponent,
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexTooltip,
  ApexStroke,
  ApexTitleSubtitle,
  ApexNonAxisChartSeries,
  ApexResponsive,
  ApexLegend,
  ApexFill,
  NgApexchartsModule
} from "ng-apexcharts";

export type ChartOptions = {
  series: ApexAxisChartSeries | ApexNonAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  dataLabels: ApexDataLabels;
  title: ApexTitleSubtitle;
  colors: string[];
  legend: ApexLegend;
  responsive: ApexResponsive[];
  fill: ApexFill;
  labels: any;
};

@Component({
  selector: 'app-apex-demo',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  template: `
    <div class="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
      <!-- Header -->
      <div class="relative overflow-hidden rounded-[3rem] bg-slate-900 p-12 text-white shadow-2xl">
        <div class="relative z-10">
          <div class="flex items-center gap-4 mb-4">
            <span class="px-4 py-1.5 bg-blue-500/20 border border-blue-400/30 rounded-full text-xs font-black uppercase tracking-widest text-blue-300">
              Interactive Data
            </span>
          </div>
          <h1 class="text-5xl font-black tracking-tight flex items-center gap-4">
            <span class="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/50">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path></svg>
            </span>
            Apex <span class="text-blue-400 italic font-serif">Charts</span>
          </h1>
          <p class="mt-4 text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">
            Beautiful, interactive visualizations built with <b>ApexCharts</b>. 
            Toggle data, hover for details, and explore modern dashboard aesthetics.
          </p>
        </div>
        <!-- Decorative background -->
        <div class="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <!-- Line/Area Chart -->
        <div class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500">
          <div class="flex items-center justify-between mb-8">
            <h2 class="text-xl font-bold text-slate-900">Engagement Trends</h2>
            <div class="flex gap-2">
              <span class="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase rounded-full tracking-widest">Real-time</span>
            </div>
          </div>
          <div id="line-chart">
            <apx-chart
              [series]="lineChartOptions.series"
              [chart]="lineChartOptions.chart"
              [xaxis]="lineChartOptions.xaxis"
              [stroke]="lineChartOptions.stroke"
              [dataLabels]="lineChartOptions.dataLabels"
              [tooltip]="lineChartOptions.tooltip"
              [colors]="lineChartOptions.colors"
            ></apx-chart>
          </div>
        </div>

        <!-- Donut Chart -->
        <div class="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500">
           <div class="flex items-center justify-between mb-8">
            <h2 class="text-xl font-bold text-slate-900">Device Distribution</h2>
            <span class="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase rounded-full tracking-widest">Analytics</span>
          </div>
          <div id="donut-chart" class="flex justify-center">
            <apx-chart
              [series]="donutChartOptions.series"
              [chart]="donutChartOptions.chart"
              [labels]="donutChartOptions.labels"
              [responsive]="donutChartOptions.responsive"
              [colors]="donutChartOptions.colors"
              [legend]="donutChartOptions.legend"
            ></apx-chart>
          </div>
        </div>

        <!-- Complex Area Chart -->
        <div class="lg:col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-500">
          <div class="flex items-center justify-between mb-8">
            <h2 class="text-xl font-bold text-slate-900">Revenue Analytics</h2>
            <div class="flex items-center gap-4">
               <span class="flex items-center gap-2 text-xs font-bold text-slate-500">
                 <span class="w-3 h-3 bg-blue-500 rounded-full"></span> Subscription
               </span>
               <span class="flex items-center gap-2 text-xs font-bold text-slate-500">
                 <span class="w-3 h-3 bg-indigo-600 rounded-full"></span> One-time
               </span>
            </div>
          </div>
          <div id="area-chart">
             <apx-chart
              [series]="areaChartOptions.series"
              [chart]="areaChartOptions.chart"
              [xaxis]="areaChartOptions.xaxis"
              [stroke]="areaChartOptions.stroke"
              [fill]="areaChartOptions.fill"
              [dataLabels]="areaChartOptions.dataLabels"
              [colors]="areaChartOptions.colors"
              [tooltip]="areaChartOptions.tooltip"
            ></apx-chart>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      padding-top: 2rem;
      padding-bottom: 4rem;
    }
  `]
})
export class ApexDemoComponent {
  @ViewChild("chart") chart!: ChartComponent;

  // Fully initialized objects to satisfy strict null checks
  public lineChartOptions: ChartOptions = this.getInitialOptions('line');
  public donutChartOptions: ChartOptions = this.getInitialOptions('donut');
  public areaChartOptions: ChartOptions = this.getInitialOptions('area');

  constructor() {
    this.initLineChart();
    this.initDonutChart();
    this.initAreaChart();
  }

  private getInitialOptions(type: any): ChartOptions {
    return {
      series: [],
      chart: { type: type, height: 350 },
      xaxis: { categories: [] },
      stroke: { curve: 'smooth' },
      tooltip: { enabled: true },
      dataLabels: { enabled: false },
      title: { text: '' },
      colors: ['#3b82f6'],
      legend: { show: true },
      responsive: [],
      fill: { opacity: 1 },
      labels: []
    };
  }

  private initLineChart() {
    this.lineChartOptions.series = [
      { name: "Visitors", data: [45, 52, 38, 24, 33, 26, 21, 20, 6, 8, 15, 10] },
      { name: "Page Views", data: [35, 41, 62, 42, 13, 18, 29, 37, 36, 51, 32, 35] }
    ];
    this.lineChartOptions.chart.toolbar = { show: false };
    this.lineChartOptions.colors = ["#3b82f6", "#6366f1"];
    this.lineChartOptions.xaxis.categories = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    this.lineChartOptions.stroke.width = 4;
  }

  private initDonutChart() {
    this.donutChartOptions.series = [44, 55, 13, 43];
    this.donutChartOptions.labels = ["Mobile", "Desktop", "Tablet", "Console"];
    this.donutChartOptions.colors = ["#3b82f6", "#6366f1", "#06b6d4", "#f59e0b"];
    this.donutChartOptions.legend.position = 'bottom';
  }

  private initAreaChart() {
    this.areaChartOptions.series = [
      { name: "Subscription", data: [31, 40, 28, 51, 42, 109, 100] },
      { name: "One-time", data: [11, 32, 45, 32, 34, 52, 41] }
    ];
    this.areaChartOptions.xaxis.type = 'datetime';
    this.areaChartOptions.xaxis.categories = [
       "2026-03-18T00:00:00.000Z", "2026-03-18T01:30:00.000Z", "2026-03-18T02:30:00.000Z",
       "2026-03-18T03:30:00.000Z", "2026-03-18T04:30:00.000Z", "2026-03-18T05:30:00.000Z",
       "2026-03-18T06:30:00.000Z"
    ];
    this.areaChartOptions.colors = ["#3b82f6", "#4f46e5"];
    this.areaChartOptions.fill = {
      type: "gradient",
      gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.1, stops: [0, 90, 100] }
    };
  }
}
