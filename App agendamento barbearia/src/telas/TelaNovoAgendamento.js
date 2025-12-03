import React, { useState } from 'react';
const [inicio, setInicio] = useState(new Date());
const [fim, setFim] = useState(new Date(Date.now() + 30 * 60000));
const [mostrarInicio, setMostrarInicio] = useState(false);
const [mostrarFim, setMostrarFim] = useState(false);


const salvar = () => {
try {
if (!nomeCliente.trim()) return Alert.alert('Erro', 'Preencha o nome do cliente');
let cliente = clientes.find(c => c.nome.toLowerCase() === nomeCliente.trim().toLowerCase());
if (!cliente) cliente = adicionarCliente({ nome: nomeCliente.trim(), telefone: '' });


const agendamento = {
idCliente: cliente.id,
nomeCliente: cliente.nome,
servico,
inicio: inicio.toISOString(),
fim: fim.toISOString(),
};


adicionarAgendamento(agendamento);
Alert.alert('Sucesso', 'Agendamento salvo');
navigation.goBack();
} catch (e) {
Alert.alert('Erro', e.message);
}
};


return (
<ScrollView contentContainerStyle={estilos.container}>
<Text style={estilos.rotulo}>Nome do cliente</Text>
<TextInput value={nomeCliente} onChangeText={setNomeCliente} style={estilos.entrada} placeholder="Ex.: João Silva" />


<Text style={estilos.rotulo}>Serviço</Text>
<TextInput value={servico} onChangeText={setServico} style={estilos.entrada} placeholder="Ex.: Corte + Barba" />


<Text style={estilos.rotulo}>Início</Text>
<TouchableOpacity style={estilos.entrada} onPress={() => setMostrarInicio(true)}>
<Text>{formatarDataHora(inicio)}</Text>
</TouchableOpacity>
{mostrarInicio && (
<DateTimePicker value={inicio} mode="datetime" display={Platform.OS === 'ios' ? 'inline' : 'default'} onChange={(e, d) => { setMostrarInicio(false); if (d) setInicio(d); }} />
)}


<Text style={estilos.rotulo}>Término</Text>
<TouchableOpacity style={estilos.entrada} onPress={() => setMostrarFim(true)}>
<Text>{formatarDataHora(fim)}</Text>
</TouchableOpacity>
{mostrarFim && (
<DateTimePicker value={fim} mode="datetime" display={Platform.OS === 'ios' ? 'inline' : 'default'} onChange={(e, d) => { setMostrarFim(false); if (d) setFim(d); }} />
)}


<TouchableOpacity style={estilos.botaoPrincipal} onPress={salvar}>
<Text style={estilos.textoBotao}>Salvar Agendamento</Text>
</TouchableOpacity>
</ScrollView>
);
}