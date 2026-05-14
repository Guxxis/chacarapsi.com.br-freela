import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../api.service';
import { Service } from '../models';

@Component({
  selector: 'app-service-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-10 pb-20">
      <header class="flex justify-between items-center">
        <div>
          <a routerLink="/admin/services" class="text-sm text-gray-500 hover:text-cyan-400 flex items-center gap-2 mb-2 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Voltar para a lista
          </a>
          <h1 class="text-4xl font-bold tracking-tight">{{ isEdit ? 'Editar Serviço' : 'Novo Serviço' }}</h1>
        </div>
        <button (click)="save()" class="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-10 rounded-2xl transition-all shadow-lg shadow-cyan-500/20 text-sm">
          Salvar Alterações
        </button>
      </header>

      <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="md:col-span-2">
            <label class="block text-sm font-bold text-gray-400 mb-2">Nome do Serviço</label>
            <input 
              type="text" 
              [(ngModel)]="service.title" 
              (ngModelChange)="updateSlug()"
              class="w-full bg-gray-800 border border-gray-700 text-white px-6 py-4 rounded-2xl text-lg font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
              placeholder="Ex: Psicoterapia Individual"
            >
          </div>

          <div>
            <label class="block text-sm font-bold text-gray-400 mb-2">Slug</label>
            <input 
              type="text" 
              [(ngModel)]="service.slug" 
              class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
            >
          </div>

          <div>
            <label class="block text-sm font-bold text-gray-400 mb-2">Ordem de Exibição</label>
            <input 
              type="number" 
              [(ngModel)]="service.order" 
              class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
            >
          </div>

          <div class="md:col-span-2">
            <label class="block text-sm font-bold text-gray-400 mb-2">Descrição Completa</label>
            <textarea 
              [(ngModel)]="service.description" 
              rows="8"
              class="w-full bg-gray-800 border border-gray-700 text-white px-6 py-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all resize-none"
              placeholder="Descreva como funciona este tipo de atendimento..."
            ></textarea>
          </div>
          
          <div class="md:col-span-2">
             <label class="block text-sm font-bold text-gray-400 mb-2">Ícone (Nome da classe Lucide ou Emoji)</label>
             <input 
              type="text" 
              [(ngModel)]="service.icon" 
              class="w-full bg-gray-800 border border-gray-700 text-white px-6 py-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all"
              placeholder="Ex: heart, user, users ou 🧠"
            >
          </div>
        </div>
      </div>
    </div>
  `
})
export class ServiceFormComponent implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  service: Service = {
    title: '',
    slug: '',
    description: '',
    order: 0,
    icon: ''
  };

  isEdit = false;

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.api.getService(id).subscribe(s => this.service = s);
    }
  }

  updateSlug() {
    if (!this.isEdit) {
      this.service.slug = this.service.title
        .toLowerCase()
        .replace(/[^\w ]+/g, '')
        .replace(/ +/g, '-');
    }
  }

  save() {
    if (this.isEdit) {
      this.api.updateService(this.service.id!, this.service).subscribe(() => {
        this.router.navigate(['/admin/services']);
      });
    } else {
      this.api.createService(this.service).subscribe(() => {
        this.router.navigate(['/admin/services']);
      });
    }
  }
}
