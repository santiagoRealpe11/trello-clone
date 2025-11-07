import { Component, inject, OnInit } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { HttpClient } from '@angular/common/http';
import { ScrollingModule } from '@angular/cdk/scrolling';
interface Product {
  id: string;
  title: string;
  price: number;
  images: string;
}

@Component({
  selector: 'app-scroll',
  imports: [Navbar, ScrollingModule],
  templateUrl: './scroll.html',
})
export class Scroll {
  private http = inject(HttpClient);
  products: Product[] = [];
  ngOnInit() {
    this.http.get<Product[]>(`https://api.escuelajs.co/api/v1/products`).subscribe((data) => {
      this.products = data;
    });
  }
}
