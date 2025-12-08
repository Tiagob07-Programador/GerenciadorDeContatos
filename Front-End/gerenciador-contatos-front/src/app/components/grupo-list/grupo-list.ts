import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Api } from '../../services/api'; // Importando Api
import { Grupo } from '../../models/models';

@Component({
  selector: 'app-grupo-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './grupo-list.html'
})
export class GrupoListComponent implements OnInit {
  grupos: any[] = []; // Pode colocar any[] aqui também pra garantir

  constructor(private service: Api) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    // 👇 É AQUI QUE VOCÊ COLA O CÓDIGO NOVO:
    this.service.getGrupos().subscribe((data: any) => this.grupos = data);
  }

  deletar(id: any) {
    if(confirm('Tem certeza?')) {
      this.service.deleteGrupo(id).subscribe(() => this.ngOnInit());
    }
  }
}