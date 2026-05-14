import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';

@Component({
  selector: 'app-contact',
  imports: [Breadcrumb],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Contato - Cuidado Mental');
    this.meta.updateTag({ name: 'description', content: 'Entre em contato para agendar uma consulta ou tirar dúvidas.' });
  }
}
