import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';

@Component({
  selector: 'app-about',
  imports: [Breadcrumb],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Quem Somos - Cuidado Mental');
    this.meta.updateTag({ name: 'description', content: 'Conheça nossa clínica e nossa equipe de psicólogos.' });
  }
}
