import { isPlatformBrowser } from '@angular/common';
import { Inject, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { TranslateService,TranslateModule } from '@ngx-translate/core';
@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  language:string=""
  constructor(private translate:TranslateService,@Inject(PLATFORM_ID)private platformId:string){
    this.translate.addLangs(['ar','en'])
    this.translate.use('en')
    if(isPlatformBrowser(platformId)){
    this.language=localStorage.getItem("lang")??""
    if(!this.language){
      localStorage.setItem("lang","en")
      this.language="en"
  }
    this.changeLang(this.language)
}
  }
  
  changeLang(lang:string){
    this.translate.use(lang)
    this.changeDir(lang)
    localStorage.setItem("lang",lang)
  }
  changeDir(lang:string){
    const direction= lang == "ar"?"rtl":"ltr"
    document.querySelector('html')!.dir=direction
  }
  
}
