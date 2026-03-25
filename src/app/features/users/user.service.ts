import { Injectable, signal } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Using Angular Signals to hold our list of users
  private usersSignal = signal<User[]>([]);
  public readonly users = this.usersSignal.asReadonly();
  
  private loadingSignal = signal<boolean>(false);
  public readonly loading = this.loadingSignal.asReadonly();

  constructor() { }

  // Simulate an API call to load users
  loadUsers(): void {
    if (this.usersSignal().length > 0) return; // Already loaded

    this.loadingSignal.set(true);
    setTimeout(() => {
      const mockUsers: User[] = [
        { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
        { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'Editor' },
        { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', role: 'Viewer' },
        { id: 4, name: 'Diana Evans', email: 'diana@example.com', role: 'Viewer' },
      ];
      this.usersSignal.set(mockUsers);
      this.loadingSignal.set(false);
    }, 1000);
  }
}
