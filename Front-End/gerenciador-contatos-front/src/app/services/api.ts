import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contato, Grupo } from '../models/models'; // Verifique se o caminho do import está certo

@Injectable({
  providedIn: 'root'
})
export class ApiService {  
  private readonly apiUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }


  getContatos(): Observable<Contato[]> {
    return this.http.get<Contato[]>(`${this.apiUrl}/contatos`);
  }

  getContatoPorId(id: number): Observable<Contato> {
    return this.http.get<Contato>(`${this.apiUrl}/contatos/${id}`);
  }

  saveContato(contato: Contato): Observable<Contato> {
    return this.http.post<Contato>(`${this.apiUrl}/contatos`, contato);
  }

  updateContato(contato: Contato): Observable<Contato> {
    return this.http.put<Contato>(`${this.apiUrl}/contatos/${contato.id}`, contato);
  }

  deleteContato(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/contatos/${id}`);
  }

  
  getGrupos(): Observable<Grupo[]> {
    return this.http.get<Grupo[]>(`${this.apiUrl}/grupos`);
  }

  
  buscarGrupoPorId(id: number): Observable<Grupo> {
    return this.http.get<Grupo>(`${this.apiUrl}/grupos/${id}`);
  }
  

  salvarGrupo(grupo: Grupo): Observable<Grupo> {
    return this.http.post<Grupo>(`${this.apiUrl}/grupos`, grupo);
  }

  
  atualizarGrupo(grupo: Grupo): Observable<Grupo> {
    return this.http.put<Grupo>(`${this.apiUrl}/grupos/${grupo.id}`, grupo);
  }

  
  deleteGrupo(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/grupos/${id}`);
  }
}