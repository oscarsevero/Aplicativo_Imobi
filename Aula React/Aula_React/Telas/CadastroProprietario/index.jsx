import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';
import { inserirProprietario } from "../../Servico/ServicoJava";

export default function CadastroProprietario(props) {
  const [nome, setNome] = useState('');
  const [rg, setRg] = useState('');
  const [cpf, setCpf] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');

  const salvar = async () => {
    try {
      const response = await inserirProprietario({
        nome,
        rg,
        cpf,
        endereco,
        telefone,
      });

      if (response?.sucesso) {
        Alert.alert("Proprietário salvo com sucesso!");
      } else {
        Alert.alert("Erro ao salvar proprietário.", response?.erro || '');
      }
    } catch (error) {
      Alert.alert("Erro inesperado ao salvar proprietário.");
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Proprietário</Text>

      <Text style={styles.subtitulo}>Nome:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu Nome Completo"
        onChangeText={setNome}
        value={nome}
        maxLength={100}
      />

      <Text style={styles.subtitulo}>RG:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu RG"
        onChangeText={setRg}
        value={rg}
        maxLength={20}
        keyboardType="numeric"
      />

      <Text style={styles.subtitulo}>CPF:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu CPF"
        onChangeText={setCpf}
        value={cpf}
        maxLength={20}
        keyboardType="numeric"
      />

      <Text style={styles.subtitulo}>Endereço:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu Endereço"
        onChangeText={setEndereco}
        value={endereco}
        maxLength={150}
      />

      <Text style={styles.subtitulo}>Telefone:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu Telefone"
        onChangeText={setTelefone}
        value={telefone}
        maxLength={20}
        keyboardType="phone-pad"
      />

      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  titulo: {
    marginTop: 30,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#154360',
    marginBottom: 20,
  },
  input: {
    marginTop: 10,
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#081534',
    fontSize: 15,
    borderRadius: 10,
    paddingLeft: 10,
    marginBottom: 10,
  },
  subtitulo: {
    fontWeight: "bold",
    color: '#154360',
  },
});
