import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Apiservice } from '../../apiservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-singleviewpage',
  imports: [CommonModule],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleviewpage implements OnInit {

  singleproduct:any;
  constructor(private route:ActivatedRoute,private apiservice:Apiservice){}


  ngOnInit(){

    const productid = Number(this.route.snapshot.paramMap.get('id'));
    console.log('Product ID:', productid);

    if(productid && productid !== 0){

      this.apiservice.getSingleProduct(productid).subscribe({
        next: (data:any)=>{
          console.log('Product data:', data);
          this.singleproduct = data;
        },
        error: (err:any) => {
          console.error('Error fetching product:', err);
        }
      });

    }


  }

  

}
