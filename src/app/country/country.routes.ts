import { Routes } from '@angular/router';
import { ByCapitalPageComponent } from './pages/by-capital-page.component/by-capital-page.component';
import { CountryLayoutComponent } from './layouts/country-layout.component/country-layout.component';
import { ByCountryComponent } from './pages/by-country.component/by-country.component';
import { ByRegionComponent } from './pages/by-region.component/by-region.component';
import { CountryPage } from './pages/country-page/country-page';

export const countryRoutes: Routes = [
     {
        path: '',
        component: CountryLayoutComponent,
        children:[
            {
                path:'by-capital',
                component:ByCapitalPageComponent
            },
            {
                path:'by-country',
                component:ByCountryComponent
            },
            {
                path:'by-region',
                component:ByRegionComponent
            },
            {
                path:'by/:code',
                component:CountryPage
            },
            {
                path:'**',
                redirectTo:'by-capital'
            }
        ]
     }
        
];


export default countryRoutes;
