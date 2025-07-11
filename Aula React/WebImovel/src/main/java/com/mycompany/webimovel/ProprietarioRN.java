package com.mycompany.webimovel;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

public class ProprietarioRN {

    public void InsercaoProprietario(ProprietarioED proprietario) 
            throws ClassNotFoundException, SQLException {

        Conexao con = new Conexao();

        String sql = "INSERT INTO proprietario (nome, rg, cpf, endereco, telefone) VALUES (" +
                     "'" + proprietario.getNome() + "'," +
                     "'" + proprietario.getRg() + "'," +
                     "'" + proprietario.getCpf() + "'," +
                     "'" + proprietario.getEndereco() + "'," +
                     "'" + proprietario.getTelefone() + "')";

        con.Executar(sql);
    }

    public ArrayList<ProprietarioED> listarProprietarios() 
            throws ClassNotFoundException, SQLException {

        ArrayList<ProprietarioED> lista = new ArrayList<>();
        Conexao con = new Conexao();
        String sql = "SELECT * FROM proprietario";

        ResultSet rs = con.ExecutarQuery(sql);

        while (rs.next()) {
            ProprietarioED proprietario = new ProprietarioED();

            proprietario.setIdProprietario(rs.getInt("idproprietario"));
            proprietario.setNome(rs.getString("nome"));
            proprietario.setRg(rs.getInt("rg"));
            proprietario.setCpf(rs.getInt("cpf"));
            proprietario.setEndereco(rs.getString("endereco"));
            proprietario.setTelefone(rs.getInt("telefone"));
            lista.add(proprietario);
        }

        return lista;
    }

    public void DeletarProprietario(ProprietarioED proprietario) 
            throws ClassNotFoundException, SQLException {

        Conexao con = new Conexao();
        String sql = "DELETE FROM proprietario WHERE idproprietario = " + proprietario.getIdProprietario();
        con.Executar(sql);
    }
}
