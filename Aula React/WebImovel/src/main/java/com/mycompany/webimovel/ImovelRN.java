package com.mycompany.webimovel;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;

public class ImovelRN {
    
    public void Deletar(ImovelED imovel) 
           throws ClassNotFoundException, SQLException
    {
       Conexao con = new Conexao();
       String sql = "delete FROM Imovel where idmovel=" + imovel.getIdImovel(); 
       con.Executar(sql);    
    }
    
    public void Editar(ImovelED imovel) 
            throws ClassNotFoundException, SQLException
    {
        Conexao con = new Conexao();
        String sql = "update Imovel set  " +
                     " descricao='" + imovel.getDescricao() + "'," +
                     " Endereco = '" + imovel.getEndereco() + "' ," +
                     " gsragem=" + imovel.getGaragem() + " ," +
                     " valor='" + imovel.getValor() + "'' , +" +
                     " valoriptu='" + imovel.getValorIPTU() + "' ," +
                     " valorcondominio='" + imovel.getValorCondominio() + "'" +
                     " where idmovel=" + imovel.getIdImovel();
        con.Executar(sql);
    }
    
    public void Insercao(ImovelED imovel) 
         throws ClassNotFoundException, SQLException
    {
        Conexao con = new Conexao();
        String sql = "insert into Imovel (descricao, Endereco, gsragem," +
                     " valor, valoriptu,valorcondominio, qtddormitorio) values " +
                     " ('" + imovel.getDescricao() + "', " +
                     "'" + imovel.getEndereco() + "'," +
                     " " + imovel.getGaragem() + "," + 
                     imovel.getValor() + "," +  
                     imovel.getValorIPTU() + ", " +
                     imovel.getValorCondominio() + ", " +
                     imovel.getQtdDormitorios() + ")";
        con.Executar(sql);
    }
    
    public ArrayList<ImovelED> Selecao(ImovelED Imoveled) 
            throws ClassNotFoundException, SQLException
    {
       ArrayList<ImovelED> ListaImovel = new ArrayList<ImovelED>();
       Conexao con = new Conexao();
       String sql = "SELECT * FROM Imovel";       
       ResultSet rs = con.ExecutarQuery(sql);
       
       while (rs.next())
       {
           ImovelED imovel = new ImovelED();
           imovel.setDescricao(rs.getString("descricao"));
           imovel.setEndereco(rs.getString("Endereco"));
           imovel.setIdImovel(rs.getInt("idmovel"));
           imovel.setGaragem(rs.getInt("gsragem"));
           imovel.setValor(rs.getDouble("valor"));
           imovel.setValorIPTU(rs.getDouble("valoriptu"));
           imovel.setValorCondominio(rs.getDouble("valorcondominio"));
           ListaImovel.add(imovel);           
       }
       
       return ListaImovel;
    }
    
}
