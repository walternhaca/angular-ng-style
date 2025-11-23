# AngularNgStyle

Este projecto demonstra, de forma simples, como aplicar estilos dinamicamente em aplicações Angular utilizando a directiva `ngStyle` e o *property binding* de `style`. O objectivo é apresentar de forma clara quando usar cada abordagem e como o Angular processa alterações de estilo, destacando pontos importantes para evitar comportamentos inesperados.

## O que é a directiva `ngStyle`

`ngStyle` é uma directiva que permite aplicar múltiplas propriedades CSS de forma dinâmica.  
Ela recebe um objecto JavaScript e o Angular transforma cada par chave–valor em um estilo aplicado diretamente no elemento HTML.  
É especialmente útil quando vários estilos precisam ser alterados de forma reativa.

## Quando usar `ngStyle`

Use `ngStyle` quando:

- precisa aplicar **várias propriedades** de estilo simultaneamente;
- quer centralizar estilos dinâmicos num único objecto;
- os estilos dependem de cálculos ou regras no componente;
- deseja remover estilos dinamicamente (valores `null` removem a propriedade do DOM).

## Quando usar `[style.prop]` (property binding)

Prefira o binding nativo de estilo quando:

- apenas **uma** propriedade precisa ser alterada;
- quer aproveitar as unidades automáticas do Angular (ex.: `.px`);
- busca melhor performance em listas grandes (*loops*);
- deseja um código mais explícito, direto e fácil de ler.

## Comparação rápida

### `ngStyle`
- Permite múltiplos estilos ao mesmo tempo  
- Usa objectos (`{ 'font-size': '16px', ... }`)  
- Exige concatenar unidades manualmente  
- Levemente mais pesado que bindings nativos

### `[style.prop]`
- Melhor para uma única propriedade  
- Angular lida automaticamente com unidades  
- Mais performático  
- Mais legível para pequenos ajustes

### `[style]`
- Aceita uma *string* CSS completa  
- Útil quando o estilo já chega formatado  
- Menos comum no dia a dia

## Importing CommonModule 

`ngStyle` requer o `CommonModule` do `@angular/common`. Nesta aplicação, o `BrowserModule` já importa este módulo.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
