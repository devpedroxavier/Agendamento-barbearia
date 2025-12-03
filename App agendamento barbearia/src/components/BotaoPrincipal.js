import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { estilos } from '../styles/estilos';


export default function BotaoPrincipal({ children, onPress }) {
return (
<TouchableOpacity style={estilos.botaoPrincipal} onPress={onPress}>
<Text style={estilos.textoBotao}>{children}</Text>
</TouchableOpacity>
);
}