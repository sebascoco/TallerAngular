import { ChangeDetectionStrategy, Component, computed, OnInit, signal } from '@angular/core';
import { Serie } from '../serie';
import { SeriesService } from '../series-service';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.html',
  styleUrl: './series-list.css',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SeriesListComponent implements OnInit {
  readonly series = signal<Serie[]>([]);
  readonly selectedSerie = signal<Serie | null>(null);
  readonly averageSeasons = computed(() => {
    const currentSeries = this.series();
    if (currentSeries.length === 0) {
      return 0;
    }

    const totalSeasons = currentSeries.reduce((sum, currentSerie) => sum + currentSerie.seasons, 0);
    return totalSeasons / currentSeries.length;
  });

  constructor(private readonly seriesService: SeriesService) {}

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe((series) => {
      this.series.set(series);
      this.selectedSerie.set(series.length > 0 ? series[0] : null);
    });
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie.set(serie);
  }
}
