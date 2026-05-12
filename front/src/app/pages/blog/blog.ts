import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';

@Component({
  selector: 'app-blog',
  imports: [Breadcrumb],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Blog - Cuidado Mental');
    this.meta.updateTag({ name: 'description', content: 'Artigos, reflexões e ferramentas práticas sobre saúde mental.' });
  }
}
