
package com.mycompany.webimovel;


public class ImovelED {

    /**
     * @return the idImovel
     */
    public int getIdImovel() {
        return idImovel;
    }

    /**
     * @param idImovel the idImovel to set
     */
    public void setIdImovel(int idImovel) {
        this.idImovel = idImovel;
    }

    /**
     * @return the Endereco
     */
    public String getEndereco() {
        return Endereco;
    }

    /**
     * @param Endereco the Endereco to set
     */
    public void setEndereco(String Endereco) {
        this.Endereco = Endereco;
    }

    /**
     * @return the Valor
     */
    public double getValor() {
        return Valor;
    }

    /**
     * @param Valor the Valor to set
     */
    public void setValor(double Valor) {
        this.Valor = Valor;
    }

    /**
     * @return the Descricao
     */
    public String getDescricao() {
        return Descricao;
    }

    /**
     * @param Descricao the Descricao to set
     */
    public void setDescricao(String Descricao) {
        this.Descricao = Descricao;
    }

    /**
     * @return the Garagem
     */
    public int getGaragem() {
        return Garagem;
    }

    /**
     * @param Garagem the Garagem to set
     */
    public void setGaragem(int Garagem) {
        this.Garagem = Garagem;
    }

    /**
     * @return the QtdDormitorios
     */
    public int getQtdDormitorios() {
        return QtdDormitorios;
    }

    /**
     * @param QtdDormitorios the QtdDormitorios to set
     */
    public void setQtdDormitorios(int QtdDormitorios) {
        this.QtdDormitorios = QtdDormitorios;
    }

    /**
     * @return the ValorCondominio
     */
    public double getValorCondominio() {
        return ValorCondominio;
    }

    /**
     * @param ValorCondominio the ValorCondominio to set
     */
    public void setValorCondominio(double ValorCondominio) {
        this.ValorCondominio = ValorCondominio;
    }

    /**
     * @return the ValorIPTU
     */
    public double getValorIPTU() {
        return ValorIPTU;
    }

    /**
     * @param ValorIPTU the ValorIPTU to set
     */
    public void setValorIPTU(double ValorIPTU) {
        this.ValorIPTU = ValorIPTU;
    }
    
    private int idImovel;
    private String Endereco;
    private double Valor;
    private String Descricao;
    private int Garagem;
    private int QtdDormitorios;
    private double ValorCondominio;
    private double ValorIPTU;
}
