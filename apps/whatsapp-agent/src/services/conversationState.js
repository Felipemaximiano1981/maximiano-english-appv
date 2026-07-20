// Estado de conversa em memória por telefone (processo único).
// Suficiente para lembrar quais horários foram oferecidos enquanto o aluno responde.
// Se o bot rodar em múltiplas instâncias, trocar por Redis/tabela no banco.

const state = new Map()

function getState(phone) {
  return state.get(phone) || {}
}

function setState(phone, partial) {
  state.set(phone, { ...getState(phone), ...partial })
}

function clearState(phone) {
  state.delete(phone)
}

module.exports = { getState, setState, clearState }
