import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api'; 

@Component({
  selector: 'app-grupo-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './grupo-list.html'
})
export class GrupoList implements OnInit {
  grupos: any[] = []; 

  constructor(private service: ApiService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.getGrupos().subscribe((data: any) => this.grupos = data);
  }

  deletar(id: any) {
    if(confirm('Tem certeza?')) {
      this.service.deleteGrupo(id).subscribe(() => this.ngOnInit());
    }
  } 
} 