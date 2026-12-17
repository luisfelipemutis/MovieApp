import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { PeliculasService } from '../../services/peliculas.service';
import { Movie } from '../../interfaces/cartelera-response';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy{

  // arreglo de peliculas para el scroll infinito.
  public movies: Movie[] = [];

  // Crea arreglo de peliculas.
  public movieSlideshow: Movie[]=[]

  // decorador - escuchar el objeto window identificar cuando llegue al final del scroll
  @HostListener('window:scroll', ['$event'])
  onScroll() {
    // constantes para saber la posición del scroll
    const pos = (document.documentElement.scrollTop || document.body.scrollTop) + 1300;
    const max = (document.documentElement.scrollHeight || document.body.scrollHeight);
    if (pos > max) {

      if(this.peliculasService.cargando){return;}

      this.peliculasService.getCartelera().subscribe(movies=> {
        this.movies.push(...movies);
      });
    }
  }

  //Injecta el servicio.
  constructor(private peliculasService: PeliculasService) { }

  ngOnInit(): void {

    this.peliculasService.getCartelera().subscribe(movies => {
      //console.log(resp);
      this.movies = movies;
      this.movieSlideshow = movies;
    });

  }

  ngOnDestroy(): void {
    // se ejecuta cuando el componente es destruido ejemplo cuando se navega a otra ruta.
    this.peliculasService.resetCarteleraPage();
  }

}
