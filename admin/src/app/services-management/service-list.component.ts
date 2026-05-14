import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../api.service';
import { Service } from '../models';

@Component({
  selector: 'app-service-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="space-y-8">
      <header class="flex justify-between items-center">
        <div>
          <h1 class="text-4xl font-bold tracking-tight">Serviços Clínicos</h1>
          <p class="text-gray-400 mt-2">Gerencie os tipos de atendimentos oferecidos.</p>
        </div>
        <a routerLink="new" class="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
          </svg>
          Novo Serviço
        </a>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div *ngFor="let service of services" class="bg-gray-900 border border-gray-800 rounded-3xl p-6 shadow-xl hover:border-cyan-500/50 transition-all group">
          <div class="flex justify-between items-start mb-4">
            <div class="w-12 h-12 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
               <span class="text-xl font-bold">{{ service.title.charAt(0) }}</span>
            </div>
            <div class="flex gap-1">
               <a [routerLink]="['edit', service.id]" class="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </a>
              <button (click)="deleteService(service.id!)" class="p-2 hover:bg-red-500/10 rounded-lg text-gray-400 hover:text-red-400 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
          <h3 class="text-xl font-bold mb-2">{{ service.title }}</h3>
          <p class="text-gray-500 text-sm line-clamp-3 mb-4">{{ service.description }}</p>
          <div class="flex items-center justify-between mt-auto pt-4 border-t border-gray-800">
             <span class="text-xs font-bold text-gray-600 uppercase tracking-widest">Ordem: {{ service.order }}</span>
             <span class="text-xs text-gray-500 italic">/{{ service.slug }}</span>
          </div>
        </div>

        <div *ngIf="services.length === 0" class="col-span-full py-20 text-center bg-gray-900 border border-gray-800 border-dashed rounded-3xl text-gray-500">
           Nenhum serviço cadastrado.
        </div>
      </div>
    </div>
  `
})
export class ServiceListComponent implements OnInit {
  private api = inject(ApiService);
  services: Service[] = [];

  ngOnInit() {
    this.loadServices();
  }

  loadServices() {
    this.api.getServices().subscribe(services => this.services = services);
  }

  deleteService(id: string) {
    if (confirm('Deseja realmente excluir este serviço?')) {
      this.api.deleteService(id).subscribe(() => this.loadServices());
    }
  }
}
