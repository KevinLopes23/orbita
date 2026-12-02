<div align="center">

<img src="assets/icon.svg" width="88" alt="Ícone do Órbita">

# Órbita

**Plataforma de estudo pessoal com um plano de 365 dias: você abre o app e ele diz exatamente o que estudar hoje.**

Cada dia é uma sessão de estudo com tarefa, tempo, vídeos e leituras, sempre em ordem, do Dia 1 ao Dia 365. A trilha base (cloud com AWS, arquitetura, infra e Kubernetes, sistemas distribuídos) vem intercalada com módulos de temas atuais: IA no dia a dia do dev, segurança, agentes e MCP, .NET e Node atuais, front moderno, testes, dados, platform engineering e mais. Nada fica solto. Depois do Dia 365, o Claude monta os próximos dias sobre o tema que você pedir.

[**Abrir o Órbita**](https://kevinlopes23.github.io/orbita/) · funciona no navegador, instala como app e roda offline

</div>

![Painel do Órbita no tema escuro](docs/screenshots/painel.png)

## O que tem

| | |
|---|---|
| **Painel** | **Dia N de 365** em destaque com o que fazer hoje, os próximos dias, alerta de ritmo, data prevista do Dia 365, contagem para a próxima prova e o mapa estelar das fases. |
| **Plano (Trilha)** | Os 365 dias agrupados por semana, com uma faixa de 365 quadrados que mostra o ano inteiro. Cada fase da trilha base abre com os **requisitos para concluir**: o curso obrigatório (opções da Udemy em português ou inglês com legenda) e, nas fases de certificação, a prova. Agenda da semana em .csv e Google Agenda. |
| **Módulos atuais** | Temas atuais em blocos de 3 a 4 semanas (estudo, prática e entrega), já encaixados no plano entre as semanas da trilha base, sem atrasar as provas. |
| **Foco** | Pomodoro ligado à tarefa, que soma no seu tempo de estudo. |
| **Revisão** | Cartas de repetição espaçada, inclusive geradas pelo Claude a partir das suas notas e dos erros do simulado. |
| **Simulado** | Prova cronometrada no estilo AWS SAA-C03, Terraform Associate, CKA ou System Design, com nota por domínio. |
| **Inglês** | Entrevista técnica em inglês com o Claude, por texto ou voz, com feedback no final. |
| **Biblioteca** | Livros, cursos, canais e documentação da trilha, com selo de idioma e preço. |
| **Ajustes** | Seu nome, quantos dias por semana você estuda (calcula atraso e data do Dia 365), um parágrafo sobre você para o Claude, chave da API, backup em .json e listas próprias. |

<table>
<tr>
<td width="50%"><img src="docs/screenshots/trilha.png" alt="Plano de 365 dias com a faixa do ano"></td>
<td width="50%"><img src="docs/screenshots/modulo.png" alt="Semana de um módulo com o dia de hoje destacado"></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/painel-claro.png" alt="Painel no tema claro"></td>
<td width="50%"><img src="docs/screenshots/requisitos.png" alt="Requisitos da fase com opções de curso"></td>
</tr>
<tr>
<td colspan="2"><img src="docs/screenshots/ajustes.png" alt="Ajustes com perfil, ritmo e conexão do Claude"></td>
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
assets/modules.js     módulos de temas atuais (entram no plano)
assets/app.js         lógica: progresso, cursos, simulado, foco, revisão, IA
manifest.webmanifest  dados do app instalável
sw.js                 cache para funcionar offline
```

O plano é montado sozinho: as semanas da trilha base (`assets/data.js`) e as dos módulos (`CATALOG` em `assets/modules.js`) são intercaladas e numeradas de 1 a 365. Para trocar um tema, edite o módulo; o plano se renumera.

## Publicação

Hospedado de graça no GitHub Pages, servindo a branch `main` na raiz. Cada push publica uma versão nova em cerca de um minuto.

## Licença

[MIT](LICENSE)
