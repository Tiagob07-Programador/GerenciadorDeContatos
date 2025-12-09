import { Routes } from '@angular/router';
import { ContatoListComponent } from './components/contato-list/contato-list';
import { ContatoFormComponent } from './components/contato-form/contato-form';
import { GrupoListComponent } from './components/grupo-list/grupo-list';
import { GrupoFormComponent } from './components/grupo-form/grupo-form';


export const routes: Routes = [
  { path: '', redirectTo: 'contatos', pathMatch: 'full' },
  { path: 'contatos', component: ContatoListComponent },
  { path: 'contatos/novo', component: ContatoFormComponent },
  { path: 'contatos/editar/:id', component: ContatoFormComponent },
  { path: 'grupos', component: GrupoListComponent },
  { path: 'grupos/novo', component: GrupoFormComponent },
  { path: 'grupos/editar/:id', component: GrupoFormComponent }
];