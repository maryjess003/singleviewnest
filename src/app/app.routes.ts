import { Routes } from '@angular/router';

import { Product } from './UI/product/product';
import { Contact } from './UI/contact/contact';
import { Notifications } from './UI/notifications/notifications';
import { Home } from './UI/home/home';
import { Wishlist } from './UI/wishlist/wishlist';
import { Orders } from './UI/orders/orders';
import { Address } from './UI/address/address';
import { Footer } from './UI/footer/footer';
import { Cart } from './UI/cart/cart';
import { Singleviewpage } from './UI/singleview/singleview';



export const routes: Routes = [
  { path: '', component: Home },
  { path: 'home', component: Home },
  { path: 'product', component: Product },
  { path: 'singleproduct/:id', component: Singleviewpage },
  { path: 'notifications', component: Notifications },
  { path: 'contact', component: Contact },
  { path: 'wishlist', component: Wishlist },
  { path: 'orders', component: Orders },
  { path: 'address', component: Address },
  { path: 'footer', component: Footer },   
  { path: 'cart', component: Cart },
  { path: '**', redirectTo: '' }          
];
