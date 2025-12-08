import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contato, Grupo } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class Api {  // <--- Mudei para Api (como você pediu)
  private readonly apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  // --- CONTATOS ---
  getContatos(): Observable<Contato[]> {
    return this.http.get<Contato[]>(`${this.apiUrl}/contatos`);
  }

  getContatoPorId(id: number): Observable<Contato> {
    return this.http.get<Contato>(`${this.apiUrl}/contatos/${id}`);
  }

  saveContato(contato: Contato): Observable<Contato> {
    if (contato.id) {
      return this.http.put<Contato>(`${this.apiUrl}/contatos/${contato.id}`, contato);
    }
    return this.http.post<Contato>(`${this.apiUrl}/contatos`, contato);
  }

  deleteContato(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/contatos/${id}`);
  }

 
getGrupos(): Observable<Grupo[]> {
  return this.http.get<Grupo[]>(`${this.apiUrl}/grupos`);
}

getGrupoPorId(id: number): Observable<Grupo> {
  return this.http.get<Grupo>(`${this.apiUrl}/grupos/${id}`);
}

saveGrupo(grupo: Grupo): Observable<Grupo> {
  if (grupo.id) {
    return this.http.put<Grupo>(`${this.apiUrl}/grupos/${grupo.id}`, grupo);
  }
  return this.http.post<Grupo>(`${this.apiUrl}/grupos`, grupo);
}

deleteGrupo(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/grupos/${id}`);
}
}