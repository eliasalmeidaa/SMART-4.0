export const primaryNames = ['roboOcupado','segurancaOK','emergencia','emergenciaAtivada','condicaoIniciar','manual'];
export const ihmNames = ['segurancaOK','alimentadorAvancado','alimentadorEntregue','alimentadorRecuado','rampaAlimentadora','sensorVacuo','chaveAutomatico','botaoVerde','botaoVermelho','esteira1','esteira2','stopper1','stopper2','avancaAlimentador','recuaAlimentador','acionaVacuo'];
export function validateRead(names, values, error) {
 if (error) throw new Error('Falha de leitura S7: '+String(error));
 const result = {};
 for (const name of names) {
  if (typeof values?.[name] !== 'boolean') throw new Error('Leitura incompleta ou inválida: '+name);
  result[name] = values[name];
 }
 return result;
}
