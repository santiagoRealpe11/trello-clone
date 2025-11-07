import { Component, inject, OnInit } from '@angular/core';
import { CdkTableModule } from '@angular/cdk/table';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../models/products.model';
import { DataSourceProduct } from './data-source';
import { Navbar } from '../../components/navbar/navbar';
import { Btn } from '../../components/btn/btn';
import { debounceTime } from 'rxjs';
@Component({
  selector: 'app-table',
  imports: [Navbar, CdkTableModule, Btn, ReactiveFormsModule],
  templateUrl: './table.html',
})
export class Table implements OnInit {
  dataSource = new DataSourceProduct();
  columns: string[] = ['id', 'title', 'price', 'cover', 'actions']; // ← Corregido
  total = 0;
  input = new FormControl('', { nonNullable: true });
  private http = inject(HttpClient);
  ngOnInit(): void {
    this.http.get<Product[]>('https://api.escuelajs.co/api/v1/products').subscribe((data) => {
      this.dataSource.init(data);
      this.total = this.dataSource.getTotal();
    });
    this.input.valueChanges.pipe(debounceTime(300)).subscribe((value) => {
      this.dataSource.find(value);
    });
  }

  update(product: Product) {
    this.dataSource.update(product.id, { price: 20 });
  }
}
