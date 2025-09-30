import { useState, useEffect } from "react";
import axios from "axios";
const Produtos = () => {

  //DECLARANDO A URL DA API QUE SERÁ CONSUMIDA
  const API_URL = "http://localhost:5001/produto";

  //DECLARANDO O HOOK USESTATE -MANIPULA O ESTADO DA VARIAVEL
  const [produtos, setProdutos] = useState([]);
  const [novoProduto, setNovoProduto] = useState({ nome: "", descricao: "" });
  const [editar, setEditar] = useState(false);

  //CADASTRAR PRODUTOS
  const cadastrarProduto = async () => {
    if (!novoProduto.nome || !novoProduto.descricao || !novoProduto.fabricante || !novoProduto.quantidade || !novoProduto.valor) {
      alert("campo Obrigatório");
      return;
    }

    //tratamento de erros com try/catch
    try {
      //função axiso que vai pegar a api do servidor
      const response = await axios.post(API_URL, novoProduto);
      setProdutos([...produtos, response.data]);
      setNovoProduto({ nome: "", descricao: "" , fabricante:"", quantidade:"", valor:""});
      setEditar(false);
    } catch (error) {
      console.log("Erro ao criar o produto", error);
    }
  };

  //EFEITO PARA LISTAR OS PRODUTOS CADASTRADOS
  useEffect(() => {
    consultarProdutos();
  });

  //CONSULTAR PRODUTOS
  const consultarProdutos = async () => {
    try {
      const response = await axios.get(API_URL);
      setProdutos(response.data);
    } catch (error) {
      console.log("Erro ao bucar um produto", error);
    }
  };

  //ALTERAR PRODUTO
  const alterarProduto = async () => {
    if (!novoProduto.nome || !novoProduto.descricao || !novoProduto.fabricante || !novoProduto.quantidade || !novoProduto.valor) {
      alert("campo Obrigatório");
      return;
    }

    //tratamento de erros com try/catch
    try {
      const response = await axios.put(
        `${API_URL}/${novoProduto.id}`,
        novoProduto
      );
      setProdutos(
        produtos.map((produto) =>
          produto.id === novoProduto.id ? response.data : produto
        )
      );
      setNovoProduto({ nome: "", descricao: "", fabricante:"", quantidade:"", valor:"" });
      setEditar(false);
    } catch (error) {
      console.log("Erro ao atualizar o produto", error);
    }
  };

  //DELETAR PRODUTO
  const deletaProduto = async (id) => {
    if (window.confirm("Tem certeza que deseja deletar este produto?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        setProdutos(produtos.filter((produto) => produto.id !== id));
      } catch (error) {
        console.log("erro ao excluir um produto", error);
      }
    } else {
      // O usuário clicou em "Cancelar", a exclusão não acontece.
      console.log("Exclusão do produto cancelada.");
    }
  };

  //METODO DE ALTERAR
  const handleEditar = (produto) => {
    setNovoProduto(produto); //useState de alteração do produto
    setEditar(true); //useState habilitado para alterar
  };

  //METODO SUBMIT QUE VAI ATUALIZAR BOTÃO O FORMULARIO
  const handleSubmit = () => {
    if (editar) {
      alterarProduto();
    } else {
      cadastrarProduto();
    }
  };
  return (

    //FORMULARIO ESTILIZADO COM TAILWINDCSS
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Cadastro de Produtos</h1>
      <form className="mb-4">
        <div className="mb-2">
          <label
            htmlFor="nome"
            className="block text-sm font-medium text-gray700"
          >
            Nome
          </label>
          <input
            type="text"
            id="nome"
            placeholder="Nome"
            value={novoProduto.nome}
            onChange={(e) =>
              setNovoProduto({ ...novoProduto, nome: e.target.value })
            }
            className="mt-1 p-2 border rounded w-full"
          />
        </div>
        <div className="mb-2">
          <label
            htmlFor="descricao"
            className="block text-sm font-medium text-gray700"
          >
            Descrição
          </label>
          <input
            type="text"
            id="descricao"
            placeholder="Descrição"
            value={novoProduto.descricao}
            onChange={(e) =>
              setNovoProduto({ ...novoProduto, descricao: e.target.value })
            }
            className="mt-1 p-2 border rounded w-full"
          />
        </div>
         <div className="mb-2">
          <label
            htmlFor="descricao"
            className="block text-sm font-medium text-gray700"
          >
            Fabricante
          </label>
          <input
            type="text"
            id="fabricante"
            placeholder="Fabricante"
            value={novoProduto.fabricante}
            onChange={(e) =>
              setNovoProduto({ ...novoProduto, fabricante: e.target.value })
            }
            className="mt-1 p-2 border rounded w-full"
          />
        </div>
         <div className="mb-2">
          <label
            htmlFor="quantidade"
            className="block text-sm font-medium text-gray700"
          >
            Quantidade
          </label>
          <input
            type="text"
            id="quantidade"
            placeholder="Quantidade"
            value={novoProduto.quantidade}
            onChange={(e) =>
              setNovoProduto({ ...novoProduto, quantidade: e.target.value })
            }
            className="mt-1 p-2 border rounded w-full"
          />
        </div>
         <div className="mb-2">
          <label
            htmlFor="valor"
            className="block text-sm font-medium text-gray700"
          >
            Valor
          </label>
          <input
            type="text"
            id="valor"
            placeholder="Valor"
            value={novoProduto.valor}
            onChange={(e) =>
              setNovoProduto({ ...novoProduto, valor: e.target.value })
            }
            className="mt-1 p-2 border rounded w-full"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          {editar ? "Alterar" : "Cadastrar"}
        </button>
      </form>
      <ul>
        {produtos.map((produto) => (
          <li
            key={produto.id}
            className="border p-2 mb-2 rounded flex items-center justifybetween"
          >
            <div>
              <strong className="font-semibold">Nome: {produto.nome}</strong>{" "}<br/>
              Descrição: {produto.descricao}<br/>Fabricante: {produto.fabricante}<br/>Quantidade: {produto.quantidade}
              <br/>Valor: {produto.valor}
            </div>
            <div>
              <button
                onClick={() => handleEditar(produto)}
                className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-2
rounded mr-2"
              >
                Editar
              </button>
              <button
                onClick={() => deletaProduto(produto.id)}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded "
              >
                Deletar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Produtos;
