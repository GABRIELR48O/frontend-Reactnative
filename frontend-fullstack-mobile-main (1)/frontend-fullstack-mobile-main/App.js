import React, { useState, useEffect } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { styles } from './styles';

const API_URL = 'https://backend-fullstack1.onrender.com/gamers';

export default function App() {
  const [todosGamers, setTodosGamers] = useState([]);
  const [gamers, setGamers] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState({ texto: '', erro: false });

  const [idEdicao, setIdEdicao] = useState(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');
  const [buscaNome, setBuscaNome] = useState('');

  async function fazerRequisicao(url, opcoes = {}) {
    const resposta = await fetch(url, opcoes);

    if (!resposta.ok) {
      const erro = await resposta.json().catch(() => ({}));
      throw new Error(erro.mensagem || 'Não foi possível concluir a operação');
    }

    if (resposta.status === 204) {
      return null;
    }

    return resposta.json();
  }

  function mostrarMensagem(texto, erro = false) {
    setMensagem({ texto, erro });
  }

  async function listarGamers() {
    setCarregando(true);
    mostrarMensagem('Carregando gamers...');
    try {
      const dados = await fazerRequisicao(API_URL);
      setTodosGamers(dados);
      setGamers(dados);
      if (dados.length === 0) {
        mostrarMensagem('Nenhum gamer cadastrado');
      } else {
        mostrarMensagem(`${dados.length} gamer(s) encontrado(s)`);
      }
    } catch (erro) {
      setTodosGamers([]);
      setGamers([]);
      mostrarMensagem(erro.message, true);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    listarGamers();
  }, []);

  function buscarGamerPorNome() {
    const termo = buscaNome.trim().toLowerCase();
    if (!termo) {
      mostrarMensagem('Informe um nome para realizar a busca', true);
      return;
    }

    const filtrados = todosGamers.filter((item) =>
      item.nome.toLowerCase().includes(termo)
    );

    setGamers(filtrados);
    if (filtrados.length === 0) {
      mostrarMensagem('Nenhum gamer encontrado com esse nome', true);
    } else {
      mostrarMensagem(`${filtrados.length} gamer(s) encontrado(s)`);
    }
  }

  function limparBusca() {
    setBuscaNome('');
    setGamers(todosGamers);
    if (todosGamers.length === 0) {
      mostrarMensagem('Nenhum gamer cadastrado');
    } else {
      mostrarMensagem(`${todosGamers.length} gamer(s) encontrado(s)`);
    }
  }

  async function salvarGamer() {
    if (!nome.trim() || !email.trim()) {
      mostrarMensagem('Preencha nome e e-mail', true);
      return;
    }

    const gamer = {
      nome: nome.trim(),
      email: email.trim(),
    };

    if (idade.trim() !== '') {
      gamer.idade = Number(idade);
    }

    const estaEditando = Boolean(idEdicao);
    const url = estaEditando ? `${API_URL}/${idEdicao}` : API_URL;
    const metodo = estaEditando ? 'PUT' : 'POST';

    try {
      await fazerRequisicao(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gamer),
      });

      limparFormulario();
      setBuscaNome('');
      mostrarMensagem(estaEditando ? 'Gamer atualizado' : 'Gamer cadastrado');
      await listarGamers();
    } catch (erro) {
      mostrarMensagem(erro.message, true);
    }
  }

  async function carregarGamerParaEdicao(id) {
    try {
      const gamer = await fazerRequisicao(`${API_URL}/${id}`);
      setIdEdicao(gamer._id);
      setNome(gamer.nome);
      setEmail(gamer.email);
      setIdade(gamer.idade != null ? String(gamer.idade) : '');
    } catch (erro) {
      mostrarMensagem(erro.message, true);
    }
  }

  function limparFormulario() {
    setIdEdicao(null);
    setNome('');
    setEmail('');
    setIdade('');
  }

  function excluirGamer(id) {
    Alert.alert('Excluir gamer', 'Deseja excluir este gamer?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await fazerRequisicao(`${API_URL}/${id}`, { method: 'DELETE' });
            limparFormulario();
            setBuscaNome('');
            mostrarMensagem('Gamer excluído');
            await listarGamers();
          } catch (erro) {
            mostrarMensagem(erro.message, true);
          }
        },
      },
    ]);
  }

  const cabecalhoLista = (
    <View>
      {/* Painel do Formulário */}
      <View style={styles.painel}>
        <Text style={styles.subtitulo}>
          {idEdicao ? 'Editar gamer' : 'Novo gamer'}
        </Text>

        <Text style={styles.label}>Nome</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Idade (opcional)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 25"
          value={idade}
          onChangeText={setIdade}
          keyboardType="numeric"
        />

        <View style={styles.acoesFormulario}>
          <TouchableOpacity style={styles.botao} onPress={salvarGamer}>
            <Text style={styles.textoBotao}>
              {idEdicao ? 'Salvar alterações' : 'Cadastrar'}
            </Text>
          </TouchableOpacity>

          {idEdicao && (
            <TouchableOpacity
              style={styles.botaoSecundario}
              onPress={limparFormulario}
            >
              <Text style={styles.textoBotaoSecundario}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Painel de Busca por Nome */}
      <View style={styles.painel}>
        <Text style={styles.subtitulo}>Gamers cadastrados</Text>

        <View style={styles.linhaBusca}>
          <TextInput
            style={styles.inputBusca}
            placeholder="Buscar por nome"
            value={buscaNome}
            onChangeText={setBuscaNome}
          />
          <TouchableOpacity style={styles.botao} onPress={buscarGamerPorNome}>
            <Text style={styles.textoBotao}>Buscar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.botaoSecundario}
            onPress={limparBusca}
          >
            <Text style={styles.textoBotaoSecundario}>Limpar</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Mensagem de status */}
      {mensagem.texto !== '' && (
        <Text
          style={[
            styles.mensagem,
            mensagem.erro && styles.mensagemErro,
          ]}
        >
          {mensagem.texto}
        </Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>Gerenciador de Gamers</Text>
        <Text style={styles.headerSubtitulo}>
          Cadastro, consulta, edição e exclusão
        </Text>
      </View>

      <FlatList
        data={gamers}
        keyExtractor={(item) => item._id}
        ListHeaderComponent={cabecalhoLista}
        ListEmptyComponent={
          carregando ? (
            <ActivityIndicator
              size="large"
              color="#1f5c45"
              style={{ marginTop: 20 }}
            />
          ) : null
        }
        keyboardShouldPersistTaps="handled"
        refreshing={carregando}
        onRefresh={listarGamers}
        contentContainerStyle={styles.listaConteudo}
        renderItem={({ item }) => (
          <View style={styles.itemCard}>
            <Text style={styles.itemTitulo}>{item.nome}</Text>
            <Text style={styles.itemTexto}>E-mail: {item.email}</Text>
            <Text style={styles.itemTexto}>
              Idade: {item.idade ?? 'Não informada'}
            </Text>
            <Text style={styles.itemId}>ID: {item._id}</Text>

            <View style={styles.acoesItem}>
              <TouchableOpacity
                style={styles.botaoEditar}
                onPress={() => carregarGamerParaEdicao(item._id)}
              >
                <Text style={styles.textoBotaoPequeno}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoPerigo}
                onPress={() => excluirGamer(item._id)}
              >
                <Text style={styles.textoBotaoPequeno}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}