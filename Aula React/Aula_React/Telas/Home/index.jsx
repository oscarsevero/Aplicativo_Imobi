import { StyleSheet, View , Text , Image, TouchableOpacity, Alert} from 'react-native';

export default function Home(props) {

  const chamarTela = () => {
      props.navigation.navigate('Cadastro de Imóvel');
  }

  const chamarLista = () => {
      props.navigation.navigate('Lista de Imovel');
  }

  const ListaProprietario = () => {
      props.navigation.navigate('Lista de Cadastro Proprietarios');
  }

  
  const ListaProprietarios = () => {
      props.navigation.navigate('Lista Proprietario');
  }
 
 
  return (
    <View style={styles.container}>

        <Image 
          source={require('../../assets/protasio.png')}
          style={styles.imagem}
        />

        <TouchableOpacity style={styles.botao} activeOpacity={0.7} onPress={chamarTela}>
            <Text style={styles.buttontexto}> Cadastro de Imóvel</Text>  
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} activeOpacity={0.7} onPress={chamarLista}>
            <Text style={styles.buttontexto}> Lista de Imóvel</Text>  
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} activeOpacity={0.7} onPress={ListaProprietario}>
            <Text style={styles.buttontexto}> Cadastrar Proprietarios </Text>  
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} activeOpacity={0.7} onPress={ListaProprietarios}>
            <Text style={styles.buttontexto}> Lista Proprietario </Text>  
        </TouchableOpacity>

    </View>
  ); 
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagem : {
    width : 200,
    height: 200,
    alignItems: 'center',
    marginBottom: 30
  },
  botao: {
    backgroundColor: '#154360',
    width: '90%',
    margin: 10,
    height: 60,
    borderRadius: 20
  },
  buttontexto : {
    fontFamily: 'Arial',
    fontSize: 20,
    textAlign: 'center',
    paddingTop: 15,
    color: 'white'
  }
});
