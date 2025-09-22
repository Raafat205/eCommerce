import { GlobalLoaderService } from './../../../core/services/global-loader.service';
import { Component, inject, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-global-loader',
  imports: [TranslateModule],
  templateUrl: './global-loader.component.html',
  styleUrl: './global-loader.component.css'
})
export class GlobalLoaderComponent {
  public GlobalLoaderService=inject(GlobalLoaderService)
}
