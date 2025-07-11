package com.mycompany.webimovel;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

public class Conexao {
    
    String local= "bancoaula2.mysql.dbaas.com.br";
    String banco = "bancoaula2";
    String usuario = "bancoaula2";
    String senha = "Protasio@2025";
    
    private Connection Conectar() 
         throws ClassNotFoundException, SQLException
    {
        Connection con;
        String driveName = "com.mysql.jdbc.Driver";
        Class.forName(driveName);
        String stringconexao = "jdbc:mysql://" + local + "/" + banco;
        con = DriverManager.getConnection(stringconexao, usuario, senha);
        return con;
    
    }
    
    public ResultSet ExecutarQuery(String sql) 
            throws ClassNotFoundException, SQLException
    {
        ResultSet rs;
        Statement stmt = Conectar().createStatement();
        rs =  stmt.executeQuery(sql);
        return rs;
    }
    
    public boolean Executar(String sql)
            throws ClassNotFoundException, SQLException
    {
         Statement stmt = Conectar().createStatement();
         return stmt.execute(sql);
    }
            
    
}
