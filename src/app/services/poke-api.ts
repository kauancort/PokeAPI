import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PokeAPI {

  private apiUrl =  'https://pokeapi.co/api/v2/pokemon?limit=135&offset=251'

  constructor(private http: HttpClient) {}

  getPokemons(): Observable<any> {

    return this.http.get(this.apiUrl)

  }

  getImage(id: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }

  getPokemonDetails(id: number) {
    return this.http.get<any>(
      `https://pokeapi.co/api/v2/pokemon/${id}`
    );
  }

  getPokemonSpecies(id: number) {
    return this.http.get<any>(
      `https://pokeapi.co/api/v2/pokemon-species/${id}`
    );
  }



}
