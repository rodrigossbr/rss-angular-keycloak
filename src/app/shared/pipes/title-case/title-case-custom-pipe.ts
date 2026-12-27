import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleUpperCase',
})
export class TitleCaseCustomPipe implements PipeTransform {
  private readonly exceptions: readonly string[] = ['de', 'do', 'da', 'dos', 'das', 'e'];

  public transform(value: string | undefined | null): string {
    if (!value) {
      return '';
    }

    return value
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .map((word, index) => {
        if (index === 0 || !this.exceptions.includes(word)) {
          return word.charAt(0).toUpperCase() + word.slice(1);
        }
        return word;
      })
      .join(' ');
  }
}
