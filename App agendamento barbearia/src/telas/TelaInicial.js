import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { useApp } from '../context/ContextoApp';
import { estilos } from '../styles/estilos';
import CartaoAgendamento from '../components/CartaoAgendamento';


export default function TelaInicial({ navigation }) {
const { agendamentos } = useApp();


return (
<View style={estilos.container}>
<Text style={estilos.titulo}>💈 Agendador da Barbearia</Text>


<TouchableOpacity style={estilos.botaoPrincipal} onPress={() => navigation.navigate('NovoAgendamento')}>
<Text style={estilos.textoBotao}>+ Novo Agendamento</Text>
</TouchableOpacity>


<Text style={estilos.subtitulo}>Próximos atendimentos</Text>


{agendamentos.length === 0 ? (
<Text style={estilos.textoVazio}>Nenhum agendamento cadastrado.</Text>
) : (
<FlatList
data={agendamentos}
keyExtractor={i => i.id}
renderItem={({ item }) => <CartaoAgendamento item={item} />}
/>
)}
</View>
);
}