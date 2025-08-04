// src/app/cep/lista-cep/lista-cep.component.ts
import { Component, OnInit } from '@angular/core';
import { CepItem } from 'src/app/models/Cep-item.model';
import { CepService } from 'src/app/service/cep/cep.service';

@Component({
  selector: 'app-lista-cep',
  templateUrl: './lista-cep.component.html',
  styleUrls: ['./lista-cep.component.scss']
})
export class ListaCepComponent implements OnInit {
  // Define as colunas que serão exibidas na tabela
  displayedColumns: string[] = ['cep', 'endereco', 'dataBusca', 'acoes'];
  // A fonte de dados que a tabela usará
  dataSource: CepItem[] = [];

  constructor(private cepService: CepService) { }

  ngOnInit(): void {
    // Inscreve-se na lista de CEPs do serviço para receber atualizações
    this.cepService.cepList$.subscribe(list => {
      this.dataSource = list;
    });
  }

  // Remove um item da lista chamando o método do serviço
  removerItem(index: number): void {
    this.cepService.removerBusca(index);
  }
}