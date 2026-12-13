// Exemplo de contrato sugerido para o motor. O editor não executa este arquivo.
export const id = 'exemplo';
export function registrarAmizade(context, args) {
  context.emit(args.event || 'amizade.exemplo');
}
