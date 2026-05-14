import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../api.service';
import { Post } from '../models';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="space-y-8">
      <header class="flex justify-between items-center">
        <div>
          <h1 class="text-4xl font-bold tracking-tight">Blog Posts</h1>
          <p class="text-gray-400 mt-2">Gerencie os artigos publicados no seu site.</p>
        </div>
        <a routerLink="new" class="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
          </svg>
          Novo Post
        </a>
      </header>

      <div class="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-800/50 text-gray-400 text-xs uppercase tracking-widest font-bold">
              <th class="px-8 py-4">Título</th>
              <th class="px-8 py-4">Status</th>
              <th class="px-8 py-4">Categoria</th>
              <th class="px-8 py-4">Data</th>
              <th class="px-8 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800">
            <tr *ngFor="let post of posts" class="hover:bg-gray-800/30 transition-all group">
              <td class="px-8 py-5">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-gray-800 rounded-xl overflow-hidden flex-shrink-0 border border-gray-700">
                    <img *ngIf="post.cover_image_url" [src]="post.cover_image_url" class="w-full h-full object-cover">
                    <div *ngIf="!post.cover_image_url" class="w-full h-full flex items-center justify-center text-gray-600">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p class="font-bold group-hover:text-emerald-400 transition-all">{{ post.title }}</p>
                    <p class="text-xs text-gray-500">/{{ post.slug }}</p>
                  </div>
                </div>
              </td>
              <td class="px-8 py-5 text-sm">
                <span [class]="post.published ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'" class="px-3 py-1 rounded-full border text-xs font-bold">
                  {{ post.published ? 'Publicado' : 'Rascunho' }}
                </span>
              </td>
              <td class="px-8 py-5 text-sm text-gray-400">{{ post.category || 'N/A' }}</td>
              <td class="px-8 py-5 text-sm text-gray-500">{{ post.createdAt | date:'shortDate' }}</td>
              <td class="px-8 py-5 text-right">
                <div class="flex justify-end gap-2">
                  <a [routerLink]="['edit', post.id]" class="p-2 hover:bg-gray-700 rounded-lg text-gray-400 hover:text-white transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </a>
                  <button (click)="deletePost(post.id!)" class="p-2 hover:bg-red-500/10 rounded-lg text-gray-400 hover:text-red-400 transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
            <tr *ngIf="posts.length === 0">
              <td colspan="5" class="px-8 py-20 text-center text-gray-500 italic">
                Nenhum post encontrado. Comece criando um novo!
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class PostListComponent implements OnInit {
  private api = inject(ApiService);
  posts: Post[] = [];

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.api.getPosts().subscribe(posts => this.posts = posts);
  }

  deletePost(id: string) {
    if (confirm('Deseja realmente excluir este post?')) {
      this.api.deletePost(id).subscribe(() => this.loadPosts());
    }
  }
}
