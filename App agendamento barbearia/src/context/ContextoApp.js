import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';


const ContextoApp = createContext();
const CHAVES = { AGENDAMENTOS: '@agendamentos_v1', CLIENTES: '@clientes_v1' };


export function ProvedorApp({ children }) {
const [agendamentos, setAgendamentos] = useState([]);
const [clientes, setClientes] = useState([]);


useEffect(() => {
(async () => {
try {
const rawA = await AsyncStorage.getItem(CHAVES.AGENDAMENTOS);
const rawC = await AsyncStorage.getItem(CHAVES.CLIENTES);
if (rawA) setAgendamentos(JSON.parse(rawA));
if (rawC) setClientes(JSON.parse(rawC));
} catch (e) {
console.warn('Falha ao carregar dados:', e);
}
})();
}, []);


useEffect(() => {
AsyncStorage.setItem(CHAVES.AGENDAMENTOS, JSON.stringify(agendamentos));
}, [agendamentos]);


useEffect(() => {
AsyncStorage.setItem(CHAVES.CLIENTES, JSON.stringify(clientes));
}, [clientes]);


const adicionarCliente = cliente => {
const novo = { id: uuidv4(), ...cliente };
setClientes(prev => [novo, ...prev]);
return novo;
};


const adicionarAgendamento = agendamento => {
// validações básicas e prevenção de sobreposição
const inicio = new Date(agendamento.inicio).getTime();
const fim = new Date(agendamento.fim).getTime();
if (inicio >= fim) throw new Error('Horário final deve ser posterior ao inicial');


const conflito = agendamentos.some(a => {
const aInicio = new Date(a.inicio).getTime();
const aFim = new Date(a.fim).getTime();
return inicio < aFim && fim > aInicio;
});
if (conflito) throw new Error('Conflito de horário');


const novo = { id: uuidv4(), ...agendamento };
setAgendamentos(prev => [novo, ...prev].sort((x, y) => new Date(x.inicio) - new Date(y.inicio)));
return novo;
};


const removerAgendamento = id => setAgendamentos(prev => prev.filter(a => a.id !== id));


return (
<ContextoApp.Provider value={{ agendamentos, clientes, adicionarCliente, adicionarAgendamento, removerAgendamento }}>
{children}
</ContextoApp.Provider>
);
}


export function useApp() {
return useContext(ContextoApp);
}