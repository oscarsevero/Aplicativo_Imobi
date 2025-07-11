import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./Telas/Home";
import CadImovel from "./Telas/CadastroImovel";
import ListaImovel from "./Telas/ListaImovel";
import CadastroProprietario from "./Telas/CadastroProprietario";
import ListaProrietario from "./Telas/ListaProrietario"; 

export default function App() {

  const Stack = createStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home' >
        <Stack.Screen name='Home' component={Home} /> 
        <Stack.Screen name='Cadastro de Imóvel' component={CadImovel} />
        <Stack.Screen name='Lista de Imovel' component={ListaImovel} />
        <Stack.Screen name='Lista de Cadastro Proprietarios' component={CadastroProprietario} /> 
        <Stack.Screen name="Lista Proprietario" component={ListaProrietario} />
      </Stack.Navigator> 
    </NavigationContainer>
  
  );
}
