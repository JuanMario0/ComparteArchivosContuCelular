import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

interface UploadedFile {
  name: string;
  size: number;
  uploaded_at: string;
}

@Component({
  selector: 'app-root',
  template: `
    <div class="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 antialiased">
      <div class="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div class="text-center mb-8">
          <h1 class="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">QuickShare</h1>
          <p class="text-sm text-gray-400 mt-1">{{ localUrl }}</p>
          <div *ngIf="uploadLimitReached" class="mt-2">
            <span class="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
              Limite: {{ files.length }}/5 archivos subidos
            </span>
          </div>
        </div>

        <div class="space-y-3 mb-6">
          <div (click)="triggerFileInput()" (dragover)="onDragOver($event)" (drop)="onDrop($event)"
               class="relative border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-colors bg-white">
            <input #fileInput type="file" class="hidden" (change)="uploadFile($event)">
            <svg class="w-8 h-8 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1118 6L7 16z"/>
            </svg>
            <p class="text-gray-600 font-medium">Subir archivo desde celular</p>
            <p class="text-xs text-gray-400 mt-1">Selecciona y sube un archivo</p>
          </div>

          <div *ngIf="uploadProgress > 0" class="bg-white rounded-xl p-4 border border-gray-200">
            <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div class="bg-blue-500 h-2 rounded-full transition-all duration-300" [style.width]="uploadProgress + '%'"></div>
            </div>
            <p class="text-sm text-gray-600">{{ progressText }}</p>
          </div>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between py-2">
            <h2 class="text-sm font-medium text-gray-500 uppercase tracking-wider">
              Archivos Subidos <span class="text-xs text-gray-400 ml-2">(Historial - max 5)</span>
            </h2>
            <div class="flex items-center gap-2">
              <button *ngIf="files.length > 0" (click)="resetHistory()" class="text-xs text-red-500 hover:text-red-700 transition-colors">Limpiar historial</button>
              <span class="text-xs text-gray-400">{{ files.length > 0 ? files.length + ' archivo' + (files.length !== 1 ? 's' : '') : '' }}</span>
            </div>
          </div>
          
          <div class="border border-gray-200 rounded-lg bg-gray-50 max-h-80 overflow-y-auto relative">
            <div *ngIf="files.length > 0; else emptyState" class="space-y-1 p-2">
              <div *ngFor="let f of files" class="flex items-center justify-between px-3 py-2 bg-white rounded-lg hover:bg-gray-50 transition-colors group">
                <div class="flex items-center gap-3 min-w-0">
                  <svg class="w-4 h-4 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                  </svg>
                  <div class="min-w-0">
                    <p class="text-sm font-medium text-gray-700 truncate">{{ f.name }}</p>
                    <p class="text-xs text-gray-400">{{ formatSize(f.size) }} - {{ f.uploaded_at }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <a [href]="'/' + f.name" download class="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Descargar">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                    </svg>
                  </a>
                  <button (click)="deleteFile(f.name)" class="p-2 text-gray-400 hover:text-red-500 transition-colors" title="Eliminar">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            
            <ng-template #emptyState>
              <div class="text-center py-12">
                <svg class="w-12 h-12 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
                <p class="text-sm text-gray-400">No hay archivos subidos aun</p>
                <p class="text-xs text-gray-300 mt-1">Sube archivos desde tu celular o selecciona de la carpeta</p>
              </div>
            </ng-template>
          </div>
        </div>

        <div class="mt-8 pt-6 border-t border-gray-100">
          <div class="flex flex-col items-center gap-4">
            <p class="text-sm font-medium text-gray-500 uppercase tracking-wider">Conectar desde el celular</p>
            <div id="qrcode" class="bg-white p-3 rounded-xl shadow-sm"></div>
            <p class="text-xs text-gray-400">Escanea con la camara de tu celular</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [':host { display: block; }']
})
export class AppComponent implements OnInit, AfterViewInit {
  @ViewChild('fileInput') fileInput!: ElementRef;
  
  files: UploadedFile[] = [];
  localUrl = '';
  uploadProgress = 0;
  progressText = '';
  uploadLimitReached = false;

  constructor(private http: HttpClient) {}
  
  ngOnInit(): void {
    this.http.get<any>('/api/local-ip').subscribe({
      next: (res) => { this.localUrl = `http://${res.ip}:${window.location.port}`; },
      error: () => { this.localUrl = window.location.origin; }
    });
    this.loadFiles();
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initQRCode(), 100);
  }

  triggerFileInput(): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = () => {
      if (input.files && input.files[0]) this.doUpload(input.files[0]);
    };
    input.click();
  }

  uploadFile(event: any): void {
    const file = event.target.files[0];
    if (file) this.doUpload(file);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    if (event.dataTransfer?.files[0]) this.doUpload(event.dataTransfer.files[0]);
  }

  doUpload(file: File): void {
    this.uploadProgress = 30;
    this.progressText = 'Subiendo ' + file.name + '...';

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/upload', true);
    xhr.setRequestHeader('X-Filename', encodeURIComponent(file.name));

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        this.uploadProgress = Math.round(30 + (e.loaded / e.total) * 70);
      }
    };

    xhr.onload = () => {
      if (xhr.status === 200) {
        this.uploadProgress = 100;
        this.progressText = 'Subido exitosamente';
        this.loadFiles();
        setTimeout(() => { this.uploadProgress = 0; }, 2000);
      }
    };

    xhr.onerror = () => {
      this.progressText = 'Error al subir ' + file.name;
      setTimeout(() => { this.uploadProgress = 0; }, 2000);
    };

    xhr.send(file);
  }

  loadFiles(): void {
    this.http.get<any>('/api/uploaded-files').subscribe({
      next: (data) => {
        this.files = data.files || [];
        this.uploadLimitReached = data.file_count >= data.max_files;
      },
      error: (err) => {
        console.error('Error loading files:', err);
        this.files = [];
      }
    });
  }

  deleteFile(name: string): void {
    if (!confirm('Eliminar ' + name + ' del historial?')) return;
    this.http.delete('/delete?file=' + encodeURIComponent(name)).subscribe({
      next: () => this.loadFiles(),
      error: () => alert('Error al eliminar archivo')
    });
  }

  resetHistory(): void {
    if (!confirm('Limpiar todo el historial de subidas?')) return;
    this.http.post('/reset-history', {}).subscribe({
      next: () => { this.loadFiles(); alert('Historial limpiado'); },
      error: () => alert('Error al limpiar historial')
    });
  }

  formatSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  initQRCode(): void {
    this.loadLocalUrl(0);
  }

  loadLocalUrl(attempt: number): void {
    this.http.get<any>('/api/local-ip').subscribe({
      next: (res) => {
        this.localUrl = `http://${res.ip}:${window.location.port}`;
        this.buildQRCode(this.localUrl);
      },
      error: () => {
        if (attempt < 5) {
          setTimeout(() => this.loadLocalUrl(attempt + 1), 1000);
        } else {
          this.localUrl = window.location.origin;
          this.buildQRCode(this.localUrl);
        }
      }
    });
  }

  buildQRCode(url: string): void {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js';
    script.onload = () => {
      new (window as any).QRCode(document.getElementById('qrcode'), {
        text: url,
        width: 160,
        height: 160,
        colorDark: '#1f2937',
        colorLight: '#ffffff',
        correctLevel: (window as any).QRCode.CorrectLevel.H
      });
    };
    document.head.appendChild(script);
  }
}
