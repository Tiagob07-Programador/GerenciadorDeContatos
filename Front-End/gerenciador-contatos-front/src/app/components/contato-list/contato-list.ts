import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { Contato } from '../../models/models';

@Component({
  selector: 'app-contato-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule], 
  templateUrl: './contato-list.html'
})
export class ContatoList implements OnInit {
  contatos: Contato[] = []; 
  termoBusca: string = '';  

  constructor(private service: ApiService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.service.getContatos().subscribe((data: any) => this.contatos = data);
  }


  get contatosFiltrados() {
    if (!this.termoBusca) {
      return this.contatos; 
    }
    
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