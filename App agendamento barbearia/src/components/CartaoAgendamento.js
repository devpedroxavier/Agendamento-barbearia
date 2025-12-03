import React from 'react';
import { View, Text } from 'react-native';
import { estilos } from '../styles/estilos';
import formatarDataHora from '../utils/formatarDataHora';


export default function CartaoAgendamento({ item }) {
return (
<View style={estilos.cartao}>
<Text style={estilos.tituloCartao}>{item.nomeCliente}</Text>
<Text style={estilos.textoCartao}>{formatarDataHora(item.inicio)} - {formatarDataHora(item.fim)}</Text>
<Text style={estilos.textoServico}>{item.servico}</Text>
</View>
);
}