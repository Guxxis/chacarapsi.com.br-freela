import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { SiteSetting } from '../models';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-10 pb-20">
      <header>
        <h1 class="text-4xl font-bold tracking-tight">Configurações do Site</h1>
        <p class="text-gray-400 mt-2">Gerencie as informações de contato, redes sociais e SEO.</p>
      </header>

      <div class="space-y-6">
        <!-- Contact Information -->
        <section class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl">
          <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Informações de Contato
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">WhatsApp</label>
              <input type="text" [(ngModel)]="settingsMap['whatsapp']" class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">E-mail</label>
              <input type="text" [(ngModel)]="settingsMap['email']" class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
            </div>
             <div class="md:col-span-2">
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Endereço</label>
              <input type="text" [(ngModel)]="settingsMap['address']" class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
            </div>
          </div>
        </section>

        <!-- Social Media -->
        <section class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl">
          <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.828a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            Redes Sociais
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Instagram (URL)</label>
              <input type="text" [(ngModel)]="settingsMap['instagram']" class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Facebook (URL)</label>
              <input type="text" [(ngModel)]="settingsMap['facebook']" class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
            </div>
          </div>
        </section>

        <!-- SEO -->
        <section class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl">
          <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            SEO & Metadados
          </h2>
          <div class="space-y-6">
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Título do Site</label>
              <input type="text" [(ngModel)]="settingsMap['site_title']" class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Meta Descrição</label>
              <textarea [(ngModel)]="settingsMap['site_description']" rows="4" class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none"></textarea>
            </div>
          </div>
        </section>

        <div class="flex justify-end">
          <button (click)="saveAll()" class="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-12 rounded-2xl transition-all shadow-lg shadow-emerald-500/20">
            Salvar Todas as Configurações
          </button>
        </div>
      </div>
    </div>
  `
})
export class SettingsComponent implements OnInit {
  private api = inject(ApiService);
  settingsMap: { [key: string]: string } = {};

  ngOnInit() {
    this.api.getSettings().subscribe(settings => {
      settings.forEach(s => {
        this.settingsMap[s.key] = s.value;
      });
    });
  }

  saveAll() {
    const keys = Object.keys(this.settingsMap);
    let completed = 0;

    keys.forEach(key => {
      this.api.updateSetting(key, this.settingsMap[key]).subscribe(() => {
        completed++;
        if (completed === keys.length) {
          alert('Configurações salvas com sucesso!');
        }
      });
    });
  }
}
