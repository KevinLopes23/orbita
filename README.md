<div align="center">

<img src="assets/icon.svg" width="88" alt="Ícone do Órbita">

# Órbita

**Plataforma de estudo pessoal contínuo: uma trilha base e módulos de temas atuais que vão sendo liberados conforme você conclui.**

A trilha base tem seis fases (cloud, arquitetura, infra, sistemas distribuídos), cada uma uma estrela no mapa, que fecha quando você cumpre as semanas e os requisitos: o curso obrigatório e, nas fases de certificação, a prova. Ao lado ficam os **módulos atuais**: IA no dia a dia do dev, segurança, agentes e MCP, .NET e Node atuais, front moderno, testes, dados e mais. Cada fase ou módulo concluído libera o próximo, e quando a fila acaba o Claude cria um módulo novo sobre o tema que você pedir.

[**Abrir o Órbita**](https://kevinlopes23.github.io/orbita/) · funciona no navegador, instala como app e roda offline

</div>

![Painel do Órbita no tema escuro](docs/screenshots/painel.png)

## O que tem

| | |
|---|---|
| **Painel** | Mapa estelar das seis fases com o progresso de cada uma, missão do dia, contagem para a próxima prova, sequência de dias, alerta de ritmo e um observatório das últimas 20 semanas. |
| **Trilha** | Semanas com tarefas do dia, vídeos e leituras, agenda da semana (.csv e Google Agenda). No topo de cada fase, o bloco **Para concluir esta fase**: escolha o curso obrigatório entre opções da Udemy bem avaliadas (áudio em português ou inglês com legenda), acompanhe o progresso e marque a prova. |
| **Módulos atuais** | Catálogo de temas atuais em módulos de 3 a 4 semanas (estudo, prática e entrega). Você começa com três, libera mais conforme conclui, pode adicionar na hora ou pedir ao Claude um módulo novo. |
| **Foco** | Pomodoro ligado à tarefa, que soma no seu tempo de estudo. |
| **Revisão** | Cartas de repetição espaçada, inclusive geradas pelo Claude a partir das suas notas e dos erros do simulado. |
| **Simulado** | Prova cronometrada no estilo AWS SAA-C03, Terraform Associate, CKA ou System Design, com nota por domínio. |
| **Inglês** | Entrevista técnica em inglês com o Claude, por texto ou voz, com feedback no final. |
| **Biblioteca** | Livros, cursos, canais e documentação da trilha, com selo de idioma e preço. |
| **Ajustes** | Seu nome, um parágrafo sobre você (vai junto em todo pedido ao Claude), chave da API, backup em .json e listas próprias. |

<table>
<tr>
<td width="50%"><img src="docs/screenshots/modulos.png" alt="Catálogo de módulos atuais"></td>
<td width="50%"><img src="docs/screenshots/modulo.png" alt="Um módulo atual aberto"></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/trilha.png" alt="Trilha com o resumo da fase"></td>
<td width="50%"><img src="docs/screenshots/requisitos.png" alt="Requisitos da fase com opções de curso"></td>
</tr>
<tr>
<td><img src="docs/screenshots/painel-claro.png" alt="Painel no tema claro"></td>
<td><img src="docs/screenshots/ajustes.png" alt="Ajustes com perfil e conexão do Claude"></td>
</tr>
</table>

<p align="center">
<img src="docs/screenshots/celular-painel.png" width="260" alt="Painel no celular">&nbsp;&nbsp;
<img src="docs/screenshots/celular-trilha.png" width="260" alt="Trilha no celular">
</p>

> Os prints usam dados de exemplo.

## Instalar como app

O Órbita é um PWA: abra o link e instale.

- **Chrome ou Edge no computador:** ícone de instalar na barra de endereço, ou o botão **Instalar app** na barra lateral.
- **Android:** menu do Chrome, **Instalar app**.
- **iPhone:** Safari, Compartilhar, **Adicionar à Tela de Início**.

Depois de instalado, abre em janela própria e funciona sem internet. O progresso fica salvo no navegador; use **Ajustes > Baixar backup** para levar para outro aparelho.

## O Claude dentro do app

As funções de IA (simulado, entrevista em inglês, explicações, cartas) funcionam de três jeitos:

1. **Dentro do claude.ai**, como artefato: usa a sua conta, sem configurar nada.
2. **No site ou no app instalado**, com uma chave da API da Anthropic em **Ajustes > Claude**. A chave fica só no seu navegador, não entra no backup e só é enviada para `api.anthropic.com`. O uso é cobrado na sua conta da API; o Haiku é a opção mais barata.
3. **Sem chave**: **Copiar pedido** ou **Abrir no claude.ai** levam o prompt pronto para o chat.

## Rodar localmente

Não tem build nem dependência. Qualquer servidor estático serve:

```bash
git clone https://github.com/KevinLopes23/orbita.git
cd orbita
python -m http.server 8080
# abra http://localhost:8080
```

## Estrutura

```
index.html            página e casca
assets/app.css        visual (tema claro e escuro)
assets/data.js        trilha base: fases, semanas, tarefas, biblioteca
assets/modules.js     catálogo dos módulos atuais
assets/app.js         lógica: progresso, cursos, simulado, foco, revisão, IA
manifest.webmanifest  dados do app instalável
sw.js                 cache para funcionar offline
```

Para adicionar um módulo fixo, inclua no `CATALOG` de `assets/modules.js`. Para mudar a trilha base, edite `assets/data.js`.

## Publicação

Hospedado de graça no GitHub Pages, servindo a branch `main` na raiz. Cada push publica uma versão nova em cerca de um minuto.

## Licença

[MIT](LICENSE)
