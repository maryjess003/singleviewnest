import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../apiservice';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-product',
  
  templateUrl: './product.html',
  styleUrl: './product.css',
  imports: [RouterLink, CommonModule],
})
export class Product implements OnInit {

  product:any[]=[];

  constructor(private apiservice:Apiservice){}

  
  ngOnInit(){
    this.apiservice.getProduct().subscribe({
      next: (data:any) => {
        console.log('Products loaded:', data);
        this.product = data;
      },
      error: (err:any) => {
        console.error('Error loading products:', err);
      }
    });

}
}
