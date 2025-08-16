import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { ImageCropperComponent, ImageCroppedEvent, LoadedImage } from 'ngx-image-cropper';


export type CropperDialogData = {
  image: File;
  width: number;
  height: number;
}

export type CropperDialogResult = {
  blob: Blob;
  imageUrl: string;
}

@Component({
  selector: 'app-cropper-dialog',
  imports: [
    MatDialogModule,
    ImageCropperComponent,
    MatButtonModule
  ],
  template: `
    <h1 mat-dialog-title>
      Please crop your photo
    </h1>

    <div mat-dialog-content>
      <image-cropper
        [imageFile]="data.image"
        [maintainAspectRatio]="true"
        [aspectRatio]="data.width / data.height"
        [resizeToHeight]="data.height"
        [resizeToWidth]="data.width"
        [roundCropper] = "true"
        (imageCropped)="imageCropped($event)"
      >

      </image-cropper>
    </div>

    <div mat-dialog-actions>
      <button mat-raised-button [mat-dialog-close]="false">
        Cancel
      </button>
      <button mat-raised-button [mat-dialog-close]="result()">
        Done
      </button>      
    </div>    
  `,
  styles: ``
})
export class CropperDialog {
  
  data: CropperDialogData = inject(MAT_DIALOG_DATA);

  result = signal<CropperDialogResult | undefined>(undefined);

  imageCropped(event: ImageCroppedEvent) {
    const { blob, objectUrl } = event;
    if (blob && objectUrl) {
      this.result.set({ blob, imageUrl: objectUrl });
    }
  }
}
