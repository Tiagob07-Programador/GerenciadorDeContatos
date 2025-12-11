import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api';
import { Grupo } from '../../models/models'; 

@Component({
  selector: 'app-grupo-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './grupo-form.html' 
})

export class GrupoFormComponent implements OnInit { 

  grupo: Grupo = { nome: '', descricao: '' }; 

  constructor(
    private api: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      
      this.api.buscarGrupoPorId(Number(id)).subscribe(dados => {
        this.grupo = dados; 
      });
    }
  }

  salvar() {
    
    if (!this.grupo.nome || this.grupo.nome.trim() === '') {
        alert('Erro: O campo Nome Grupo é obrigatório!');
        return;
    }
    if (this.grupo.id) {
      this.api.atualizarGrupo(this.grupo).subscribe(() => {
        alert('Grupo atualizado!');
        this.router.navigate(['/grupos']);
      });
    } else {
      this.api.salvarGrupo(this.grupo).subscribe(() => {
        alert('Grupo criado!');
        this.router.navigate(['/grupos']);
      });
    }
  }
}