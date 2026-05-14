import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-10">
      <header>
        <h1 class="text-4xl font-bold tracking-tight">Dashboard</h1>
        <p class="text-gray-400 mt-2">Visão geral do seu conteúdo e estatísticas rápidas.</p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-gray-900 p-8 rounded-3xl border border-gray-800 shadow-xl hover:border-emerald-500/50 transition-all group">
          <div class="flex justify-between items-start mb-6">
            <div class="p-3 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span class="text-xs font-bold text-gray-500 uppercase tracking-widest">Postagens</span>
          </div>
          <h2 class="text-5xl font-bold mb-2">{{ stats.posts }}</h2>
          <p class="text-gray-500 text-sm">Artigos no blog</p>
        </div>

        <div class="bg-gray-900 p-8 rounded-3xl border border-gray-800 shadow-xl hover:border-cyan-500/50 transition-all group">
          <div class="flex justify-between items-start mb-6">
            <div class="p-3 bg-cyan-500/10 rounded-2xl group-hover:bg-cyan-500 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-cyan-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span class="text-xs font-bold text-gray-500 uppercase tracking-widest">Serviços</span>
          </div>
          <h2 class="text-5xl font-bold mb-2">{{ stats.services }}</h2>
          <p class="text-gray-500 text-sm">Serviços psicológicos ativos</p>
        </div>

        <div class="bg-gray-900 p-8 rounded-3xl border border-gray-800 shadow-xl hover:border-purple-500/50 transition-all group">
          <div class="flex justify-between items-start mb-6">
            <div class="p-3 bg-purple-500/10 rounded-2xl group-hover:bg-purple-500 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <span class="text-xs font-bold text-gray-500 uppercase tracking-widest">Visitas</span>
          </div>
          <h2 class="text-5xl font-bold mb-2">---</h2>
          <p class="text-gray-500 text-sm">Estatísticas em breve</p>
        </div>
      </div>

      <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl">
        <h3 class="text-xl font-bold mb-6">Ações Rápidas</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button routerLink="/admin/posts/new" class="flex items-center gap-4 p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50 hover:bg-emerald-500/10 hover:border-emerald-500/50 transition-all text-left">
            <div class="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <p class="font-bold">Escrever Post</p>
              <p class="text-xs text-gray-500">Crie um novo artigo para o blog</p>
            </div>
          </button>

          <button routerLink="/admin/services/new" class="flex items-center gap-4 p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50 hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all text-left">
            <div class="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400">
               <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <p class="font-bold">Novo Serviço</p>
              <p class="text-xs text-gray-500">Adicione uma nova modalidade clínica</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class DashboardComponent implements OnInit {
  private api = inject(ApiService);
  stats = {
    posts: 0,
    services: 0
  };

  ngOnInit() {
    this.api.getPosts().subscribe(posts => this.stats.posts = posts.length);
    this.api.getServices().subscribe(services => this.stats.services = services.length);
  }
}
