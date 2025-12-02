import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductComponent } from './PRODUCTS/product/product.component';
import { LoginComponent } from './LOGIN/login/login.component';
import { DashboardComponent } from './DASHBOARD/dashboard/dashboard.component';
import { AttributeComponent } from './SETTING/attribute/attribute.component';
import { ViewProductsComponent } from './PRODUCTS/view-products/view-products.component';

import { AddUsersComponent } from './SETTING/add-users/add-users.component';
import { UsersComponent } from './SETTING/users/users.component';
import { QueriesComponent } from './SETTING/queries/queries.component';
import { BlogsComponent } from './SETTING/blogs/blogs.component';
import { ViewblogsComponent } from './SETTING/viewblogs/viewblogs.component';
import { EditblogsComponent } from './SETTING/editblogs/editblogs.component';
import { MainComponent } from './META/main/main.component';
import { RatingComponent } from './SETTING/rating/rating.component';


import { makeBindingParser } from '@angular/compiler';
import { EditProductComponent } from './PRODUCTS/edit-product/edit-product.component';
import { ViewSingleProductComponent } from './PRODUCTS/view-single-product/view-single-product.component';
import { MailLogsComponent } from './SETTING/mail-logs/mail-logs.component';
import { AuthGuard } from './auth.guard';
import { ActivityLogsComponent } from './SETTING/activity-logs/activity-logs.component';
import { RolesAndPermissionsComponent } from './SETTING/roles-and-permissions/roles-and-permissions/roles-and-permissions.component';
import { RolesComponent } from './SETTING/roles/roles/roles.component';
import { ListOrdersComponent } from './ORDERS/list-orders/list-orders.component'; 
import { FreightCalculatorComponent } from './SETTING/freight-calculator/freight-calculator/freight-calculator.component';
import { DownloadDocumentsComponent } from './SETTING/download-documents/download-documents.component';


const protectedRoutes: Routes = [
  // only authenticated users can access these routes
  { path: 'dashboard', component: DashboardComponent, canActivate:[AuthGuard] },
  { path: 'activity-logs', component: ActivityLogsComponent, canActivate:[AuthGuard] },
  { path: 'mail-logs', component: MailLogsComponent, canActivate:[AuthGuard] },
  { path: 'metapages', component: MainComponent, canActivate:[AuthGuard] },
  { path: 'rating', component: RatingComponent, canActivate:[AuthGuard] },
  
  // Companies - "registeration" module
  { path: 'products', component: ProductComponent, canActivate:[AuthGuard], data: { module: 'registeration', action: 'Create' } },
  { path: 'viewproduct', component: ViewProductsComponent, canActivate:[AuthGuard], data: { module: 'registeration', action: 'View' } },
  { path: 'viewsingleproduct/:id', component: ViewSingleProductComponent, canActivate:[AuthGuard] , data: { module: 'registeration', action: 'View' } },
  { path: 'users', component: UsersComponent, canActivate:[AuthGuard], data: { module: 'registeration', action: 'View' } },
  { path: 'edit-product/:id', component: EditProductComponent, canActivate:[AuthGuard], data: { module: 'registeration', action: 'Update' } },

  { path: 'orders', component:  ListOrdersComponent, canActivate:[AuthGuard], data: { module: 'Orders', action: 'View' } },

  { path: 'attribute', component: AttributeComponent, canActivate:[AuthGuard] },
  { path: 'queries', component: QueriesComponent, canActivate:[AuthGuard] },
  { path: 'blogs', component: BlogsComponent, canActivate:[AuthGuard] },
  { path: 'viewblogs', component: ViewblogsComponent, canActivate:[AuthGuard] },
  { path: 'editblogs/:id', component: EditblogsComponent, canActivate:[AuthGuard] },
  { path: 'freight-calculator', component: FreightCalculatorComponent, canActivate:[AuthGuard] },

  // only admin || subadmin can access these routes
  { path: 'admin-users', component: AddUsersComponent, canActivate:[AuthGuard], data: { module: 'AdminUsers', action: 'View' } },
  { path: 'permissions', component: RolesAndPermissionsComponent, canActivate:[AuthGuard], data: { only_admin: true } },
  { path: 'roles', component: RolesComponent, canActivate:[AuthGuard], data: { only_admin: true } },

  { path: 'download-documents', component: DownloadDocumentsComponent, canActivate:[AuthGuard] },

]

const publicRoutes: Routes = [
  { path: '', component: LoginComponent },
]

const allRoutes: Routes = [
  ...publicRoutes,
  ...protectedRoutes,
  { path: '**', redirectTo: '' }
]

@NgModule({
  // imports: [RouterModule.forRoot(routes,{ useHash: true })],
  imports: [RouterModule.forRoot(allRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
export const ArrayOfComponents = [ProductComponent, LoginComponent, DashboardComponent, AttributeComponent, ViewProductsComponent, EditProductComponent,
  AddUsersComponent, BlogsComponent, ViewblogsComponent, EditblogsComponent, MainComponent, RatingComponent, ListOrdersComponent
]
