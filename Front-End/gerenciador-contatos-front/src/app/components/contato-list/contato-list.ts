import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms'; // <--- IMPORTANTE: Adicionado para o campo de busca
import { Api } from '../../services/api';
import { Contato } from '../../models/models';

@Component({
  selector: 'app-contato-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule], // <--- Adicionado FormsModule aqui
  templateUrl: './contato-list.html'
})
export class ContatoListComponent implements OnInit {
  contatos: Contato[] = []; // Lista completa que vem do banco
  termoBusca: string = '';  // O que o usuário digita

  constructor(private service: Api) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    // Adicionei (data: any) para evitar erro de tipagem
    this.service.getContatos().subscribe((data: any) => this.contatos = data);
  }

  // Essa função mágica filtra a lista automaticamente
  get contatosFiltrados() {
    if (!this.termoBusca) {
      return this.contatos; // Se não digitou nada, mostra tudo
    }
    // Filtra por Nome ou Email (ignorando maiúsculas/minúsculas)
    return this.contatos.filter(c => 
      c.nome.toLowerCase().includes(this.termoBusca.toLowerCase()) ||
      c.email.toLowerCase().includes(this.termoBusca.toLowerCase())
    );
  }

  deletar(id: any) {
    if(confirm('Tem certeza?')) {
      this.service.deleteContato(id).subscribe(() => this.listar());
    }
  }
}