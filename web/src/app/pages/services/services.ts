import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { HomeServices } from '../../components/home-services/home-services';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';

@Component({
  selector: 'app-services',
  imports: [HomeServices, Breadcrumb],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Serviços - Cuidado Mental');
    this.meta.updateTag({ name: 'description', content: 'Conheça nossos serviços de atendimento psicológico.' });
  }
}
