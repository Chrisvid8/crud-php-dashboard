import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Item {
  id?: number;
  name: string;
  description: string;
  price: number;
  created_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  private apiUrl = 'http://localhost/crud-backend/public/api.php';

  constructor(private http: HttpClient) { }

  getItems(): Observable<Item[]> {
    return this.http.get<Item[]>(this.apiUrl);
  }

  getItem(id: number): Observable<Item> {
    return this.http.get<Item>(`${this.apiUrl}?id=${id}`);
  }

  createItem(item: Item): Observable<any> {
    return this.http.post(this.apiUrl, item);
  }

  updateItem(id: number, item: Item): Observable<any> {
    return this.http.put(`${this.apiUrl}?id=${id}`, item);
  }

  deleteItem(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}?id=${id}`);
  }
}