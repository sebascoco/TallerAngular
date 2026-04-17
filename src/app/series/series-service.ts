import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Serie } from './serie';

type SerieDto = {
  id: number;
  name: string;
  channel: string;
  seasons: number;
  description: string;
  webpage: string;
  poster: string;
};

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'series.json';

  getSeries(): Observable<Serie[]> {
    return this.http
      .get<SerieDto[]>(this.apiUrl)
      .pipe(map((series) => series.map((item) => this.toSerie(item))));
  }

  private toSerie(data: SerieDto): Serie {
    return new Serie(
      data.id,
      data.name,
      data.channel,
      data.seasons,
      data.description,
      data.webpage,
      data.poster
    );
  }
}
