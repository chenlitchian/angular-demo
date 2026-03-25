import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from './user.service';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  template: `
    <div class="max-w-5xl mx-auto px-4 py-12">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-6">
        <div>
          <h2 class="text-3xl font-bold text-slate-900 tracking-tight mb-2">User Directory</h2>
          <p class="text-lg text-slate-600">Manage your team members and their roles in real-time.</p>
        </div>
        
        <button 
          (click)="loadData()" 
          [disabled]="userService.loading()"
          class="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-sm active:scale-95"
        >
          @if (userService.loading()) {
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
            Processing...
          } @else {
            <svg class="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            Load Users
          }
        </button>
      </div>

      @if (userService.users().length > 0) {
        <div class="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-white">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200">
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Name</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Email</th>
                <th class="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              @for (user of userService.users(); track user.id) {
                <tr class="hover:bg-slate-50/50 transition-colors">
                  <td class="px-6 py-4 text-sm font-medium text-slate-400">#{{ user.id }}</td>
                  <td class="px-6 py-4 text-sm font-bold text-slate-900">{{ user.name }}</td>
                  <td class="px-6 py-4 text-sm text-slate-600 font-medium">{{ user.email }}</td>
                  <td class="px-6 py-4">
                    <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100 uppercase tracking-wide">
                      {{ user.role }}
                    </span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      } @else if (!userService.loading()) {
        <div class="flex flex-col items-center justify-center py-20 px-4 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50 text-center">
          <div class="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
          </div>
          <h3 class="text-xl font-bold text-slate-900 mb-1">No users found</h3>
          <p class="text-slate-500 max-w-xs">The directory is currently empty. Click the button above to fetch the latest members.</p>
        </div>
      }
    </div>
  `,
  styles: ``
})
export class UserListComponent implements OnInit {
  constructor(public userService: UserService) {}

  ngOnInit(): void {
    // Optionally load data on component init
    // this.loadData();
  }

  loadData(): void {
    this.userService.loadUsers();
  }
}
