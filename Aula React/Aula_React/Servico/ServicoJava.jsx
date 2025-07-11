import { URLbase } from './BaseUrl';

export const listarProprietarios = async () => {
  try {
    const response = await fetch(`${URLbase}/servicoimovel?funcao=listarproprietarios`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao listar proprietários:', error);
  }
};

export const inserirProprietario = async (proprietario) => {
  try {
    const response = await fetch(`${URLbase}/servicoimovel?funcao=inseriproprietario`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify(proprietario),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao cadastrar proprietário:', error);
  }
};

export const deleteImovel = async (idImovel) => {
  try {
    const response = await fetch(`${URLbase}/servicoimovel?funcao=deletar&idimovel=${idImovel}`);
  } catch (error) {
    console.error('Erro ao deletar imóvel:', error);
  }
};

export const deleteProprietario = async (idProprietario) => {
  try {
    const response = await fetch(`${URLbase}/servicoimovel?funcao=deletarproprietario&idproprietario=${idProprietario}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao deletar proprietário:', error);
  }
};

export const getImovelAll = async () => {
  try {
    const response = await fetch(`${URLbase}/servicoimovel?funcao=listar`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao listar imóveis:', error);
  }
};

export const addImovel = async (
  ldescricao,
  lendereco,
  lqtddormitorio,
  lvalor,
  lvalorcondominio,
  lvaloriptu,
  lgaragem
) => {
  try {
    const response = await fetch(`${URLbase}/servicoimovel?funcao=inserir2`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json; charset=UTF-8',
      },
      body: JSON.stringify({
        Descricao: ldescricao,
        Endereco: lendereco,
        QtdDormitorios: lqtddormitorio,
        Valor: lvalor,
        ValorCondominio: lvalorcondominio,
        ValorIPTU: lvaloriptu,
        Garagem: lgaragem,
      }),
    });
  } catch (error) {
    console.error('Erro ao adicionar imóvel:', error);
  }
};
