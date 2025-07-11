package com.mycompany.webimovel;

import com.google.gson.Gson;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

@WebServlet("/servicoimovel")
public class Servico extends HttpServlet {

    @Override
    public void service(HttpServletRequest req, HttpServletResponse resp)
            throws IOException {
        String funcao = req.getParameter("funcao");

        switch (funcao) {

            case "listar": {
                try {
                    ImovelED imovelEd = new ImovelED();
                    ImovelRN imovelRn = new ImovelRN();

                    ArrayList<ImovelED> ListaImovel = imovelRn.Selecao(imovelEd);
                    Gson json = new Gson();
                    PrintWriter texto = resp.getWriter();
                    texto.append(json.toJson(ListaImovel));
                    texto.flush();

                } catch (ClassNotFoundException | SQLException ex) {
                    Logger.getLogger(Servico.class.getName()).log(Level.SEVERE, null, ex);
                }
                break;
            }

            case "editar": {
                try {
                    ImovelED imovelEd = new ImovelED();
                    ImovelRN imovelRn = new ImovelRN();

                    imovelEd.setDescricao(req.getParameter("descricao"));
                    imovelEd.setEndereco(req.getParameter("endereco"));
                    imovelEd.setQtdDormitorios(Integer.parseInt(req.getParameter("qtddormitorio")));
                    imovelEd.setValor(Float.parseFloat(req.getParameter("valor")));
                    imovelEd.setValorCondominio(Float.parseFloat(req.getParameter("valorcondominio")));
                    imovelEd.setValorIPTU(Float.parseFloat(req.getParameter("valoriptu")));
                    imovelEd.setIdImovel(Integer.parseInt(req.getParameter("idimovel")));
                    imovelEd.setGaragem(Integer.parseInt(req.getParameter("garagem")));
                    imovelRn.Editar(imovelEd);

                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": true}");
                    texto.flush();

                } catch (ClassNotFoundException | SQLException ex) {
                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": false , \"erro\": \"" + ex.toString() + "\"}");
                    texto.flush();
                }
                break;
            }

            case "deletar": {
                try {
                    ImovelED imovelEd = new ImovelED();
                    ImovelRN imovelRn = new ImovelRN();
                    imovelEd.setIdImovel(Integer.parseInt(req.getParameter("idimovel")));
                    imovelRn.Deletar(imovelEd);

                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": true}");
                    texto.flush();

                } catch (ClassNotFoundException | SQLException ex) {
                    Logger.getLogger(Servico.class.getName()).log(Level.SEVERE, null, ex);
                }
                break;
            }

            case "deletarproprietario": {
                try {
                    ProprietarioED proprietarioEd = new ProprietarioED();
                    ProprietarioRN proprietarioRn = new ProprietarioRN();

                    proprietarioEd.setIdProprietario(Integer.parseInt(req.getParameter("idproprietario")));
                    proprietarioRn.DeletarProprietario(proprietarioEd);

                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": true}");
                    texto.flush();

                } catch (ClassNotFoundException | SQLException ex) {
                    Logger.getLogger(Servico.class.getName()).log(Level.SEVERE, null, ex);
                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": false , \"erro\": \"" + ex.toString() + "\"}");
                    texto.flush();
                }
                break;
            }

            case "inserir2": {
                try {
                    BufferedReader reader = req.getReader();
                    StringBuilder jsonBuilder = new StringBuilder();
                    String line;

                    while ((line = reader.readLine()) != null) {
                        jsonBuilder.append(line);
                    }

                    String json = jsonBuilder.toString();

                    Gson gson = new Gson();
                    ImovelED imovelEd = gson.fromJson(json, ImovelED.class);
                    ImovelRN imovelRn = new ImovelRN();

                    imovelRn.Insercao(imovelEd);

                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": true}");
                    texto.flush();

                } catch (ClassNotFoundException | SQLException ex) {
                    Logger.getLogger(Servico.class.getName()).log(Level.SEVERE, null, ex);
                }
                break;
            }

            case "inserir": {
                try {
                    ImovelED imovelEd = new ImovelED();
                    ImovelRN imovelRn = new ImovelRN();

                    imovelEd.setDescricao(req.getParameter("descricao"));
                    imovelEd.setEndereco(req.getParameter("endereco"));
                    imovelEd.setQtdDormitorios(Integer.parseInt(req.getParameter("qtddormitorio")));
                    imovelEd.setValor(Float.parseFloat(req.getParameter("valor")));
                    imovelEd.setValorCondominio(Float.parseFloat(req.getParameter("valorcondominio")));
                    imovelEd.setValorIPTU(Float.parseFloat(req.getParameter("valoriptu")));
                    imovelEd.setGaragem(Integer.parseInt(req.getParameter("garagem")));
                    imovelRn.Insercao(imovelEd);

                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": true}");
                    texto.flush();

                } catch (ClassNotFoundException | SQLException ex) {
                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": false , \"erro\": \"" + ex.toString() + "\"}");
                    texto.flush();
                }
                break;
            }

            case "inseriproprietario": {
                try {
                    BufferedReader reader = req.getReader();
                    StringBuilder jsonBuilder = new StringBuilder();
                    String line;

                    while ((line = reader.readLine()) != null) {
                        jsonBuilder.append(line);
                    }

                    String json = jsonBuilder.toString();

                    Gson gson = new Gson();
                    ProprietarioED proprietarioEd = gson.fromJson(json, ProprietarioED.class);
                    ProprietarioRN proprietarioRn = new ProprietarioRN();

                    proprietarioRn.InsercaoProprietario(proprietarioEd);

                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": true}");
                    texto.flush();

                } catch (ClassNotFoundException | SQLException ex) {
                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": false , \"erro\": \"" + ex.toString() + "\"}");
                    texto.flush();
                }
                break;
            }

            case "listarproprietarios": {
                try {
                    ArrayList<ProprietarioED> listaProprietarios = new ProprietarioRN().listarProprietarios();
                    Gson gson = new Gson();
                    PrintWriter texto = resp.getWriter();
                    texto.append(gson.toJson(listaProprietarios));
                    texto.flush();
                } catch (ClassNotFoundException | SQLException ex) {
                    PrintWriter texto = resp.getWriter();
                    texto.append("{\"sucesso\": false , \"erro\": \"" + ex.toString() + "\"}");
                    texto.flush();
                }
                break;
            }

        }
    }
}
