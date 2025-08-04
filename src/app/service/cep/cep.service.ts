// src/app/cep/cep.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar'; // Importe o MatSnackBar

// Interface para a resposta da API do ViaCEP
export interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

// Interface para definir a estrutura de cada item da lista
export interface CepItem {
  cep: string;
  endereco: string;
  dataBusca: Date;
}

@Injectable({
  providedIn: 'root'
})
export class CepService {
  private cepListSubject = new BehaviorSubject<CepItem[]>([]);
  cepList$ = this.cepListSubject.asObservable();
  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  isLoading$ = this.isLoadingSubject.asObservable();

  // Injetamos o HttpClient e o MatSnackBar no construtor
  constructor(private http: HttpClient, private snackBar: MatSnackBar) { }

  // Método que faz a requisição à API e adiciona o resultado à lista
  buscarCep(cep: string): void {
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    this.isLoadingSubject.next(true);

    this.http.get<ViaCepResponse>(url).subscribe({
      next: (response) => {
        if (response.erro) {
          // Substituímos o alert por um MatSnackBar
          this.snackBar.open('CEP não encontrado!', 'Fechar', {
            duration: 5000,
            panelClass: ['warning-snackbar'] // Classe para estilizar o toast de aviso
          });
          return;
        }

        const enderecoCompleto = `${response.logradouro}, ${response.bairro} - ${response.localidade}/${response.uf}`;

        const novoItem: CepItem = {
          cep: response.cep,
          endereco: enderecoCompleto,
          dataBusca: new Date()
        };

        this.adicionarBusca(novoItem);
        this.isLoadingSubject.next(false);
      },
      error: (err) => {
        console.error('Erro ao buscar o CEP:', err);
        this.snackBar.open('Erro ao buscar o CEP. Por favor, tente novamente.', 'Fechar', {
          duration: 5000,
          panelClass: ['error-snackbar']

        });
        this.isLoadingSubject.next(false);
      }
    });
  }

  private adicionarBusca(item: CepItem): void {
    const currentList = this.cepListSubject.value;
    const updatedList = [item, ...currentList];
    this.cepListSubject.next(updatedList);
  }

  removerBusca(index: number): void {
    const currentList = this.cepListSubject.value;
    const updatedList = currentList.filter((_, i) => i !== index);
    this.cepListSubject.next(updatedList);
  }
}