import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ImageControl } from './components/image-control/image-control';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, ImageControl],
  template: `

  <mat-toolbar style="background-color: black; color: white">
    Angular Image Cropper
  </mat-toolbar>

  <div class="container">
    <app-image-control 
      [width]="200" 
      [height]="200" 
      path="/my-images/image"
      (imageReady)="imageReady($event)
    "/> 
  </div>

  `,
  styles: [
    `    
    .container {
      padding: 24px;
    }

    `
  ],
})
export class App {
  // imageReady(blob: Blob) {
  //   console.log(blob);
  // }

  imageReady(imageUrl: string) {
    console.log("The Image URL", imageUrl);
  }  
}
