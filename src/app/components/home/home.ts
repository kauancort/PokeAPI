import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PokeAPI } from '../../services/poke-api';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  constructor(private pokemonService: PokeAPI, private cd: ChangeDetectorRef) {}

  atual = 0;
  pokemons: any[] = [];
  pokemonAtual: any = null;
  carregando = false;

  proximoPokemon(): void {
    if (this.atual < this.pokemons.length - 1) {
      this.atual++;
      this.carregarPokemonAtual();
    }
  }

  anteriorPokemon(): void {
    if (this.atual > 0) {
      this.atual--;
      this.carregarPokemonAtual();
    }
  }

  ngOnInit(): void {
    this.buscarPokemons();
  }

  buscarPokemons(): void {
    this.pokemonService.getPokemons().subscribe({
      next: (response) => {
        this.pokemons = response.results.map((pokemon: any) => {
          const id = pokemon.url.split('/').filter(Boolean).pop();

          return { ...pokemon, id, image: this.pokemonService.getImage(id) };
        });

        this.carregarPokemonAtual();
      },
      error: (err) => console.error(err),
    });
  }

  carregarPokemonAtual(): void {
    
    const base = this.pokemons[this.atual];
    this.carregando = true;
    this.pokemonAtual = null;
    this.cd.detectChanges();

    forkJoin({
      detalhes: this.pokemonService.getPokemonDetails(Number(base.id)),
      species: this.pokemonService.getPokemonSpecies(Number(base.id)),
    }).subscribe({
      next: ({ detalhes, species }) => {
        const flavor = species.flavor_text_entries.find(
          (e: any) => e.language.name === 'en'
        );
        this.pokemonAtual = {
          ...base,
          detalhes,
          descricao: flavor?.flavor_text.replace(/\f/g, ' ') ?? 'Descrição não encontrada',
        };
        this.carregando = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.carregando = false;
      },
    });
  }
}
