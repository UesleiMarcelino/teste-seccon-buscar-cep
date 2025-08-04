// src/app/cep/cep.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CepRoutingModule } from './cep-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Módulos do Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table'; // Adicionado MatTableModule

// Módulo da Máscara de Input
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { CepComponent } from './cep.component';
import { BuscaCepComponent } from 'src/app/components/busca-cep/busca-cep.component';
import { ListaCepComponent } from 'src/app/components/lista-cep/lista-cep.component';
import { CepService } from 'src/app/service/cep/cep.service';
import { SharedModule } from 'src/app/shared/shared.module';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';


@NgModule({
  declarations: [
    BuscaCepComponent,
    ListaCepComponent,
    CepComponent
  ],
  imports: [
    CommonModule,
    CepRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    NgxMaskDirective,
    MatProgressSpinnerModule,
    MatSnackBarModule

  ],
  providers: [
    provideNgxMask(),
    CepService // Adicionado o CepService aos providers
  ]
})
export class CepModule { }