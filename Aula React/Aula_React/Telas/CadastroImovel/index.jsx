import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";
import { addimovel }  from "../../Servico/ServicoJava";

export default function CadImovel( props ){   

    const [endereco, setendereco] = useState('');
    const [descricao, setdescricao] = useState('');
    const [qtdormitorio, setqtdormitorio] = useState('');
    const [vlimovel, setvlimovel] = useState('');
    const [vlcondominio, setvlcondominio] = useState('');
    const [vliptu, setviptu] = useState('');
    const [qtdgaragem, setqtdgaragem] = useState('');

    const Salvar =  () => {
       addimovel(descricao,
                 endereco,
                 qtdormitorio,
                 vlimovel,
                 vlcondominio,
                 vliptu,
                 qtdgaragem);
        Alert.alert("Imóvel salvo com sucesso");
        props.navigation.navigate('Lista de Imovel');
        

    }

    return (
        <View style={styles.container}>
            <Text style={styles.titulo} >Cadastro de Imóvel</Text>

            <Text style={styles.subtitulo}>Endereço:</Text>
            <TextInput
               style={styles.input}
               placeholder="Digite seu endereço"
               onChangeText={setendereco}
               value={endereco}
               maxLength={100}
            />

            <Text style={styles.subtitulo}>Descrição Imóvel:</Text>
            <TextInput
               style={styles.input}
               onChangeText={setdescricao}
               value={descricao}               
               placeholder="Digite a descricao do imóvel"
               maxLength={150}
            />

            <Text style={styles.subtitulo}>Qtd. Dormitório:</Text>
            <TextInput
               style={styles.input}
               onChangeText={setqtdormitorio}
               value={qtdormitorio}  
               placeholder="Qtd dormitorios"
               keyboardType="numeric"
               maxLength={5}
            />

            <Text style={styles.subtitulo}>Valor do Imóvel:</Text>
            <TextInput
               style={styles.input}
               placeholder="Digite o valor do imóvel"
               onChangeText={setvlimovel}
               value={vlimovel}  
               keyboardType="numeric"
               maxLength={10}
            />

           <Text style={styles.subtitulo}>Valor do Condomínio:</Text>
           <TextInput
               style={styles.input}
               placeholder="Digite o valor do condomínio"
               onChangeText={setvlcondominio}
               value={vlcondominio}                 
               keyboardType="numeric"
               maxLength={10}
            />

            <Text style={styles.subtitulo}>Valor do IPTU:</Text>
            <TextInput
               style={styles.input}
               placeholder="Digite o valor de Iptu"
               onChangeText={setviptu}
               value={vliptu}  
               keyboardType="numeric"
               maxLength={10}
            />

            <Text style={styles.subtitulo}>Qtd. Garagens:</Text>
            <TextInput
               style={styles.input}
               placeholder="Digite a quantidade de garagens"
               onChangeText={setqtdgaragem}
               value={qtdgaragem}                 
               keyboardType="numeric"
               maxLength={10}
            />

            <TouchableOpacity style={styles.botao} activeOpacity={0.7} onPress={Salvar} >
                <Text style={styles.buttontexto}> Salvar</Text>  
            </TouchableOpacity>

        </View>
    )

}

const styles = StyleSheet.create({
    botao: {
        backgroundColor: '#154360',
        height: 40,
        width: '40%',
        marginLeft: 25,
        borderRadius: 20
    },
    buttontexto : {
        fontSize: 16,
        color: '#ffffff',
        textAlign: 'center',
        paddingTop: 10
    },
    subtitulo: {
        marginLeft: 25,
        fontWeight: "bold",
        color: '#154360',
    },
    input: {
        width: '90%',
        height: 50,
        marginLeft: 20,
        marginRight: 20,
        borderWidth: 1,
        borderColor: '#081534',
        fontSize: 15,
        borderRadius: 10,
        marginBottom: 10
    },
    container : {
        flex: 1,
        backgroundColor: '#ebf0f7',
        padding: 20
    },
    titulo : {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#154360',
        marginBottom: 20
    }
})