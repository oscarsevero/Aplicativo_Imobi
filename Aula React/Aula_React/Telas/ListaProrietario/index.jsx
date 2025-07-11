import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import { listarProprietarios, deleteProprietario } from "../../Servico/ServicoJava";

export default function ListaProprietario() {
  const [dados, setDados] = useState([]);

  useEffect(() => {
    (async () => {
      atualizarDados();
    })();
  }, []);

  const atualizarDados = async () => {
    const lista = await listarProprietarios();
    if (lista) setDados(lista);
  };

  const deletar = async (id) => {
    const resposta = await deleteProprietario(id);
    if (resposta?.sucesso) {
      await atualizarDados();
    } else {
      console.error("Erro ao deleta proprietário:", resposta?.erro || "Deu Problema Amigo");
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.containercard}>
      <TouchableOpacity style={styles.card}>
        <View style={styles.cardContent}>
          <View style={styles.cardcoluna}>
            <View style={styles.cardlinha}>
              <Text style={styles.name}>Nome: {item.nome}</Text>
              <Text style={styles.name}>CPF: {item.cpf}</Text>
              <Text style={styles.name}>RG: {item.rg}</Text>
              <Text style={styles.name}>Endereço: {item.endereco}</Text>
              <Text style={styles.name}>Telefone: {item.telefone}</Text>
              <View style={styles.botoesacoes}>
                <TouchableOpacity style={styles.button} activeOpacity={0.7}>
                  <Text style={styles.buttontexto}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.button}
                  activeOpacity={0.7}
                  onPress={() => deletar(item.idProprietario)}
                >
                  <Text style={styles.buttontexto}>Deletar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Lista de Proprietários</Text>
      <FlatList
        data={dados}
        style={{ flex: 1, width: "100%" }}
        keyExtractor={(item) => item.idProprietario?.toString()}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  buttontexto: {
    fontSize: 16,
    color: "#ffffff",
  },
  cardcoluna: {
    flexDirection: "row",
  },
  cardlinha: {
    flexDirection: "column",
  },
  botoesacoes: {
    flexDirection: "row",
    margin: 10,
  },
  cardContent: {
    marginLeft: 20,
    marginTop: 10,
  },
  button: {
    backgroundColor: "#154360",
    width: 100,
    height: 30,
    marginTop: 5,
    marginLeft: 5,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
  textoButton: {
    fontSize: 16,
    color: "#ffffff",
  },
  coluna: {
    flexDirection: "column",
    margin: 10,
  },
  linha: {
    flexDirection: "row",
  },
  containercard: {
    flex: 1,
    width: "90%",
  },
  container: {
    flex: 1,
  },
  texto: {
    textAlign: "center",
    fontSize: 20,
    color: "#154360",
    margin: 20,
  },
  card: {
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
    backgroundColor: "white",
    padding: 10,
    borderRadius: 15,
    width: "100%",
  },
  name: {
    fontSize: 16,
    color: "#154360",
    marginBottom: 5,
  },
});
