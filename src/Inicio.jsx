
import React, {useState, useEffect} from 'react';
import axios from 'axios';
import { Campo } from './componentes/Campo.jsx';
import { Titulo } from './componentes/Titulo.jsx';
import { Conteudo } from './componentes/Conteudo.jsx';

export function Inicio() {

    const [codigos, setCodigos] = useState([]);
    const [conteudos, setConteudos] = useState({});

    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        async function buscarLivros() { // Função para buscar os livros
            setCarregando(true);
            try {
                const resposta = await axios.get('http://localhost:4000/api');
                const dados = resposta.data;
                setCodigos(Object.keys(dados));
                setConteudos(dados);
            } catch (erro) {
                setErro("Erro ao carregar os dados");
                console.error(erro);
            } finally {
                setCarregando(false);
            }
        }
        buscarLivros();
    }, []);

    // Exibe mensagens de carregamento ou erro antes de renderizar o conteúdo
    if (carregando) { // Se o estado de carregamento for true, exibe uma mensagem de carregamento
      return <p>Carregando...</p>;
    }
    if (erro) { // Se o estado de erro não for null, exibe a mensagem de erro
      return <p>{erro}</p>;
    }


  return (
    <div>
      <Titulo nome="Meu Título da pagina" imagem="https://i.ibb.co/pvxTtvsw/livros-Banner.jpg" />
      <Campo>
        {codigos.map(function (codigo) { // Mapeia os códigos dos livros para renderizar o conteúdo de cada livro}
          return (<Conteudo
            key={codigo} // Define a chave única para cada componente Conteudo usando o código do livro
            capa={conteudos[codigo].capa} // Passa a URL da capa do livro
            titulo={conteudos[codigo].titulo} // Passa o título do livro
            genero={conteudos[codigo].genero} // Passa o gênero do livro
            ano={conteudos[codigo].ano} // Passa o ano de publicação do livro
            autor={conteudos[codigo].autor} // Passa o autor do livro
          />);
        })}
      </Campo>
    </div>
  );
}
