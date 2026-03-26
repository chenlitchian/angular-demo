import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SymbolDetails {
  symbol: string;
  base_currency: string;
  quote_currency: string;
  tick_size: number;
  quote_increment: number;
  min_order_size: string;
  status: string;
  wrap_enabled: boolean;
  product_type: string;
  contract_type?: string;
  contract_price_currency?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private http = inject(HttpClient);
  private baseUrl = 'https://api.gemini.com/v1';

  getSymbols(): Observable<string[]> {
    return this.http.get<string[]>(`${this.baseUrl}/symbols`);
  }

  getSymbolDetails(symbol: string): Observable<SymbolDetails> {
    return this.http.get<SymbolDetails>(`${this.baseUrl}/symbols/details/${symbol}`);
  }
}
