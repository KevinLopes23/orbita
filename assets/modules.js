/* ---------- Módulos atuais: temas fora da trilha base que valem estudar agora ----------
   Cada semana: [título, meta, estudo, prática, entrega, links do estudo, links da prática, links da entrega].
   A ordem do catálogo é a ordem em que os módulos vão sendo liberados. */
[
 ["ccdocs", "Documentação do Claude Code", "https://docs.claude.com/en/docs/claude-code/overview", "en", "free", "IA"],
 ["anthcourses", "Cursos da Anthropic (GitHub)", "https://github.com/anthropics/courses", "en", "free", "IA"],
 ["effagents", "Building effective agents (Anthropic)", "https://www.anthropic.com/engineering/building-effective-agents", "en", "free", "IA"],
 ["promptfoo", "promptfoo: avaliação de LLMs", "https://www.promptfoo.dev/docs/intro/", "en", "free", "IA"],
 ["owasp10", "OWASP Top 10", "https://owasp.org/Top10/", "en", "free", "Segurança"],
 ["owaspcs", "OWASP Cheat Sheet Series", "https://cheatsheetseries.owasp.org/", "en", "free", "Segurança"],
 ["oauth21", "OAuth 2.1", "https://oauth.net/2.1/", "en", "free", "Segurança"],
 ["passkeys", "passkeys.dev", "https://passkeys.dev/", "en", "free", "Segurança"],
 ["slsa", "SLSA: cadeia de suprimentos", "https://slsa.dev/", "en", "free", "Segurança"],
 ["sigstore", "Sigstore", "https://www.sigstore.dev/", "en", "free", "Segurança"],
 ["scorecard", "OpenSSF Scorecard", "https://scorecard.dev/", "en", "free", "Segurança"],
 ["react", "Documentação do React", "https://react.dev/", "en", "free", "Front"],
 ["nextjs", "Documentação do Next.js", "https://nextjs.org/docs", "en", "free", "Front"],
 ["tanstack", "TanStack Query", "https://tanstack.com/query/latest", "en", "free", "Front"],
 ["webvitals", "Web Vitals", "https://web.dev/articles/vitals", "en", "free", "Front"],
 ["dotnetnew", ".NET: o que há de novo", "https://learn.microsoft.com/dotnet/core/whats-new/", "en", "free", "Dev"],
 ["csharpnew", "C#: o que há de novo", "https://learn.microsoft.com/dotnet/csharp/whats-new/", "en", "free", "Dev"],
 ["aspire", "Aspire", "https://learn.microsoft.com/dotnet/aspire/", "en", "free", "Dev"],
 ["nodelearn", "Node.js: aprender", "https://nodejs.org/en/learn", "en", "free", "Dev"],
 ["nodetest", "Test runner nativo do Node", "https://nodejs.org/api/test.html", "en", "free", "Dev"],
 ["tsgo", "TypeScript nativo (typescript-go)", "https://github.com/microsoft/typescript-go", "en", "free", "Dev"],
 ["pgdocs", "Documentação do PostgreSQL", "https://www.postgresql.org/docs/current/", "en", "free", "Dados"],
 ["duckdb", "DuckDB", "https://duckdb.org/docs/", "en", "free", "Dados"],
 ["debezium", "Debezium (CDC)", "https://debezium.io/documentation/", "en", "free", "Dados"],
 ["backstage", "Backstage", "https://backstage.io/docs/overview/what-is-backstage", "en", "free", "Plataforma"],
 ["dora", "DORA", "https://dora.dev/", "en", "free", "Plataforma"],
 ["finops", "O que é FinOps", "https://www.finops.org/introduction/what-is-finops/", "en", "free", "Plataforma"],
 ["playwright", "Playwright", "https://playwright.dev/", "en", "free", "Testes"],
 ["pact", "Pact: testes de contrato", "https://docs.pact.io/", "en", "free", "Testes"],
 ["testcontainers", "Testcontainers", "https://testcontainers.com/", "en", "free", "Testes"],
 ["stryker", "Stryker: testes de mutação", "https://stryker-mutator.io/", "en", "free", "Testes"],
 ["rustbook", "The Rust Programming Language", "https://doc.rust-lang.org/book/", "en", "free", "Dev"],
 ["rustlings", "Rustlings", "https://github.com/rust-lang/rustlings", "en", "free", "Dev"],
 ["designdocs", "Design docs no Google", "https://www.industrialempathy.com/posts/design-docs-at-google/", "en", "free", "Carreira"],
 ["crguide", "Guia de code review do Google", "https://google.github.io/eng-practices/review/", "en", "free", "Carreira"],
 ["staffeng", "StaffEng", "https://staffeng.com/", "en", "free", "Carreira"]
].forEach(function (r) { L[r[0]] = { k: r[0], t: r[1], u: r[2], lang: r[3], cost: r[4], cat: r[5] }; });

