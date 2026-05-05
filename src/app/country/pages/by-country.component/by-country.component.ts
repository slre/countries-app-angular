import { Component } from '@angular/core';
import { SearchInputComponent } from "../../components/search-input.component/search-input.component";
import { CountryListComponent } from "../../components/country-list.component/country-list.component";

@Component({
  selector: 'by-country.component',
  imports: [SearchInputComponent, CountryListComponent],
  templateUrl: './by-country.component.html',
  styleUrl: './by-country.component.css',
})
export class ByCountryComponent { }
