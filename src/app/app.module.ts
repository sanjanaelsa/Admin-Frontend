import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule, DatePipe } from '@angular/common';
import { provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";

import { SharedService } from "./shared.service";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { DashboardComponent } from './DASHBOARD/dashboard/dashboard.component';
import { HeaderComponent } from './HEADER/header/header.component';
import { FooterComponent } from './FOOTER/footer/footer.component';
import { SidebarComponent } from './SIDEBAR/sidebar/sidebar.component';

import { ProductComponent } from './PRODUCTS/product/product.component';
import { LoginComponent } from './LOGIN/login/login.component';
import { AttributeComponent } from './SETTING/attribute/attribute.component';
import { ViewProductsComponent } from './PRODUCTS/view-products/view-products.component';
import { AddUsersComponent } from './SETTING/add-users/add-users.component';
import { CKEditorModule } from 'ng2-ckeditor';
import { CommasplitPipe } from './PIPES/commasplit.pipe';
// import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown'; // Removed - incompatible with Angular 20
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ControlMessagesComponent } from './PIPES/control-message.component';
import { AlertModule } from './_alert';
// import { ModalModule } from 'ngb-modal'; // Removed - incompatible with Angular 20

import { UsersComponent } from './SETTING/users/users.component';
import { QueriesComponent } from './SETTING/queries/queries.component';

import { BlogsComponent } from './SETTING/blogs/blogs.component';
import { ViewblogsComponent } from './SETTING/viewblogs/viewblogs.component';
import { EditblogsComponent } from './SETTING/editblogs/editblogs.component';
import { NgxPaginationModule } from 'ngx-pagination';
// import { Ng2SearchPipeModule } from 'ng2-search-filter'; // Removed - incompatible with Angular 20
import { MainComponent } from './META/main/main.component';

import { SearchByNamePipe } from './PIPES/search-by-name.pipe';
import { RatingComponent } from './SETTING/rating/rating.component';
import { EditProductComponent } from './PRODUCTS/edit-product/edit-product.component';
import { ViewSingleProductComponent } from './PRODUCTS/view-single-product/view-single-product.component';
import { MailLogsComponent } from './SETTING/mail-logs/mail-logs.component';
import { ActivityLogsComponent } from './SETTING/activity-logs/activity-logs.component';


// import { AgmCoreModule } from '@agm/core'; // Removed - incompatible with Angular 20
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './INTERCEPTORS/auth/auth.interceptor';
import { RolesAndPermissionsComponent } from './SETTING/roles-and-permissions/roles-and-permissions/roles-and-permissions.component';
import { RolesComponent } from './SETTING/roles/roles/roles.component';
import { CatagoriesComponent } from './SETTING/catagories/catagories.component';
import { ModuleMapperPipe } from './PIPES/module-mapper.pipe';
import { YearComponent } from './SETTING/year/year.component';
import { ListOrdersComponent } from './ORDERS/list-orders/list-orders.component';

//PrimeNG
import { providePrimeNG } from 'primeng/config';
import Lara from '@primeuix/themes/lara';
import { PanelMenuModule } from 'primeng/panelmenu';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { SelectModule } from 'primeng/select';
import { definePreset } from '@primeuix/themes';
import { DrawerModule } from 'primeng/drawer';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { ToastModule } from 'primeng/toast';
import { FreightCalculatorComponent } from './SETTING/freight-calculator/freight-calculator/freight-calculator.component';
import { DownloadDocumentsComponent } from './SETTING/download-documents/download-documents.component';

@NgModule({ declarations: [
        AppComponent,
        DashboardComponent,
        HeaderComponent,
        FooterComponent,
        SidebarComponent,
        ProductComponent,
        LoginComponent,
        AttributeComponent,
        ViewProductsComponent,
        EditProductComponent,
        AddUsersComponent,
        CommasplitPipe,
        ControlMessagesComponent,
        UsersComponent,
        QueriesComponent,
        BlogsComponent,
        ViewblogsComponent,
        EditblogsComponent,
        MainComponent,
        SearchByNamePipe,
        RatingComponent,
        ViewSingleProductComponent,
        MailLogsComponent,
        ActivityLogsComponent,
        RolesAndPermissionsComponent,
        RolesComponent,
        CatagoriesComponent,
        ModuleMapperPipe,
        YearComponent,
        ListOrdersComponent,
        FreightCalculatorComponent,
    ],
    imports: [
        BrowserModule,
        CommonModule,
        AppRoutingModule,
        RouterModule,
        CKEditorModule,
        FormsModule,
        ReactiveFormsModule,
        PanelMenuModule,
        TableModule,
        InputTextModule,
        DialogModule,
        ButtonModule,
        CheckboxModule,
        SelectModule,
        DrawerModule,
        ToggleButtonModule,
        ToastModule,
        DownloadDocumentsComponent,
        // ModalModule, // Removed - incompatible with Angular 20
        // NgMultiSelectDropDownModule.forRoot(), // Removed - incompatible with Angular 20
        BrowserAnimationsModule,
        AlertModule,
        NgxPaginationModule,
        // Ng2SearchPipeModule, // Removed - incompatible with Angular 20
        // AgmCoreModule.forRoot({ // Removed - incompatible with Angular 20
        //     apiKey: 'AIzaSyDDpypJ_7kjLL_EJ5VV4LDfJVbJFK3MZwM'
        // })
    ],
    providers: [
        SharedService,
        DatePipe,
        {
            provide: HTTP_INTERCEPTORS,
            useClass: AuthInterceptor,
            multi: true
        },
        provideHttpClient(withInterceptorsFromDi()),
        providePrimeNG({
            theme: {
                preset: definePreset(Lara, {
                    semantic: {
                        primary: {
                            50: 'var(--primary-50)',
                            100: 'var(--primary-100)',
                            200: 'var(--primary-200)',
                            300: 'var(--primary-300)',
                            400: 'var(--primary-400)',
                            500: 'var(--primary-500)',
                            600: 'var(--primary-600)',
                            700: 'var(--primary-700)',
                            800: 'var(--primary-800)',
                            900: 'var(--primary-900)',
                            950: 'var(--primary-950)'
                        }
                    }
                }),
                options: {
                    darkModeSelector: 'light',
                }
            }
        })
    ],
    bootstrap: [AppComponent],
    schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule { }
