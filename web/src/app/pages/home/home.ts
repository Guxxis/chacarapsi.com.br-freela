import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { HeroComponent } from '../../components/hero/hero';
import { TeamComponent } from '../../components/team/team';
import { GalleryComponent } from '../../components/gallery/gallery';
import { HomeServices } from '../../components/home-services/home-services';
import { HomeBlog } from '../../components/home-blog/home-blog';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, TeamComponent, GalleryComponent, HomeServices, HomeBlog],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private titleSvc: Title, private meta: Meta) {
    this.titleSvc.setTitle('Cuidado Mental – Psicologia e Saúde Emocional');
    this.meta.updateTag({ name: 'description', content: 'Clínica de psicologia em Chácaras Psi. Atendimento humanizado com psicólogos especializados. Agende sua consulta.' });
    this.meta.updateTag({ name: 'keywords', content: 'psicologia, saúde mental, psicodiagnóstico, terapia, ansiedade, depressão' });
    this.meta.updateTag({ property: 'og:title', content: 'Cuidado Mental – Psicologia e Saúde Emocional' });
    this.meta.updateTag({ property: 'og:description', content: 'Atendimento psicológico humanizado. Conheça nossos serviços e agende.' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }
}
