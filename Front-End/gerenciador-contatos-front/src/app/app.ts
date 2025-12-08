import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // Necessário para o <router-outlet> funcionar
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'gerenciador-contatos-front';
}