import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Api } from '../../services/api';
import { Grupo } from '../../models/models';

@Component({
  selector: 'app-grupo-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './grupo-form.html'
})
export class GrupoFormComponent { // Nome corrigido
  grupo: Grupo = { nome: '', descricao: '' };

  constructor(private service: Api, private router: Router) {}

  salvar() {
    this.service.saveGrupo(this.grupo).subscribe({
      next: () => this.router.navigate(['/grupos']),
      error: (e: any) => alert('Erro ao salvar grupo.')
    });
  }
}