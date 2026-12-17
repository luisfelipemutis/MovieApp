import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Movie } from 'src/app/interfaces/cartelera-response';

@Component({
  selector: 'app-peliculas-poster-grid',
  templateUrl: './peliculas-poster-grid.component.html',
  styleUrls: ['./peliculas-poster-grid.component.css']
})
export class PeliculasPosterGridComponent implements OnInit {

  //define input para recibir un dato del componente padre
  @Input() movies: Movie[]=[]; 

  // se importa router
  constructor(private router: Router) { }

  ngOnInit(): void {    
  }

  onMovieClick(movie: Movie){
    // se navega a la pagina de detalle de pelicula.
    this.router.navigate(['/pelicula', movie.id]);
  }


}
