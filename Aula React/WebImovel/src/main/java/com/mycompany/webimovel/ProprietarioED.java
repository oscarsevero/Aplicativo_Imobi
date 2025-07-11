package com.mycompany.webimovel;

public class ProprietarioED {

    
    private int idProprietario;
    private String nome;
    private int rg;
    private int cpf;
    private String endereco;
    private int telefone;
    
    
    /**
     * @return the idProprietario
     */
    public int getIdProprietario() {
        return idProprietario;
    }

    /**
     * @param idProprietario the idProprietario to set
     */
    public void setIdProprietario(int idProprietario) {
        this.idProprietario = idProprietario;
    }
    

    // Getters e Setters
    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public int getRg() {
        return rg;
    }

    public void setRg(int rg) {
        this.rg = rg;
    }

    public int getCpf() {
        return cpf;
    }

    public void setCpf(int cpf) {
        this.cpf = cpf;
    }

    public String getEndereco() {
        return endereco;
    }

    public void setEndereco(String endereco) {
        this.endereco = endereco;
    }

    public int getTelefone() {
        return telefone;
    }

    public void setTelefone(int telefone) {
        this.telefone = telefone;
    }
}
