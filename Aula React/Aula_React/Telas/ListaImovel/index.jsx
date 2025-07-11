import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native"
import { useState, useEffect } from "react"
import { getImovelAll, deleteImovel } from "../../Servico/ServicoJava";

export default function ListaImovel(props) {

    const [dados, setDados] = useState([]);
     useEffect(() => {
        (async () => {
            atualizarDados();
        })();   
    }, []);
    const atualizarDados = async () => {
        const listaimovel = await getImovelAll(); 
        setDados(listaimovel);
    }
    const deletar = async (id) => {
        await deleteImovel(id);
        await atualizarDados();
    }

    const listadeimoveis = ({ item }) => (

    <View style={styles.containercard}>
      <TouchableOpacity style={styles.card}>
        <View style={styles.cardContent}>
          <View style={styles.cardcoluna}>
            <View style={styles.cardlinha}>
              <Text style={styles.name}> Nome: {item.Endereco}</Text>
              <Text style={styles.name}> Descricacao: {item.Descricao} </Text>
              <View style={styles.botoesacoes}>
                <TouchableOpacity style={styles.button} activeOpacity={0.7} >
                  <Text style={styles.buttontexto}> Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={() =>  deletar(item.idImovel) }>
                  <Text style={styles.buttontexto}> Deletar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>

    )
    return (
        <View style={styles.container}>
             <Text style={styles.texto} >Lista de Imóveis</Text>

              <FlatList 
                 data = {dados}
                 style= {{flex: 1 , width: '100%'}}
                 keyExtractor={item => item.idImovel}
                 renderItem={listadeimoveis}
              />

        </View>

    )
}

const styles = StyleSheet.create({
    buttontexto: {
        fontSize: 16,
        color: '#ffffff'
    },
    cardcoluna: {
     flexDirection: 'row'
    },
    cardlinha: {
        flexDirection: 'column'
    },
     botoesacoes: {
        flexDirection: 'row',
        margin: 10
    },
    cardContent: {
     marginLeft: 20,
     marginTop: 10,
    },
    button: {
        backgroundColor: '#154360',
        width: 100,
        height: 30,
        marginTop: 5,
        marginLeft: 5,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        marginLeft: 5
    },
    textoButton: {
        fontSize: 16,
        color: '#ffffff'
    },
    coluna: {
     flexDirection: 'column',
     margin: 10
    },
    linha: {
        flexDirection : 'row'
    },
   containercard: {
    flex: 1,
    width: '90%'
   },
   container : {
        flex: 1
   },
    texto : {
        textAlign: 'center' , 
        fontSize : 20 , 
        color: '#154360', 
        margin: 20
    },
    card: {
        marginLeft: 20,
        marginRight: 20,
        marginTop: 20,
        backgroundColor: 'white',
        padding: 10,
        borderRadius: 15,
        width: '100%'
    }
})