var CATALOG = [
 { id: "ia-dev", short: "IA no dia a dia", title: "IA no dia a dia do dev", sub: "Agentes de código no fluxo real: contexto do projeto, testes, revisão e limites.", weeks: [
  ["Agente de código no seu repositório", "Uma tarefa real feita com o agente, revisada por você.", "Leia a documentação do Claude Code: modos de permissão, arquivo de contexto do projeto e comandos.", "Escreva o arquivo de contexto do seu projeto (stack, comandos de build e teste, regras) e faça uma tarefa pequena com o agente.", "Diff revisado linha a linha e nota com o que o agente acertou e errou.", ["ccdocs"], ["ccdocs"], []],
  ["Testes primeiro, depois o código", "O agente trabalha contra testes que você escreveu.", "Fluxo de pedir os testes antes, rodar, e só então pedir a implementação.", "Escolha uma regra de negócio, escreva os testes com ajuda do agente e peça a implementação até ficar verde.", "Commit com testes e implementação, e o prompt que funcionou guardado.", ["anthcourses"], ["ccdocs"], ["gh"]],
  ["Revisão, segurança e limites", "Saber quando não confiar.", "Riscos: segredos no contexto, dependências inventadas, código que passa nos testes e está errado.", "Peça ao agente uma revisão do último PR e compare com a sua revisão.", "Checklist pessoal de uso de IA (o que sempre conferir antes de commitar).", ["owaspllm"], ["ccdocs"], []]
 ]},
 { id: "appsec", short: "Segurança", title: "Segurança de aplicações hoje", sub: "OWASP Top 10, autenticação moderna e a cadeia de suprimentos de software.", weeks: [
  ["OWASP Top 10 na sua API", "Achar e corrigir falhas reais.", "Leia o OWASP Top 10 atual e as cheat sheets de autenticação e validação de entrada.", "Audite a API do seu projeto categoria por categoria.", "Lista de achados com a correção aplicada em pelo menos dois.", ["owasp10", "owaspcs"], ["owaspcs"], []],
  ["OAuth 2.1, OIDC e passkeys", "Login moderno sem senha guardada errado.", "OAuth 2.1 (PKCE obrigatório, fim do implicit) e como passkeys funcionam.", "Implemente login com um provedor OIDC e teste um fluxo com passkey.", "Diagrama do fluxo de autenticação no repositório.", ["oauth21", "passkeys"], ["passkeys"], []],
  ["Cadeia de suprimentos", "Saber o que entra no seu build.", "Ataques a pacotes npm e NuGet, lockfiles, SBOM, assinatura e níveis SLSA.", "Gere o SBOM do projeto, rode o Scorecard no repositório e ative a atualização automática de dependências.", "Relatório com a nota do Scorecard e 3 melhorias feitas.", ["slsa", "sigstore"], ["scorecard"], ["gh"]],
  ["Segredos e modelagem de ameaças", "Pensar como atacante antes do deploy.", "Gestão de segredos e modelagem de ameaças (STRIDE).", "Tire segredos do código, use um cofre e faça o modelo de ameaças de um fluxo.", "Modelo de ameaças publicado junto do código.", ["owaspcs"], ["owaspcs"], []]
 ]},
 { id: "agentes", short: "Agentes e MCP", title: "Agentes e MCP na prática", sub: "Construir agentes com ferramentas, conectar sistemas com MCP e medir se funcionam.", weeks: [
  ["Padrões de agentes", "Escolher o padrão mais simples que resolve.", "Leia Building effective agents: workflows, roteamento, orquestrador e avaliador.", "Implemente um workflow de 2 passos com chamada de ferramenta usando a API do Claude.", "README explicando por que não precisou de um agente completo (ou por que precisou).", ["effagents", "anthcourses"], ["anthcourses"], []],
  ["Servidor MCP", "Seu sistema acessível a qualquer cliente MCP.", "Especificação do MCP: ferramentas, recursos e transporte.", "Crie um servidor MCP com 2 ferramentas sobre um sistema seu e conecte num cliente.", "Servidor rodando e demonstrado em vídeo curto ou GIF.", ["mcp"], ["mcp"], []],
  ["Avaliação e custo", "Saber se o agente piorou.", "Conjuntos de avaliação, juízes automáticos e custo por tarefa.", "Monte 20 casos de teste para o agente e rode no CI.", "Pipeline que mostra taxa de acerto e custo por execução.", ["promptfoo", "dlai"], ["promptfoo"], ["gh"]],
  ["Permissões e observabilidade", "Agente com privilégio mínimo e rastreável.", "Escopos, confirmação humana para ações sensíveis e tracing de chamadas.", "Limite o que cada ferramenta pode fazer e registre cada chamada com OpenTelemetry.", "Post curto contando o que você aprendeu.", ["owaspllm", "otel"], ["otel"], ["devto"]]
 ]},
 { id: "dotnet", short: ".NET atual", title: "O .NET atual", sub: "Novidades da versão LTS do .NET e do C#, Aspire e APIs enxutas.", weeks: [
  ["Novidades do .NET e do C#", "Atualizar o repertório.", "Leia as notas da versão LTS mais recente do .NET e as novidades do C#.", "Migre um projeto seu para a versão LTS atual e use 3 recursos novos da linguagem.", "PR de migração com a lista do que mudou.", ["dotnetnew", "csharpnew"], ["dotnetnew"], []],
  ["Minimal APIs e OpenAPI", "API enxuta e documentada.", "Minimal APIs, validação e geração de OpenAPI.", "Reescreva 3 endpoints como Minimal API com documentação OpenAPI.", "Comparação de linhas e desempenho antes e depois.", ["dotnetnew"], ["k6"], []],
  ["Aspire", "Subir app, banco e fila com um comando, já observável.", "Conceitos do Aspire: AppHost, integrações e painel.", "Orquestre API, PostgreSQL e uma fila com Aspire e veja os traces no painel.", "README de como rodar o projeto com Aspire.", ["aspire"], ["aspire"], []]
 ]},
 { id: "front", short: "Front moderno", title: "Front-end moderno com React", sub: "React atual, Server Components, dados no cliente e desempenho medido.", weeks: [
  ["React atual", "Dominar o que mudou.", "Leia na documentação do React as Actions, o hook use e os Server Components.", "Refaça um formulário seu usando Actions e estado otimista.", "Componente novo e o antigo lado a lado, com o que melhorou.", ["react"], ["react"], []],
  ["Next.js App Router", "Renderização no servidor sem mistério.", "App Router, layouts, cache e streaming.", "Crie uma tela com dados do servidor, loading com streaming e uma Server Action.", "Tela publicada num ambiente gratuito.", ["nextjs"], ["nextjs"], []],
  ["Dados no cliente", "Cache, revalidação e erro bem tratados.", "TanStack Query: queries, mutations e invalidação.", "Troque o carregamento manual de dados de uma tela por TanStack Query.", "Menos código e estados de carregando e erro testados.", ["tanstack"], ["tanstack"], []],
  ["Desempenho e acessibilidade", "Medir antes de otimizar.", "Core Web Vitals (LCP, INP, CLS) e acessibilidade básica.", "Meça uma tela com o Lighthouse, corrija os 3 piores itens e teste só com teclado.", "Antes e depois com os números.", ["webvitals"], ["webvitals"], []]
 ]},
 { id: "node", short: "Node e TS", title: "Node e TypeScript atuais", sub: "O que o Node LTS já faz sozinho e o TypeScript nativo.", weeks: [
  ["Node sem dependências extras", "Usar o que já vem pronto.", "Test runner nativo, watch mode, leitura de .env e execução de TypeScript direto no Node.", "Troque o framework de testes de um projeto pequeno pelo test runner nativo.", "Lista de dependências removidas.", ["nodelearn", "nodetest"], ["nodetest"], []],
  ["TypeScript nativo", "Builds e checagem mais rápidos.", "O compilador nativo do TypeScript (typescript-go) e o que muda.", "Rode a checagem de tipos do seu projeto com o compilador nativo e compare o tempo.", "Tabela com os tempos e os problemas encontrados.", ["tsgo"], ["tsgo"], []],
  ["Runtimes e monorepo", "Escolher com critério.", "Comparar Node, Bun e Deno para o seu caso, e workspaces de monorepo.", "Rode a mesma API nos três runtimes e meça.", "ADR curto com a escolha e o porquê.", ["nodelearn"], ["k6"], ["adr2"]]
 ]},
 { id: "testes", short: "Testes", title: "Testes que dão confiança", sub: "Ponta a ponta, contratos, banco real em container e testes de mutação.", weeks: [
  ["Ponta a ponta com Playwright", "Os fluxos críticos cobertos.", "Locators, espera automática e trace viewer.", "Cubra os 3 fluxos mais importantes do seu app e rode no CI.", "Pipeline com os testes e o relatório.", ["playwright"], ["playwright"], ["gh"]],
  ["Banco real e contratos", "Integração sem mock frágil.", "Testcontainers e testes de contrato entre serviços com Pact.", "Troque mocks de banco por Testcontainers e escreva um contrato entre duas partes.", "Testes de integração rodando no CI.", ["testcontainers", "pact"], ["testcontainers"], []],
  ["Testes de mutação", "Saber se os testes testam.", "Como testes de mutação medem a qualidade da suíte.", "Rode o Stryker num módulo e mate os mutantes sobreviventes mais importantes.", "Nota de mutação antes e depois.", ["stryker"], ["stryker"], []]
 ]},
 { id: "dados", short: "Dados", title: "Dados além do CRUD", sub: "PostgreSQL a fundo, análise local com DuckDB e captura de mudanças.", weeks: [
  ["PostgreSQL a fundo", "Consultas rápidas pelo motivo certo.", "EXPLAIN ANALYZE, tipos de índice, JSONB e particionamento.", "Pegue as 3 consultas mais lentas do seu projeto e otimize com índice ou reescrita.", "Antes e depois com os planos de execução.", ["pgdocs"], ["pgdocs"], []],
  ["Análise com DuckDB", "Responder perguntas sem montar um data warehouse.", "DuckDB: ler CSV e Parquet e SQL analítico.", "Exporte dados do projeto e responda 5 perguntas de negócio com DuckDB.", "Notebook ou script com as respostas.", ["duckdb"], ["duckdb"], []],
  ["Captura de mudanças (CDC)", "Eventos a partir do banco.", "CDC com Debezium e quando ele substitui o Outbox.", "Publique mudanças de uma tabela num tópico com Debezium.", "Comparação CDC x Outbox no seu caso.", ["debezium"], ["debezium"], []]
 ]},
 { id: "plataforma", short: "Plataforma", title: "Platform engineering e DevEx", sub: "Plataforma interna, métricas de entrega e custo de nuvem.", weeks: [
  ["Métricas DORA", "Medir a entrega do time.", "As métricas DORA e o que elas dizem.", "Calcule frequência de deploy e lead time do seu repositório a partir do histórico.", "Painel simples com os números.", ["dora"], ["gh"], []],
  ["Portal interno", "Caminho dourado para criar serviço.", "O que é uma plataforma interna e como o Backstage organiza catálogo e templates.", "Suba o Backstage local e cadastre seus serviços com um template.", "Template que cria um serviço novo já com CI.", ["backstage"], ["backstage"], []],
  ["Custo de nuvem", "Custo como requisito.", "Princípios de FinOps: visibilidade, otimização e operação.", "Levante o custo estimado do seu projeto e corte 20% com uma mudança.", "Planilha de custo e a decisão tomada.", ["finops"], ["finops"], []]
 ]},
 { id: "evals", short: "RAG e evals", title: "RAG e avaliação de LLMs", sub: "Busca semântica bem feita e qualidade medida, não sentida.", weeks: [
  ["Busca semântica", "Recuperar o trecho certo.", "Embeddings, tamanho de trecho e busca híbrida (texto + vetor).", "Indexe documentos seus com pgvector e compare busca por vetor e busca híbrida.", "Tabela de acertos nas 20 perguntas de teste.", ["dlai", "pgvector"], ["pgvector"], []],
  ["Avaliação", "Uma nota que muda quando a qualidade muda.", "Conjuntos de avaliação, métricas e juiz automático.", "Monte a avaliação do seu RAG com promptfoo e rode a cada mudança.", "Avaliação no CI com histórico de notas.", ["promptfoo"], ["promptfoo"], ["gh"]],
  ["Produção", "Custo, latência e segurança.", "Cache, limites, prompt injection e dados sensíveis.", "Adicione cache, limite de custo por usuário e um filtro para injeção de prompt.", "Post com os números de custo e latência.", ["owaspllm"], ["otel"], ["devto"]]
 ]},
 { id: "carreira", short: "Comunicação", title: "Comunicação técnica e influência", sub: "Design docs, revisão de código que ensina e decisões em grupo.", weeks: [
  ["Design docs", "Escrever para decidir.", "Como design docs são usados e o que entra neles.", "Escreva o design doc de uma mudança real (contexto, opções, decisão, riscos).", "Doc revisado por um colega.", ["designdocs"], ["designdocs"], []],
  ["Revisão de código", "Revisar para melhorar o código e as pessoas.", "Guia de code review do Google.", "Revise 5 PRs aplicando o guia e peça retorno sobre as suas revisões.", "Seu checklist de revisão.", ["crguide"], ["crguide"], []],
  ["Influência sem cargo", "Fazer a ideia andar.", "Textos do StaffEng sobre liderança técnica.", "Apresente uma proposta técnica em 10 minutos para o time.", "Proposta aceita, ajustada ou recusada, com o que você aprendeu.", ["staffeng"], ["staffeng"], []]
 ]},
 { id: "rust", short: "Rust", title: "Rust para quem vem de Node e .NET", sub: "Posse de memória, erros como valor e uma CLI útil no fim.", weeks: [
  ["Primeiros passos", "Ler e escrever Rust básico.", "Capítulos 1 a 6 do Rust Book.", "Faça os exercícios iniciais do Rustlings.", "Repositório com os exercícios.", ["rustbook"], ["rustlings"], []],
  ["Ownership e erros", "Entender o borrow checker.", "Capítulos 4, 8 e 9 do Rust Book (posse, coleções, erros).", "Continue o Rustlings até as seções de erros.", "Nota explicando ownership com as suas palavras.", ["rustbook"], ["rustlings"], []],
  ["Traits e testes", "Abstrair como em Rust.", "Capítulos 10 e 11 (genéricos, traits, testes).", "Reescreva um utilitário seu em Rust com testes.", "Comparação de desempenho com a versão original.", ["rustbook"], ["rustlings"], []],
  ["CLI de verdade", "Uma ferramenta que você usa.", "Capítulo 12 do Rust Book (projeto de linha de comando).", "Construa uma CLI que resolve um problema seu e publique o binário.", "Release no GitHub com instruções.", ["rustbook"], ["rustbook"], ["gh"]]
 ]}
];
