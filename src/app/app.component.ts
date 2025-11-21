import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  fontSize: number = 24;
  titleColor: string = '#1B3C53';
  paragraphFontSize: number = 14;
  paragraphTextColor: string = '#234C6A'
  paragraphFontWeight = 300;

  stylesObj = {
    'font-size': this.paragraphFontSize + 'px',
    'color': this.paragraphTextColor,
    'font-weight': this.paragraphFontWeight,
  };
  stylesString: string = `font-size: ${this.paragraphFontSize}px; 
  color: ${this.paragraphTextColor}; 
  font-weight : ${this.paragraphFontWeight};`;

  increaseFontSize() {
    this.fontSize += 4;
    this.paragraphFontSize += 4;

    // É preciso recriar o objeto/valor para que o Angular atualize o estilo
    this.stylesString = `font-size: ${this.paragraphFontSize}px; color: ${this.paragraphTextColor}; font-weight : ${this.paragraphFontWeight};`;

    this.stylesObj = { 'font-size': this.paragraphFontSize + 'px', 'color': this.paragraphTextColor, 'font-weight': this.paragraphFontWeight, };
  }

  decreaseFontSize() {
  // valores mínimos (iniciais)
  const minTitle = 24;
  const minParagraph = 14;

  // Math.max compara dois números, mantém o maior deles evitando valores abaixo do mínimo
  this.fontSize = Math.max(minTitle, this.fontSize - 4);
  this.paragraphFontSize = Math.max(minParagraph, this.paragraphFontSize - 4);

  // atualizar estilos
  this.stylesString =
    `font-size: ${this.paragraphFontSize}px; color: ${this.paragraphTextColor}; font-weight: ${this.paragraphFontWeight};`;

  this.stylesObj = {
    'font-size': this.paragraphFontSize + 'px',
    'color': this.paragraphTextColor,
    'font-weight': this.paragraphFontWeight,
  };
}

}
