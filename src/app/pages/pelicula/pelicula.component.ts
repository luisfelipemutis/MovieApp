import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PeliculasService } from '../../services/peliculas.service';
import { MovieResponse } from '../../interfaces/movie-response';
import { Location } from '@angular/common';
import { Cast } from 'src/app/interfaces/credits-responde';
import { combineLatest } from 'rxjs';

@Component({
  selector: 'app-pelicula',
  templateUrl: './pelicula.component.html',
  styleUrls: ['./pelicula.component.css']
})
export class PeliculaComponent implements OnInit {

  public pelicula: MovieResponse | any;
  public cast: Cast[] = [];

  constructor(private activatedRoute: ActivatedRoute,
    private PeliculasService: PeliculasService,
    private location: Location,
    private router: Router) { }

  ngOnInit(): void {

    const { id } = this.activatedRoute.snapshot.params;

    // para combinar observables. evitar que las peticiones cargen 1 y después la otra.
    combineLatest([
      this.PeliculasService.getPeliculaDetalle(id),
      this.PeliculasService.getCast(id)

      // se realiza la destructuracion de arreglos.
    ]).subscribe( ([pelicula, cast]) => {
      
      if (!pelicula) {
        this.router.navigateByUrl('/home')
        return;
      }
      this.pelicula = pelicula;
      //valida si tiene imagen el casting si no no se muestra.
      this.cast = cast.filter(actor => actor.profile_path != null);
    });
  }

  onRegresar() {
    this.location.back();
  }

}
