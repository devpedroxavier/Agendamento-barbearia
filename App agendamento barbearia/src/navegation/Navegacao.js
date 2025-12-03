import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import TelaInicial from '../screens/TelaInicial';
import TelaNovoAgendamento from '../screens/TelaNovoAgendamento';


const Pilha = createStackNavigator();


export default function Navegacao() {
return (
<NavigationContainer>
<Pilha.Navigator screenOptions={{ headerStyle: { backgroundColor: '#1f6feb' }, headerTintColor: '#fff' }}>
<Pilha.Screen name="Inicial" component={TelaInicial} options={{ title: 'Agendamentos' }} />
<Pilha.Screen name="NovoAgendamento" component={TelaNovoAgendamento} options={{ title: 'Novo agendamento' }} />
</Pilha.Navigator>
</NavigationContainer>
);
}