// src/app/cep/busca-cep/busca-cep.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { CepService } from 'src/app/service/cep/cep.service';

@Component({
  selector: 'app-busca-cep',
  templateUrl: './busca-cep.component.html',
  styleUrls: ['./busca-cep.component.scss']
})
export class BuscaCepComponent implements OnInit {
  cepForm!: FormGroup<{ cep: FormControl<string | null> }>;

  constructor(private fb: FormBuilder, private cepService: CepService) { } // Injete o serviço

  ngOnInit(): void {
    this.cepForm = this.fb.group({
      cep: this.fb.control<string | null>('', {
        validators: [
          Validators.required,
          Validators.pattern('^[0-9]{5}-[0-9]{3}$')
        ]
      })
    });
  }

  buscarCep(): void {
    if (this.cepForm.valid) {
      const cepValue = this.cepForm.value.cep as string;
      this.cepService.buscarCep(cepValue.replace('-', '')); // Chama o serviço sem o traço

      // Limpar o formulário após a busca
      this.cepForm.reset();
    }
  }
}