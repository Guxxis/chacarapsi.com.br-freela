import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../api.service';
import { Post } from '../models';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="max-w-5xl mx-auto space-y-10 pb-20">
      <header class="flex justify-between items-center">
        <div>
          <a routerLink="/admin/posts" class="text-sm text-gray-500 hover:text-emerald-400 flex items-center gap-2 mb-2 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Voltar para a lista
          </a>
          <h1 class="text-4xl font-bold tracking-tight">{{ isEdit ? 'Editar Post' : 'Novo Post' }}</h1>
        </div>
        <div class="flex gap-3">
           <button (click)="save(false)" class="px-6 py-3 border border-gray-700 hover:bg-gray-800 rounded-2xl transition-all text-sm font-bold">
            Salvar Rascunho
          </button>
          <button (click)="save(true)" class="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-2xl transition-all shadow-lg shadow-emerald-500/20 text-sm">
            Publicar
          </button>
        </div>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Form -->
        <div class="lg:col-span-2 space-y-6">
          <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl space-y-6">
            <div>
              <label class="block text-sm font-bold text-gray-400 mb-2">Título do Post</label>
              <input 
                type="text" 
                [(ngModel)]="post.title" 
                (ngModelChange)="updateSlug()"
                class="w-full bg-gray-800 border border-gray-700 text-white px-6 py-4 rounded-2xl text-xl font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="Ex: A importância do autocuidado"
              >
            </div>

            <div>
              <label class="block text-sm font-bold text-gray-400 mb-2">Conteúdo (Markdown)</label>
              <textarea 
                [(ngModel)]="post.content" 
                rows="15"
                class="w-full bg-gray-800 border border-gray-700 text-white px-6 py-4 rounded-2xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
                placeholder="Escreva seu artigo aqui..."
              ></textarea>
            </div>
          </div>

          <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl space-y-6">
             <div>
              <label class="block text-sm font-bold text-gray-400 mb-2">Resumo (Excerpt)</label>
              <textarea 
                [(ngModel)]="post.excerpt" 
                rows="3"
                class="w-full bg-gray-800 border border-gray-700 text-white px-6 py-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
                placeholder="Breve descrição para a listagem..."
              ></textarea>
            </div>
          </div>
        </div>

        <!-- Sidebar Options -->
        <div class="space-y-6">
          <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl space-y-6">
            <h3 class="font-bold text-lg mb-2">Organização</h3>
            
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">URL Slug</label>
              <input 
                type="text" 
                [(ngModel)]="post.slug" 
                class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              >
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Categoria</label>
              <select 
                [(ngModel)]="post.category" 
                class="w-full bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              >
                <option value="Psicologia">Psicologia</option>
                <option value="Saúde Mental">Saúde Mental</option>
                <option value="Terapia">Terapia</option>
                <option value="Dicas">Dicas</option>
              </select>
            </div>
          </div>

          <div class="bg-gray-900 border border-gray-800 rounded-3xl p-8 shadow-xl space-y-4">
            <h3 class="font-bold text-lg mb-2">Imagem de Capa</h3>
            
            <div 
              class="w-full aspect-video bg-gray-800 rounded-2xl border-2 border-dashed border-gray-700 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-800/50 transition-all overflow-hidden relative group"
              (click)="fileInput.click()"
            >
              <img *ngIf="post.cover_image_url" [src]="post.cover_image_url" class="w-full h-full object-cover">
              <div *ngIf="!post.cover_image_url" class="flex flex-col items-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span class="text-xs font-bold uppercase tracking-widest">Upload Imagem</span>
              </div>
              
              <div *ngIf="post.cover_image_url" class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                <span class="text-xs font-bold uppercase tracking-widest text-white">Trocar Imagem</span>
              </div>
              
              <input #fileInput type="file" class="hidden" (change)="onFileSelected($event)">
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PostFormComponent implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  post: Post = {
    title: '',
    slug: '',
    content: '',
    published: false,
    category: 'Psicologia'
  };

  isEdit = false;

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.api.getPost(id).subscribe(post => this.post = post);
    }
  }

  updateSlug() {
    if (!this.isEdit) {
      this.post.slug = this.post.title
        .toLowerCase()
        .replace(/[^\w ]+/g, '')
        .replace(/ +/g, '-');
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.api.uploadImage(file).subscribe(res => {
        this.post.cover_image_url = `http://localhost:3000${res.url}`;
      });
    }
  }

  save(publish: boolean) {
    this.post.published = publish;
    
    if (this.isEdit) {
      this.api.updatePost(this.post.id!, this.post).subscribe(() => {
        this.router.navigate(['/admin/posts']);
      });
    } else {
      this.api.createPost(this.post).subscribe(() => {
        this.router.navigate(['/admin/posts']);
      });
    }
  }
}
