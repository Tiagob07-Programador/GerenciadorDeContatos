import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api'; 
import { Contato, Grupo } from '../../models/models';

@Component({
  selector: 'app-contato-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './contato-form.html'
})
export class ContatoForm implements OnInit {
  contato: Contato = {
    nome: '', 
    email: '', 
    telefone: '',
    endereco: '', 
    observacao: '', 
    aniversario: '', 
    grupo: null as any
  };
  grupos: Grupo[] = [];

  constructor(
    private service: ApiService, 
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

 
  compararGrupos(obj1: any, obj2: any): boolean {
    return obj1 && obj2 ? obj1.id === obj2.id : obj1 === obj2;
  }
  

  salvar() {
    if (!this.contato.nome || this.contato.nome.trim() === '') {
        alert('Erro: O campo NOME é obrigatório!');
        return;
    }

    if (!this.contato.email || this.contato.email.trim() === '') {
        alert('Erro: O campo EMAIL é obrigatório!');
        return;
    }


    if (!this.contato.telefone || this.contato.telefone.trim() === '') {
        alert('Erro: O campo TELEFONE é obrigatório!');
        return; 
    }

   if (this.contato.id) {
      this.service.updateContato(this.contato).subscribe({
        next: () => { alert('Atualizado!'); this.router.navigate(['/contatos']); },
        error: (e) => { alert('Erro no Java!'); console.error(e); }
      });
    } else {
      this.service.saveContato(this.contato).subscribe({
        next: () => { alert('Criado!'); this.router.navigate(['/contatos']); },
        error: (e) => { alert('Erro no Java!'); console.error(e); }
      });
  }
  }
}