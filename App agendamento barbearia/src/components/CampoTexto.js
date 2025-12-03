import React from 'react';
import { TextInput } from 'react-native';
import { estilos } from '../styles/estilos';


export default function CampoTexto(props) {
return <TextInput style={estilos.entrada} {...props} />;
}