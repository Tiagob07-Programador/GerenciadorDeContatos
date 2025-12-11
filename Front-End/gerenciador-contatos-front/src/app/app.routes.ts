import { Routes } from '@angular/router';


import { ContatoList } from './components/contato-list/contato-list'; 
import { ContatoForm } from './components/contato-form/contato-form'; 
import { GrupoList } from './components/grupo-list/grupo-list';     
import { GrupoFormComponent } from './components/grupo-form/grupo-form'; 

export const routes: Routes = [
  { path: '', redirectTo: 'contatos', pathMatch: 'full' },
  
  
  { path: 'contatos', component: ContatoList},
  { path: 'contatos/novo', component: ContatoForm },
  { path: 'contatos/editar/:id', component: ContatoForm },
  

  { path: 'grupos', component: GrupoList },
  { path: 'grupos/novo', component: GrupoFormComponent },
  { path: 'grupos/editar/:id', component: GrupoFormComponent }
];