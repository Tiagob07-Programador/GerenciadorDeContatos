import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { Api } from '../../services/api'; // <--- Importando Api
import { Contato, Grupo } from '../../models/models';

@Component({
  selector: 'app-contato-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './contato-form.html'
})
export class ContatoFormComponent implements OnInit {
  contato: Contato = {
    nome: '', email: '', telefone: '', endereco: '', cargo: '', 
    aniversario: '', // <--- Usando aniversario
    grupo: null as any
  };
  grupos: Grupo[] = [];

  constructor(
    private service: Api, // <--- Usando Api
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.service.getGrupos().subscribe(data => this.grupos = data);
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
       this.service.getContatoPorId(+id).subscribe(data => this.contato = data);
    }
  }

  salvar() {
    this.service.saveContato(this.contato).subscribe({
      next: () => this.router.navigate(['/contatos']),
      error: () => alert('Erro ao salvar!')
    });
  }
}