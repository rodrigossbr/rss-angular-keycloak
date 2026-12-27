import { TitleCaseCustomPipe } from './title-case-custom-pipe';

describe('TitleCaseCustomPipe', () => {
  const pipe = new TitleCaseCustomPipe();

  it('should capitalize Brazilian names while keeping prepositions lowercase', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
    expect(pipe.transform('rodrigo da silva santos')).toBe('Rodrigo da Silva Santos');
    expect(pipe.transform('MARIA DE SOUZA E SILVA')).toBe('Maria de Souza e Silva');
    expect(pipe.transform('da silva')).toBe('Da Silva');
  });
});
