import { CommonModule } from '@angular/common';
import { Component, computed, effect, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { CropperDialog, CropperDialogResult } from '../cropper-dialog/cropper-dialog';
import { filter } from 'rxjs';
import { getDownloadURL, ref, Storage, uploadBytes } from '@angular/fire/storage';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-image-control',
  imports: [CommonModule, MatButtonModule, MatDialogModule, MatProgressSpinnerModule],
  template: `
    <div class="control-container" [style.width]="imageWidth() + 'px'">
      
      <div class="image-container">
        <img 
          [src]="imageSource()" 
          [height]="imageHeight()" 
          [width]="imageWidth()"
          class="mat-elevation-z5"
          [style.opacity]="uploading() ? 0.5 : 1"
        />
        <mat-progress-spinner [diameter]="50" mode="indeterminate" *ngIf="uploading()"/>
      </div>
      <input #inputField type="file" hidden (change)="fileSelected($event)" (click)="inputField.value=''"/>
      <button mat-raised-button (click)="inputField.click()">
        Select Photo
      </button>

    </div>
  `,
  styles: `
  
    .control-container {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .image-container {
        border-radius: 5px;
        position: relative;

        > img {
          border-radius: inherit;
        }    

        > mat-progress-spinner {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
    }

  `
})
export class ImageControl {

  imageWidth = signal(0);
  @Input() set width(val: number) {
    this.imageWidth.set(val);
  }

  imageHeight = signal(0);
  @Input() set height(val: number) {
    this.imageHeight.set(val);
  }

  imagePath = signal('');  
  @Input({ required: true }) set path(val: string) {
    this.imagePath.set(val);
  }

  placeholder = computed(() => `https://placehold.co/${this.imageWidth()}x${this.imageHeight()}`);

  // croppedImage = signal<CropperDialogResult | undefined>(undefined);
  croppedImageUrl = signal<string | undefined>(undefined);

  imageSource = computed(() => this.croppedImageUrl() ?? this.placeholder());

  uploading = signal(false);

  dialog = inject(MatDialog);

  fileSelected(event: any) {
    const file = event.target.files[0];
    console.log("Selected file: ");
    console.log(file);

    if (file) {
      const dialogRef = this.dialog.open(CropperDialog, {
        data: { 
          image: file, 
          width: this.imageWidth(), 
          height: this.imageHeight() 
        },
        width: '500px',
      });

      dialogRef
        .afterClosed()
        .pipe(filter(result => !!result))
        .subscribe((result: CropperDialogResult) => {
          this.croppedImageUrl.set(result.imageUrl);
          console.log("result.imageUrl: ");
          console.log(result.imageUrl);
          console.log("result.blob: ");
          console.log(result.blob);          
          // this.uploadImage(result.blob);
      });
    }
  }

  @Output() imageReady = new EventEmitter<string>();

  constructor() {
    effect(() => {
      if(this.croppedImageUrl()) {
        this.imageReady.emit(this.croppedImageUrl());
      }
    })
  }

  storage = inject(Storage)

  async uploadImage(blob: Blob) {

    this.uploading.set(true);
    
    const storageRef = ref(this.storage, this.imagePath());
    const uploadTask = await uploadBytes(storageRef, blob);
    const downloadUrl = await getDownloadURL(uploadTask.ref);
    this.croppedImageUrl.set(downloadUrl);

    this.uploading.set(false);
  }

}
