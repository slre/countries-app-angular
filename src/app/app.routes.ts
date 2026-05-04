import { Routes } from '@angular/router';
import { HomePageComponent } from './shared/pages/home-page.component/home-page.component';
import { CountryLayoutComponent } from './country/layouts/country-layout.component/country-layout.component';
import { ByCapitalPageComponent } from './country/pages/by-capital-page.component/by-capital-page.component';

export const routes: Routes = [
    {
    path: '',
    component: HomePageComponent,
  },

  {
    path: 'country',
    loadChildren: () => import('./country/country.routes'), //.then(m => m.countryRoutes)
  },

  {
    path: '**',
    redirectTo: '',
  },
    
];
