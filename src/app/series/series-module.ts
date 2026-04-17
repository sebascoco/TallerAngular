import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { SeriesListComponent } from './series-list/series-list';

@NgModule({
  declarations: [SeriesListComponent],
  imports: [CommonModule, HttpClientModule],
  exports: [SeriesListComponent]
})
export class SeriesModule {}
