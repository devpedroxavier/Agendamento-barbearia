import React from 'react';
import Navegacao from './src/navigation/Navegacao';
import { ProvedorApp } from './src/context/ContextoApp';


export default function App() {
return (
<ProvedorApp>
<Navegacao />
</ProvedorApp>
);
}