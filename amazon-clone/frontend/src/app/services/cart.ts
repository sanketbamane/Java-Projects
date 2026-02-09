import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = '/api/cart';
  private userId = 1;
  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  constructor(private http: HttpClient) {
    this.refreshCart();
  }

  getCart(): Observable<CartItem[]> {
    return this.cartSubject.asObservable();
  }

  private refreshCart() {
    this.http.get<CartItem[]>(`${this.apiUrl}/${this.userId}`).subscribe(items => {
      console.log('CartService: Refreshed cart items:', items);
      this.cartSubject.next(items);
    });
  }

  addToCart(productId: number, quantity: number): Observable<CartItem> {
    console.log('CartService: Adding to cart', productId, quantity);
    return this.http.post<CartItem>(`${this.apiUrl}/${this.userId}/add`, { productId, quantity }).pipe(
      tap(() => {
        console.log('CartService: Added to cart, reinforcing refresh');
        this.refreshCart();
      })
    );
  }

  removeFromCart(cartItemId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${this.userId}/remove/${cartItemId}`).pipe(
      tap(() => this.refreshCart())
    );
  }
}
