
/* ---------- LINKS: [chave, rótulo, url, idioma, custo, categoria] ---------- */
var LROWS = [
 // Carreira e setup
 ["adr1","Templates de ADR","https://github.com/joelparkerhenderson/architecture-decision-record","en","free","Arquitetura"],
 ["adr2","MADR (template de ADR)","https://github.com/adr/madr","en","free","Arquitetura"],
 ["adrsite","adr.github.io","https://adr.github.io/","en","free","Arquitetura"],
 ["nest","Documentação do NestJS","https://docs.nestjs.com/","en","free","Dev"],
 ["docker","Docker: get started","https://docs.docker.com/get-started/","en","free","Dev"],
 ["gh","GitHub Actions (PT)","https://docs.github.com/pt/actions","pt","free","Dev"],
 ["descdocker","Descomplicando o Docker","https://github.com/badtuxx/DescomplicandoDocker","pt","free","Dev"],
 ["descgit","Descomplicando o Git","https://github.com/badtuxx/DescomplicandoGit","pt","free","Dev"],
 ["12f","The Twelve-Factor App","https://12factor.net/pt_br/","pt","free","Arquitetura"],
 // AWS
 ["awsfree","Plano gratuito da AWS","https://aws.amazon.com/pt/free/","pt","free","AWS"],
 ["examguide","Guia oficial do exame SAA-C03 (PDF)","https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf","en","free","AWS"],
 ["saa","Página do exame SAA-C03","https://aws.amazon.com/certification/certified-solutions-architect-associate/","en","paid","AWS"],
 ["sb","AWS Skill Builder","https://skillbuilder.aws/","en","free","AWS"],
 ["tdsample","Simulado gratuito (Tutorials Dojo)","https://portal.tutorialsdojo.com/product/free-aws-certified-solutions-architect-associate-practice-exams-sampler/","en","free","AWS"],
 ["tdsim","Simulados SAA-C03 (Tutorials Dojo)","https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/","en","paid","AWS"],
 ["tdcheat","Cheat sheets (Tutorials Dojo)","https://tutorialsdojo.com/aws-cheat-sheets/","en","free","AWS"],
 ["aluraaws","Cursos de AWS na Alura","https://www.alura.com.br/busca?query=aws","pt","paid","AWS"],
 ["udemyaws","Cursos de AWS em português (Udemy)","https://www.udemy.com/courses/search/?q=aws%20solutions%20architect%20associate&lang=pt","pt","paid","AWS"],
 ["awsdocs","Documentação AWS (PT-BR)","https://docs.aws.amazon.com/pt_br/","pt","free","AWS"],
 ["wapt","Well-Architected Framework (PT-BR)","https://docs.aws.amazon.com/pt_br/wellarchitected/latest/framework/welcome.html","pt","free","AWS"],
 ["awsarch","Centro de arquitetura AWS","https://aws.amazon.com/pt/architecture/","pt","free","AWS"],
 ["awsblogbr","Blog AWS Brasil","https://aws.amazon.com/pt/blogs/aws-brasil/","pt","free","AWS"],
 ["iam","IAM: introdução","https://docs.aws.amazon.com/pt_br/IAM/latest/UserGuide/introduction.html","pt","free","AWS"],
 ["budgets","Budgets: gerenciar custos","https://docs.aws.amazon.com/pt_br/cost-management/latest/userguide/budgets-managing-costs.html","pt","free","AWS"],
 ["ce","Cost Explorer","https://docs.aws.amazon.com/pt_br/cost-management/latest/userguide/ce-what-is.html","pt","free","AWS"],
 ["cli","AWS CLI: instalação","https://docs.aws.amazon.com/pt_br/cli/latest/userguide/getting-started-install.html","pt","free","AWS"],
 ["ec2","EC2: conceitos","https://docs.aws.amazon.com/pt_br/AWSEC2/latest/UserGuide/concepts.html","pt","free","AWS"],
 ["ebs","EBS","https://docs.aws.amazon.com/pt_br/ebs/latest/userguide/what-is-ebs.html","pt","free","AWS"],
 ["elb","Elastic Load Balancing","https://docs.aws.amazon.com/pt_br/elasticloadbalancing/latest/userguide/what-is-load-balancing.html","pt","free","AWS"],
 ["asg","EC2 Auto Scaling","https://docs.aws.amazon.com/pt_br/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html","pt","free","AWS"],
 ["s3","S3","https://docs.aws.amazon.com/pt_br/AmazonS3/latest/userguide/Welcome.html","pt","free","AWS"],
 ["cf","CloudFront","https://docs.aws.amazon.com/pt_br/AmazonCloudFront/latest/DeveloperGuide/Introduction.html","pt","free","AWS"],
 ["efs","EFS","https://docs.aws.amazon.com/pt_br/efs/latest/ug/whatisefs.html","pt","free","AWS"],
 ["vpc","VPC","https://docs.aws.amazon.com/pt_br/vpc/latest/userguide/what-is-amazon-vpc.html","pt","free","AWS"],
 ["r53","Route 53","https://docs.aws.amazon.com/pt_br/Route53/latest/DeveloperGuide/Welcome.html","pt","free","AWS"],
 ["rds","RDS","https://docs.aws.amazon.com/pt_br/AmazonRDS/latest/UserGuide/Welcome.html","pt","free","AWS"],
 ["aurora","Aurora","https://docs.aws.amazon.com/pt_br/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html","pt","free","AWS"],
 ["ddb","DynamoDB","https://docs.aws.amazon.com/pt_br/amazondynamodb/latest/developerguide/Introduction.html","pt","free","AWS"],
 ["ecache","ElastiCache","https://docs.aws.amazon.com/pt_br/AmazonElastiCache/latest/red-ug/WhatIs.html","pt","free","AWS"],
 ["lambda","Lambda","https://docs.aws.amazon.com/pt_br/lambda/latest/dg/welcome.html","pt","free","AWS"],
 ["apigw","API Gateway","https://docs.aws.amazon.com/pt_br/apigateway/latest/developerguide/welcome.html","pt","free","AWS"],
 ["sqs","SQS","https://docs.aws.amazon.com/pt_br/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html","pt","free","AWS"],
 ["sns","SNS","https://docs.aws.amazon.com/pt_br/sns/latest/dg/welcome.html","pt","free","AWS"],
 ["eb","EventBridge","https://docs.aws.amazon.com/pt_br/eventbridge/latest/userguide/eb-what-is.html","pt","free","AWS"],
 ["sfn","Step Functions","https://docs.aws.amazon.com/pt_br/step-functions/latest/dg/welcome.html","pt","free","AWS"],
 ["ecs","ECS","https://docs.aws.amazon.com/pt_br/AmazonECS/latest/developerguide/Welcome.html","pt","free","AWS"],
 ["eks","EKS","https://docs.aws.amazon.com/pt_br/eks/latest/userguide/what-is-eks.html","pt","free","AWS"],
 ["kms","KMS","https://docs.aws.amazon.com/pt_br/kms/latest/developerguide/overview.html","pt","free","AWS"],
 ["secrets","Secrets Manager","https://docs.aws.amazon.com/pt_br/secretsmanager/latest/userguide/intro.html","pt","free","AWS"],
 ["waf","WAF","https://docs.aws.amazon.com/pt_br/waf/latest/developerguide/waf-chapter.html","pt","free","AWS"],
 ["cognito","Cognito","https://docs.aws.amazon.com/pt_br/cognito/latest/developerguide/what-is-amazon-cognito.html","pt","free","AWS"],
 ["orgs","Organizations","https://docs.aws.amazon.com/pt_br/organizations/latest/userguide/orgs_introduction.html","pt","free","AWS"],
 ["cw","CloudWatch","https://docs.aws.amazon.com/pt_br/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html","pt","free","AWS"],
 ["ct","CloudTrail","https://docs.aws.amazon.com/pt_br/awscloudtrail/latest/userguide/cloudtrail-user-guide.html","pt","free","AWS"],
 ["config","AWS Config","https://docs.aws.amazon.com/pt_br/config/latest/developerguide/WhatIsConfig.html","pt","free","AWS"],
 ["cfn","CloudFormation","https://docs.aws.amazon.com/pt_br/AWSCloudFormation/latest/UserGuide/Welcome.html","pt","free","AWS"],
 ["backup","AWS Backup","https://docs.aws.amazon.com/pt_br/aws-backup/latest/devguide/whatisbackup.html","pt","free","AWS"],
 ["dr","Recuperação de desastres (whitepaper)","https://docs.aws.amazon.com/pt_br/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-workloads-on-aws.html","pt","free","AWS"],
 ["athena","Athena","https://docs.aws.amazon.com/pt_br/athena/latest/ug/what-is.html","pt","free","AWS"],
 ["kinesis","Kinesis Data Streams","https://docs.aws.amazon.com/pt_br/streams/latest/dev/introduction.html","pt","free","AWS"],
 ["az204","Azure AZ-204 (alternativa)","https://learn.microsoft.com/pt-br/credentials/certifications/azure-developer/","pt","paid","AWS"],
 ["az305","Azure AZ-305 (alternativa)","https://learn.microsoft.com/pt-br/credentials/certifications/azure-solutions-architect/","pt","paid","AWS"],
 ["mslearn","Microsoft Learn (PT-BR)","https://learn.microsoft.com/pt-br/training/","pt","free","AWS"],
 // Arquitetura
 ["esm5","Eng. de Software Moderna, cap. 5: Princípios de projeto","https://engsoftmoderna.info/cap5.html","pt","free","Arquitetura"],
 ["esm7","Eng. de Software Moderna, cap. 7: Arquitetura","https://engsoftmoderna.info/cap7.html","pt","free","Arquitetura"],
 ["esm10","Eng. de Software Moderna, cap. 10: DevOps","https://engsoftmoderna.info/cap10.html","pt","free","Arquitetura"],
 ["msarch","Centro de arquitetura Microsoft (PT-BR)","https://learn.microsoft.com/pt-br/azure/architecture/","pt","free","Arquitetura"],
 ["msstyles","Estilos de arquitetura","https://learn.microsoft.com/pt-br/azure/architecture/guide/architecture-styles/","pt","free","Arquitetura"],
 ["mspatterns","Padrões de design de nuvem","https://learn.microsoft.com/pt-br/azure/architecture/patterns/","pt","free","Arquitetura"],
 ["mssaga","Padrão Saga","https://learn.microsoft.com/pt-br/azure/architecture/patterns/saga","pt","free","Arquitetura"],
 ["mscqrs","Padrão CQRS","https://learn.microsoft.com/pt-br/azure/architecture/patterns/cqrs","pt","free","Arquitetura"],
 ["msdomain","Análise de domínio para microsserviços","https://learn.microsoft.com/pt-br/azure/architecture/microservices/model/domain-analysis","pt","free","Arquitetura"],
 ["msmicro","Arquitetura de microsserviços","https://learn.microsoft.com/pt-br/azure/architecture/microservices/","pt","free","Arquitetura"],
 ["msdotnet","Microsserviços .NET (e-book online)","https://learn.microsoft.com/pt-br/dotnet/architecture/microservices/","pt","free","Arquitetura"],
 ["msapi","Design de APIs","https://learn.microsoft.com/pt-br/azure/architecture/best-practices/api-design","pt","free","Arquitetura"],
 ["refguru","Padrões de projeto (Refactoring Guru)","https://refactoring.guru/pt-br/design-patterns","pt","free","Arquitetura"],
 ["fowlerms","Microservices (Martin Fowler)","https://martinfowler.com/articles/microservices.html","en","free","Arquitetura"],
 ["fowlerbc","Bounded Context (Fowler)","https://martinfowler.com/bliki/BoundedContext.html","en","free","Arquitetura"],
 ["dddcrew","DDD Crew (guias e canvas)","https://github.com/ddd-crew","en","free","Arquitetura"],
 ["es","EventStorming","https://www.eventstorming.com/","en","free","Arquitetura"],
 ["c4","C4 Model","https://c4model.com/","en","free","Arquitetura"],
 ["structurizr","Structurizr","https://structurizr.com/","en","free","Arquitetura"],
 ["drawio","diagrams.net (draw.io)","https://diagrams.net","en","free","Arquitetura"],
 ["mermaid","Mermaid","https://mermaid.js.org/","en","free","Arquitetura"],
 ["hex","Arquitetura hexagonal (Cockburn)","https://alistair.cockburn.us/hexagonal-architecture/","en","free","Arquitetura"],
 ["clean","The Clean Architecture (Uncle Bob)","https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html","en","free","Arquitetura"],
 ["alurarq","Cursos de arquitetura (Alura)","https://www.alura.com.br/busca?query=arquitetura+de+software","pt","paid","Arquitetura"],
 ["aluraddd","Cursos de DDD (Alura)","https://www.alura.com.br/busca?query=domain+driven+design","pt","paid","Arquitetura"],
 ["alurams","Cursos de microsserviços (Alura)","https://www.alura.com.br/busca?query=microsservicos","pt","paid","Arquitetura"],
 ["fullcycle","Full Cycle 4.0 (arquitetura, DevOps, IA)","https://curso.fullcycle.com.br/full-cycle-4-0-ia/","pt","paid","Arquitetura"],
 ["fcyt","Canal Full Cycle (YouTube)","https://www.youtube.com/@fullcycle","pt","free","Arquitetura"],
 ["ddia","Designing Data-Intensive Applications","https://dataintensive.net/","en","paid","Arquitetura"],
 ["sdprimer","System Design Primer","https://github.com/donnemartin/system-design-primer","en","free","Arquitetura"],
 ["bbg","Canal ByteByteGo (system design)","https://www.youtube.com/@ByteByteGo","en","free","Arquitetura"],
 ["pgiso","PostgreSQL: isolamento de transações","https://www.postgresql.org/docs/current/transaction-iso.html","en","free","Dados e IA"],
 ["pgexplain","PostgreSQL: EXPLAIN","https://www.postgresql.org/docs/current/using-explain.html","en","free","Dados e IA"],
 // Infra
 ["tftut","Tutoriais oficiais do Terraform","https://developer.hashicorp.com/terraform/tutorials","en","free","Infra"],
 ["tfaws","Terraform: primeiros passos na AWS","https://developer.hashicorp.com/terraform/tutorials/aws-get-started","en","free","Infra"],
 ["tfassoc","Terraform Associate: tutoriais de preparação","https://developer.hashicorp.com/terraform/tutorials/certification-associate-tutorials","en","free","Infra"],
 ["tfcert","Certificação Terraform Associate","https://developer.hashicorp.com/certifications/infrastructure-automation","en","paid","Infra"],
 ["tfgomex","Descomplicando Terraform (código das aulas)","https://github.com/gomex/descomplicando_terraform_turma_2024","pt","free","Infra"],
 ["alurator","Cursos de Terraform (Alura)","https://www.alura.com.br/busca?query=terraform","pt","paid","Infra"],
 ["localstack","LocalStack (AWS local e gratuito)","https://localstack.cloud/","en","free","Infra"],
 ["desck8s","Descomplicando o Kubernetes (repositório)","https://github.com/badtuxx/DescomplicandoKubernetes","pt","free","Infra"],
 ["descprom","Descomplicando o Prometheus","https://github.com/badtuxx/DescomplicandoPrometheus","pt","free","Infra"],
 ["deschelm","Descomplicando o Helm","https://github.com/badtuxx/DescomplicandoHelm","pt","free","Infra"],
 ["descargo","Descomplicando o ArgoCD","https://github.com/badtuxx/DescomplicandoArgoCD","pt","free","Infra"],
 ["linuxtips","Canal LINUXtips (YouTube)","https://www.youtube.com/@LinuxTips","pt","free","Infra"],
 ["linuxtipssite","LINUXtips (cursos)","https://linuxtips.io/","pt","paid","Infra"],
 ["devopspro","DevOps Pro (Full Cycle)","https://curso.devopspro.com.br/devops-pro/","pt","paid","Infra"],
 ["alurak8s","Cursos de Kubernetes (Alura)","https://www.alura.com.br/busca?query=kubernetes","pt","paid","Infra"],
 ["kind","kind (Kubernetes local)","https://kind.sigs.k8s.io/","en","free","Infra"],
 ["killercoda","Killercoda (laboratórios grátis)","https://killercoda.com/","en","free","Infra"],
 ["killer","killer.sh (simulador CKA)","https://killer.sh/","en","paid","Infra"],
 ["k8sdocs","Tutoriais oficiais do Kubernetes","https://kubernetes.io/docs/tutorials/","en","free","Infra"],
 ["cka","Página do exame CKA","https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/","en","paid","Infra"],
 ["otel","OpenTelemetry: primeiros passos","https://opentelemetry.io/docs/getting-started/","en","free","Infra"],
 ["oteldemo","OpenTelemetry Demo","https://opentelemetry.io/docs/demo/","en","free","Infra"],
 ["sre","Livros Google SRE","https://sre.google/books/","en","free","Infra"],
 ["k6","k6 (teste de carga)","https://k6.io/docs/","en","free","Infra"],
 // Mensageria e IA
 ["msiosaga","Saga (microservices.io)","https://microservices.io/patterns/data/saga.html","en","free","Dados e IA"],
 ["msioout","Transactional Outbox (microservices.io)","https://microservices.io/patterns/data/transactional-outbox.html","en","free","Dados e IA"],
 ["msio","Catálogo de padrões (microservices.io)","https://microservices.io/patterns/index.html","en","free","Dados e IA"],
 ["kafka","Kafka quickstart","https://kafka.apache.org/quickstart","en","free","Dados e IA"],
 ["confluent","Confluent Developer (cursos gratuitos)","https://developer.confluent.io/","en","free","Dados e IA"],
 ["alurakafka","Cursos de Kafka (Alura)","https://www.alura.com.br/busca?query=kafka","pt","paid","Dados e IA"],
 ["pgvector","pgvector","https://github.com/pgvector/pgvector","en","free","Dados e IA"],
 ["owaspllm","OWASP Top 10 para LLMs","https://owasp.org/www-project-top-10-for-large-language-model-applications/","en","free","Dados e IA"],
 ["mcp","Model Context Protocol","https://modelcontextprotocol.io/","en","free","Dados e IA"],
 ["dlai","DeepLearning.AI: short courses","https://www.deeplearning.ai/short-courses/","en","free","Dados e IA"],
 // Inglês (tudo gratuito)
 ["reactor","Language Reactor (legendas duplas no YouTube)","https://www.languagereactor.com/","en","free","Inglês"],
 ["anki","Anki (flashcards)","https://apps.ankiweb.net/","en","free","Inglês"],
 ["hellotalk","HelloTalk (troca de idiomas)","https://www.hellotalk.com/","en","free","Inglês"],
 ["tandem","Tandem (troca de idiomas)","https://www.tandem.net/","en","free","Inglês"],
 ["convex","Conversation Exchange","https://www.conversationexchange.com/","en","free","Inglês"],
 ["bbc","BBC Learning English","https://www.bbc.co.uk/learningenglish","en","free","Inglês"],
 ["voa","VOA Learning English","https://learningenglish.voanews.com/","en","free","Inglês"],
 ["pramp","Pramp (mock interviews entre pares)","https://www.pramp.com/","en","free","Inglês"],
 ["sed","Podcast Software Engineering Daily","https://softwareengineeringdaily.com/","en","free","Inglês"],
 ["changelog","Podcast The Changelog","https://changelog.com/podcast","en","free","Inglês"],
 ["fccnews","freeCodeCamp News (artigos)","https://www.freecodecamp.org/news/","en","free","Inglês"],
 ["fccyt","Canal freeCodeCamp (vídeos longos com legenda)","https://www.youtube.com/@freecodecamp","en","free","Inglês"],
 ["awsyt","Canal Amazon Web Services (YouTube)","https://www.youtube.com/@amazonwebservices","en","free","Inglês"],
 ["nana","Canal TechWorld with Nana","https://www.youtube.com/@TechWorldwithNana","en","free","Inglês"],
 ["fireship","Canal Fireship","https://www.youtube.com/@Fireship","en","free","Inglês"],
 ["devto","dev.to (publicar em inglês)","https://dev.to/","en","free","Inglês"],
 ["radar","Thoughtworks Technology Radar","https://www.thoughtworks.com/radar","en","free","Arquitetura"]
];
var L = {};
LROWS.forEach(function (r) { L[r[0]] = { k: r[0], t: r[1], u: r[2], lang: r[3], cost: r[4], cat: r[5] }; });

/* ---------- Roteiro ---------- */
var EN_CYCLE = [
  ["Shadowing: abra um vídeo técnico no YouTube com o Language Reactor, escolha 2 minutos e repita em voz alta, frase por frase, imitando o ritmo.", ["reactor", "awsyt"]],
  ["Listening: ouça 1 episódio (20 a 30 min) de podcast técnico e salve 5 expressões novas no Anki.", ["sed", "changelog", "anki"]],
  ["Conversa: faça 1 sessão de 20 a 30 min de troca de idiomas falando do que você estudou (você ajuda alguém com português).", ["hellotalk", "tandem", "convex"]],
  ["Escrita: resuma em 5 frases, em inglês, o que aprendeu nesta semana e guarde no seu repositório de notas.", ["devto"]],
  ["Leitura: leia 1 artigo técnico em inglês sobre o tema da semana, sem traduzir; anote 5 palavras e revise no Anki.", ["fccnews", "anki"]],
  ["Explicação em voz alta: grave 2 minutos explicando o tema da semana em inglês, escute e corrija 3 erros.", ["bbc"]],
  ["Vídeo longo: assista 30 min de um curso em inglês com legenda em inglês (não em português) e pause para anotar termos.", ["fccyt", "nana"]],
  ["Vocabulário de reunião: pratique 10 frases para pedir esclarecimento, discordar com educação e resumir decisões.", ["voa", "bbc"]]
];

function D(label, min, text, links, ms) { return { label: label, min: min, text: text, links: links || [], ms: !!ms }; }

function week(pid, n, title, goal, days) {
  var wid = pid + "w" + n;
  var items = days.map(function (d, i) { d.id = wid + "d" + (i + 1); return d; });
  var en = EN_CYCLE[(n - 1 + pid.length) % EN_CYCLE.length];
  items.push({ id: wid + "en", label: "Inglês", min: 20, text: en[0] + " Tema da semana: " + title + ".", links: en[1], en: true });
  return { id: wid, n: n, title: title, goal: goal, items: items };
}

var PHASES = [];

// ===== FASE 0
PHASES.push({ id: "p0", color: "#6366f1", title: "Fase 0: Preparação", sub: "Semanas 1 e 2. Arrumar a casa e montar o ambiente.", weeks: [
  week("p0", 1, "Arrumar a casa", "LinkedIn, repositório de ADRs e projeto-âncora definidos.", [
    D("Dia 1", 60, "LinkedIn: remova as certificações básicas (Git, CSS Grid, lógica, sintaxe .NET). Reescreva o título com 3 a 4 tecnologias e o foco em arquitetura.", []),
    D("Dia 2", 60, "Crie no GitHub o repositório público de decisões (ex.: arquitetura-decisoes) e escreva o ADR 0001: “Usar ADRs para registrar decisões”.", ["adr1", "adr2", "adrsite"]),
    D("Dia 3", 60, "Escolha o projeto-âncora e escreva 1 página: problema, usuários, 5 funcionalidades e o que NÃO fará. Sugestão: mini-plataforma B2B de pedidos (catálogo, pedido, estoque, faturamento).", []),
    D("Dia 4 · prática", 120, "Monte o ambiente: Node LTS, Docker, Git e VS Code. Crie o repositório do projeto com NestJS e PostgreSQL via docker compose.", ["nest", "docker", "descdocker"]),
    D("Dia 5 · revisão", 45, "Fixe a rotina na agenda (3 sessões de 1 h, prática de 3 h no fim de semana). Confirme com a sua empresa se pode escrever sobre casos reais e qual cloud ela usa.", ["az204"])
  ]),
  week("p0", 2, "Base de engenharia", "Princípios de projeto e estilos de arquitetura, em português.", [
    D("Dia 1", 60, "Leia o capítulo 5 do livro Engenharia de Software Moderna (coesão, acoplamento, SOLID). Anote 5 conceitos em suas palavras.", ["esm5"]),
    D("Dia 2", 60, "Leia o capítulo 7 (arquitetura: camadas, MVC, microsserviços, mensageria).", ["esm7"]),
    D("Dia 3", 60, "Leia o resumo dos estilos de arquitetura e compare monolito, microsserviços e orientado a eventos em uma tabela sua.", ["msstyles"]),
    D("Dia 4 · prática", 120, "No projeto, crie a estrutura em módulos (catálogo, pedidos, estoque) e escreva o ADR 0002: monolito modular ou microsserviços, e por quê.", ["nest", "fowlerms"]),
    D("Dia 5 · revisão", 45, "Releia suas anotações, faça 10 flashcards no Anki e escreva as 3 dúvidas que ficaram.", ["anki"])
  ])
]});

// ===== FASE 1 AWS
PHASES.push({ id: "p1", color: "#f97316", title: "Fase 1: Cloud com AWS", sub: "Meses 1 a 4. Certificação AWS Solutions Architect Associate, com a prova em português se preferir.",
  note: "Conteúdo-base em português: documentação oficial da AWS em PT-BR e os cursos de AWS da Alura (pagos, em português). Para a Udemy, a busca abre cursos em português; confira a data de atualização e se cobre SAA-C03. Simulados são em inglês (é o formato real, e a prova pode ser feita em português).",
  weeks: [
  week("p1", 1, "Conta, IAM e custos", "Conta segura, orçamento controlado e CLI funcionando.", [
    D("Dia 1", 60, "Crie a conta AWS, ative MFA no usuário root e crie um usuário administrador. Nunca use o root no dia a dia. Confira as regras atuais do plano gratuito para contas novas.", ["awsfree", "iam"]),
    D("Dia 2", 60, "Configure alarmes de orçamento (ex.: US$ 5 e US$ 10) e abra o Cost Explorer.", ["budgets", "ce"]),
    D("Dia 3", 60, "Estude IAM: usuários, grupos, roles, policies e menor privilégio. Se for comprar um curso, comece o de AWS na Alura ou outro em português.", ["iam", "aluraaws", "udemyaws"]),
    D("Dia 4 · prática", 150, "Instale a AWS CLI v2, configure um perfil, crie uma role com policy mínima e teste com o simulador de policies.", ["cli"]),
    D("Dia 5 · revisão", 45, "Leia o guia oficial do exame: anote os 4 domínios e pesos. Faça o simulado gratuito só para conhecer o formato.", ["examguide", "tdsample"])
  ]),
  week("p1", 2, "EC2, EBS e balanceamento", "Computação, discos e alta disponibilidade básica.", [
    D("Dia 1", 60, "EC2: famílias de instância e modelos de compra (sob demanda, reservada, spot).", ["ec2"]),
    D("Dia 2", 60, "EBS, snapshots e AMIs. Diferença entre EBS, instance store e EFS.", ["ebs", "efs"]),
    D("Dia 3", 60, "Load Balancers (ALB x NLB) e Auto Scaling.", ["elb", "asg"]),
    D("Dia 4 · prática", 180, "Suba 2 instâncias EC2 com Nginx atrás de um ALB, com Auto Scaling (mínimo 2). Teste derrubando uma instância.", ["ec2", "elb"]),
    D("Dia 5 · revisão", 45, "10 questões no simulado, revise os erros e crie cards no Anki.", ["tdsample", "tdcheat"])
  ]),
  week("p1", 3, "S3, CloudFront e armazenamento", "Armazenamento, entrega de conteúdo e segurança de buckets.", [
    D("Dia 1", 60, "S3: classes de armazenamento, versionamento e lifecycle.", ["s3"]),
    D("Dia 2", 60, "S3 e segurança: bucket policy, Block Public Access e criptografia.", ["s3"]),
    D("Dia 3", 60, "CloudFront (OAC, cache, invalidação) e quando usar EFS.", ["cf", "efs"]),
    D("Dia 4 · prática", 150, "Publique um site estático no S3 com CloudFront e HTTPS, sem bucket público.", ["s3", "cf"]),
    D("Dia 5 · revisão", 45, "10 questões e resumo de 1 página sobre “qual armazenamento para qual caso”.", ["tdcheat"])
  ]),
  week("p1", 4, "VPC e redes", "Redes isoladas em duas zonas, públicas e privadas.", [
    D("Dia 1", 60, "VPC, sub-redes, route tables e Internet Gateway.", ["vpc"]),
    D("Dia 2", 60, "NAT Gateway, Security Group x NACL e VPC endpoints.", ["vpc"]),
    D("Dia 3", 60, "Route 53 (políticas de roteamento), peering e Transit Gateway.", ["r53"]),
    D("Dia 4 · prática", 180, "Monte uma VPC com 2 AZs: sub-redes públicas e privadas, NAT e um EC2 privado acessado por bastion ou SSM.", ["vpc"]),
    D("Dia 5 · revisão", 45, "Desenhe a VPC no diagrams.net e revise 10 questões. Desligue o NAT para não gerar custo.", ["drawio"])
  ]),
  week("p1", 5, "Bancos de dados", "RDS, Aurora, DynamoDB e cache.", [
    D("Dia 1", 60, "RDS: Multi-AZ, réplicas de leitura e backups.", ["rds"]),
    D("Dia 2", 60, "Aurora: diferenças para o RDS, endpoints e Serverless.", ["aurora"]),
    D("Dia 3", 60, "DynamoDB (partition key, GSI, capacidade) e ElastiCache.", ["ddb", "ecache"]),
    D("Dia 4 · prática", 150, "Crie um RDS PostgreSQL em sub-rede privada e conecte a partir do EC2. Teste um snapshot.", ["rds"]),
    D("Dia 5 · revisão", 45, "10 questões e uma tabela “qual banco para qual caso”.", ["tdcheat"])
  ]),
  week("p1", 6, "Serverless e mensageria", "Lambda, API Gateway e filas.", [
    D("Dia 1", 60, "Lambda: limites, concorrência, cold start e triggers.", ["lambda"]),
    D("Dia 2", 60, "API Gateway: REST x HTTP, autorizadores e stages.", ["apigw"]),
    D("Dia 3", 60, "SQS (standard x FIFO, DLQ), SNS e EventBridge.", ["sqs", "sns", "eb"]),
    D("Dia 4 · prática", 150, "API Gateway + Lambda gravando um “pedido” em uma fila SQS com DLQ.", ["lambda", "sqs"]),
    D("Dia 5 · revisão", 45, "Leia sobre Step Functions e responda 10 questões.", ["sfn"])
  ]),
  week("p1", 7, "Contêineres", "ECS, Fargate e ECR; escolher entre Lambda, ECS e EKS.", [
    D("Dia 1", 60, "ECS e Fargate: tasks, services e task roles.", ["ecs"]),
    D("Dia 2", 60, "ECR e visão geral do EKS.", ["eks"]),
    D("Dia 3", 60, "Quando escolher Lambda, ECS ou EKS. Anote os critérios.", ["awsarch"]),
    D("Dia 4 · prática", 180, "Containerize a API NestJS e publique no ECS Fargate atrás de um ALB.", ["docker", "ecs"]),
    D("Dia 5 · revisão", 60, "Escreva o ADR: ECS x Lambda para o projeto, com prós, contras e custo estimado.", ["adr2"])
  ]),
  week("p1", 8, "Segurança", "Criptografia, segredos e proteção de borda.", [
    D("Dia 1", 60, "KMS: chaves gerenciadas, CMK e envelope encryption.", ["kms"]),
    D("Dia 2", 60, "Secrets Manager e certificados (ACM).", ["secrets"]),
    D("Dia 3", 60, "WAF, Shield, GuardDuty e Cognito.", ["waf", "cognito"]),
    D("Dia 4 · prática", 150, "Mova os segredos do projeto para o Secrets Manager e ative criptografia KMS no S3 e no RDS.", ["secrets", "kms"]),
    D("Dia 5 · revisão", 45, "Organizations e SCPs; 10 questões de segurança.", ["orgs"])
  ]),
  week("p1", 9, "Observabilidade e IaC", "Métricas, auditoria e primeira infraestrutura como código.", [
    D("Dia 1", 60, "CloudWatch: métricas, logs e alarmes.", ["cw"]),
    D("Dia 2", 60, "CloudTrail e AWS Config: quem fez o quê e conformidade.", ["ct", "config"]),
    D("Dia 3", 60, "CloudFormation: templates, stacks e drift.", ["cfn"]),
    D("Dia 4 · prática", 150, "Crie um dashboard e um alarme para o ALB; descreva um bucket S3 em CloudFormation.", ["cw", "cfn"]),
    D("Dia 5 · revisão", 45, "10 questões e revisão dos cards.", ["tdcheat"])
  ]),
  week("p1", 10, "Resiliência e recuperação de desastres", "RTO, RPO e estratégias de DR.", [
    D("Dia 1", 60, "RTO e RPO; backup e restauração, pilot light, warm standby e multi-site.", ["dr"]),
    D("Dia 2", 60, "AWS Backup; Multi-AZ x multi-região.", ["backup"]),
    D("Dia 3", 60, "Os 6 pilares do Well-Architected; escolha 3 e aplique ao projeto.", ["wapt"]),
    D("Dia 4 · prática", 150, "Restaure um snapshot do RDS em outra instância e teste um failover Multi-AZ.", ["rds"]),
    D("Dia 5 · revisão", 60, "Escreva o ADR de resiliência (qual RTO/RPO o projeto aceita).", ["adr2"])
  ]),
  week("p1", 11, "Dados, migração e custos", "Analytics básico, migração e otimização de custo.", [
    D("Dia 1", 60, "Visão geral de Athena, Glue e Kinesis.", ["athena", "kinesis"]),
    D("Dia 2", 60, "Migração: DMS, DataSync e Snow Family. Relacione com a migração Oracle para PostgreSQL que você já fez.", ["awsdocs"]),
    D("Dia 3", 60, "Custos: Savings Plans, Reserved, Spot e Cost Explorer.", ["ce"]),
    D("Dia 4 · prática", 150, "Consulte logs do ALB no S3 usando Athena.", ["athena"]),
    D("Dia 5 · revisão", 45, "10 questões sobre custo e performance.", ["tdcheat"])
  ]),
  week("p1", 12, "Revisão por domínio e 1º simulado", "Medir onde você está.", [
    D("Dia 1", 60, "Revise o Domínio 1 (segurança, 30%) no guia do exame, serviço por serviço.", ["examguide"]),
    D("Dia 2", 60, "Revise o Domínio 2 (resiliência, 26%).", ["examguide"]),
    D("Dia 3", 60, "Revise os Domínios 3 e 4 (performance 24%, custo 20%).", ["examguide"]),
    D("Dia 4 · prática", 150, "Faça o 1º simulado completo (65 questões, 130 min) em condição de prova.", ["tdsim"]),
    D("Dia 5 · revisão", 90, "Analise cada erro: por que errou e qual serviço faltou. Crie cards.", ["anki"])
  ]),
  week("p1", 13, "Simulados 2 e 3", "Subir o desempenho com revisão de erros.", [
    D("Dia 1", 60, "Estude os 3 assuntos em que mais errou.", ["awsdocs"]),
    D("Dia 2", 150, "Simulado 2 completo.", ["tdsim"]),
    D("Dia 3", 90, "Revisão dos erros do simulado 2.", ["anki"]),
    D("Dia 4 · prática", 150, "Simulado 3 completo.", ["tdsim"]),
    D("Dia 5 · revisão", 90, "Revisão dos erros do simulado 3.", ["anki"])
  ]),
  week("p1", 14, "Simulado 4 e lacunas", "Meta: 80% ou mais, de forma consistente.", [
    D("Dia 1", 60, "Releia os cheat sheets dos serviços onde ainda erra.", ["tdcheat"]),
    D("Dia 2", 60, "Refaça os laboratórios dos serviços mais fracos.", ["awsdocs"]),
    D("Dia 3", 60, "Revise os 6 pilares do Well-Architected.", ["wapt"]),
    D("Dia 4 · prática", 150, "Simulado 4 completo. Só marque a prova se passar de 80%.", ["tdsim"]),
    D("Dia 5 · revisão", 90, "Revisão dos erros e plano das últimas semanas.", [])
  ]),
  week("p1", 15, "Deploy final do projeto-âncora", "Projeto no ar na AWS com decisões documentadas.", [
    D("Dia 1", 60, "Desenhe a arquitetura-alvo do projeto (diagrama) com VPC, ALB, ECS/Lambda, RDS e CloudFront.", ["drawio", "c4"]),
    D("Dia 2", 60, "Escreva 3 ADRs: compute, banco e entrega de conteúdo.", ["adr2"]),
    D("Dia 3", 120, "Faça o deploy da API e do banco.", ["ecs", "rds"]),
    D("Dia 4 · prática", 150, "CloudFront, domínio e HTTPS; alarmes no CloudWatch.", ["cf", "cw"]),
    D("Dia 5 · revisão", 60, "Revise custos e desligue o que não usa. Anote o custo mensal no ADR.", ["ce"])
  ]),
  week("p1", 16, "Prova e post", "Certificação conquistada e publicada.", [
    D("Dia 1", 30, "Agende a prova (você pode escolher o idioma, inclusive português).", ["saa"]),
    D("Dia 2", 60, "Revisão final com cheat sheets.", ["tdcheat"]),
    D("Dia 3", 45, "Véspera: revise só os erros dos simulados. Durma bem.", []),
    D("Dia 4 · prova", 130, "Faça a prova AWS Certified Solutions Architect Associate.", ["saa"], true),
    D("Dia 5 · post", 90, "Publique o post “O que aprendi levando meu projeto para a AWS e o que errei” e atualize o LinkedIn.", ["devto"])
  ])
]});

// ===== FASE 2
PHASES.push({ id: "p2", color: "#8b5cf6", title: "Fase 2: Design e arquitetura de software", sub: "Meses 5 a 7. Pensar como arquiteto: trade-offs, domínio e documentação.",
  note: "Base gratuita em português: livro Engenharia de Software Moderna, centro de arquitetura da Microsoft (PT-BR), Refactoring Guru e canal Full Cycle. Cursos pagos em português: Alura (DDD, microsserviços) e Full Cycle 4.0.",
  weeks: [
  week("p2", 1, "Qualidades e trade-offs", "Saber priorizar o que importa no projeto.", [
    D("Dia 1", 60, "Releia o cap. 5 do ESM com foco em coesão e acoplamento.", ["esm5"]),
    D("Dia 2", 60, "Leia o Well-Architected e liste os atributos de qualidade (disponibilidade, consistência, desempenho, custo, segurança).", ["wapt"]),
    D("Dia 3", 60, "Ordene os 5 atributos mais importantes do seu projeto e justifique cada um.", []),
    D("Dia 4 · prática", 120, "Escreva o ADR 0003: prioridade dos atributos de qualidade do projeto.", ["adr2"]),
    D("Dia 5 · revisão", 45, "Flashcards e revisão.", ["anki"])
  ]),
  week("p2", 2, "Estilos arquiteturais", "Monolito modular, microsserviços e eventos.", [
    D("Dia 1", 60, "Estilos de arquitetura (Microsoft).", ["msstyles"]),
    D("Dia 2", 60, "Cap. 7 do ESM: camadas, microsserviços e pub/sub.", ["esm7"]),
    D("Dia 3", 60, "Leia o artigo clássico de microsserviços de Martin Fowler (em inglês) e anote 3 trade-offs.", ["fowlerms"]),
    D("Dia 4 · prática", 150, "Reorganize o projeto em um monolito modular com fronteiras claras entre módulos.", ["nest"]),
    D("Dia 5 · revisão", 45, "Revise o ADR 0002 com o que aprendeu.", ["adr2"])
  ]),
  week("p2", 3, "Padrões de projeto", "Aplicar padrões onde fazem sentido.", [
    D("Dia 1", 60, "Padrões criacionais: Factory, Builder. Quando usar e quando evitar.", ["refguru"]),
    D("Dia 2", 60, "Padrões estruturais: Adapter, Facade, Decorator.", ["refguru"]),
    D("Dia 3", 60, "Padrões comportamentais: Strategy, Observer, Template Method.", ["refguru"]),
    D("Dia 4 · prática", 150, "Aplique 2 padrões no projeto (ex.: Adapter para o gateway de pagamento, Strategy para cálculo de frete).", ["nest"]),
    D("Dia 5 · revisão", 45, "Escreva em 5 linhas por que escolheu cada padrão.", [])
  ]),
  week("p2", 4, "DDD estratégico I", "Linguagem ubíqua e subdomínios.", [
    D("Dia 1", 60, "Fundamentos de DDD. Se for fazer um curso em português, veja os de DDD na Alura ou o Full Cycle.", ["aluraddd", "fullcycle", "fcyt"]),
    D("Dia 2", 60, "Análise de domínio para microsserviços (Microsoft).", ["msdomain"]),
    D("Dia 3", 60, "Escreva um glossário de 20 termos do domínio do projeto e classifique os subdomínios (núcleo, apoio, genérico).", []),
    D("Dia 4 · prática", 150, "Faça um EventStorming do fluxo de pedido (post-its no diagrams.net).", ["es", "drawio"]),
    D("Dia 5 · revisão", 45, "Revise o glossário e os eventos de domínio.", [])
  ]),
  week("p2", 5, "DDD estratégico II", "Bounded contexts e mapa de contextos.", [
    D("Dia 1", 60, "Bounded Context (Fowler).", ["fowlerbc"]),
    D("Dia 2", 60, "Context Map e padrões de relacionamento (DDD Crew).", ["dddcrew"]),
    D("Dia 3", 60, "Defina os contextos do projeto e como se relacionam.", []),
    D("Dia 4 · prática", 150, "Reorganize os módulos por bounded context e escreva o ADR correspondente.", ["adr2"]),
    D("Dia 5 · revisão", 45, "Peça feedback sobre o mapa de contextos a um colega.", [])
  ]),
  week("p2", 6, "DDD tático", "Entidades, agregados e eventos de domínio.", [
    D("Dia 1", 60, "Entidades e objetos de valor.", ["msdotnet"]),
    D("Dia 2", 60, "Agregados e invariantes.", ["msdotnet"]),
    D("Dia 3", 60, "Repositórios, serviços de domínio e eventos de domínio.", ["msdotnet"]),
    D("Dia 4 · prática", 180, "Implemente o agregado Pedido com regras de negócio e testes unitários.", ["nest"]),
    D("Dia 5 · revisão", 45, "Revise as invariantes e cubra os casos de borda.", [])
  ]),
  week("p2", 7, "Arquitetura hexagonal e Clean", "Isolar o domínio de frameworks e infraestrutura.", [
    D("Dia 1", 60, "Arquitetura hexagonal (portas e adaptadores).", ["hex"]),
    D("Dia 2", 60, "Clean Architecture (regra da dependência).", ["clean"]),
    D("Dia 3", 60, "Desenhe as portas e adaptadores do projeto.", ["drawio"]),
    D("Dia 4 · prática", 150, "Refatore com portas (PedidoRepository, PagamentoGateway) e adaptadores concretos.", ["nest"]),
    D("Dia 5 · revisão", 45, "Verifique se o domínio não importa nada de infraestrutura.", [])
  ]),
  week("p2", 8, "C4 e ADRs", "Documentar a arquitetura para os outros entenderem.", [
    D("Dia 1", 60, "C4, níveis 1 e 2.", ["c4"]),
    D("Dia 2", 60, "C4, nível 3. Ferramentas: Structurizr ou Mermaid.", ["structurizr", "mermaid"]),
    D("Dia 3", 60, "Como escrever bons ADRs: contexto, decisão, consequências.", ["adrsite"]),
    D("Dia 4 · prática", 150, "Diagramas C4 (níveis 1 a 3) do projeto e no mínimo 5 ADRs no repositório.", ["drawio", "adr2"], true),
    D("Dia 5 · revisão", 45, "Peça a um colega para ler e dizer o que não entendeu.", [])
  ]),
  week("p2", 9, "Dados e consistência", "Transações, índices e consultas.", [
    D("Dia 1", 60, "Transações e níveis de isolamento no PostgreSQL.", ["pgiso"]),
    D("Dia 2", 60, "Índices e planos de execução (EXPLAIN).", ["pgexplain"]),
    D("Dia 3", 60, "Consistência eventual e o teorema CAP (livro DDIA é opcional e pago).", ["ddia"]),
    D("Dia 4 · prática", 150, "Otimize 3 consultas do projeto com EXPLAIN e índices; registre antes e depois.", ["pgexplain"]),
    D("Dia 5 · revisão", 45, "Escreva um ADR sobre a estratégia de consistência.", ["adr2"])
  ]),
  week("p2", 10, "System design I", "Método para resolver problemas de escala.", [
    D("Dia 1", 60, "Método: requisitos, estimativas, APIs, dados e escala.", ["sdprimer"]),
    D("Dia 2", 60, "Cache, filas, CDN e particionamento.", ["sdprimer"]),
    D("Dia 3", 60, "Assista a 2 vídeos de system design (use legenda em inglês).", ["bbg", "reactor"]),
    D("Dia 4 · prática", 90, "Resolva “encurtador de URL” em 45 min no diagrams.net, explicando em voz alta.", ["drawio"]),
    D("Dia 5 · revisão", 45, "Compare com uma solução de referência e anote o que faltou.", ["sdprimer"])
  ]),
  week("p2", 11, "System design II", "Mais problemas, mais fluência.", [
    D("Dia 1", 60, "Estude o desenho de um limitador de requisições (rate limiter).", ["sdprimer"]),
    D("Dia 2", 60, "Estude notificações e feed de notícias.", ["sdprimer", "bbg"]),
    D("Dia 3", 60, "Resolva um deles por conta própria em 45 min.", ["drawio"]),
    D("Dia 4 · prática", 120, "Grave um áudio de 10 min explicando a solução (em português) e escute criticamente.", []),
    D("Dia 5 · revisão", 45, "Anote 3 padrões que se repetiram nos problemas.", [])
  ]),
  week("p2", 12, "Artigo e fechamento", "Publicar sua evidência de arquitetura.", [
    D("Dia 1", 60, "Defina a tese do artigo: “como decidi a arquitetura de X e o que descartei”.", []),
    D("Dia 2", 90, "Escreva o rascunho com 3 trade-offs reais e diagramas C4.", ["c4"]),
    D("Dia 3", 60, "Revise o texto e peça feedback a um colega.", []),
    D("Dia 4 · publicação", 60, "Publique o artigo e divulgue para sua audiência.", ["devto"], true),
    D("Dia 5 · revisão", 45, "Atualize o LinkedIn e o README do repositório de ADRs.", [])
  ])
]});

// ===== FASE 3 (nível semanal)
function wk3(pid, n, title, goal, est, pr, ent, estL, prL, entL) {
  return week(pid, n, title, goal, [
    D("Estudo", 180, est, estL || []),
    D("Prática", 180, pr, prL || []),
    D("Entrega", 60, ent, entL || [])
  ]);
}
PHASES.push({ id: "p3", color: "#0d9488", title: "Fase 3: Infra, Kubernetes e observabilidade", sub: "Meses 8 a 11. Terraform, CKA e operação do que você desenha.",
  note: "Esta fase está em nível semanal (estudo, prática, entrega) porque ferramentas e versões mudam em um ano. Quando chegar aqui, peça o detalhamento dia a dia com os links atualizados. Em português: série Descomplicando o Kubernetes (16 dias, gratuita) e cursos da LINUXtips, DevOps Pro e Alura (pagos).",
  weeks: [
  wk3("p3", 1, "Terraform: HCL, providers e state", "Primeira infra declarada.", "Siga os tutoriais oficiais de primeiros passos na AWS. Opcional pago em português: cursos de Terraform na Alura.", "Provisione uma VPC e um bucket com Terraform (use o LocalStack para praticar sem custo).", "Repositório de infra criado e commitado.", ["tfaws", "tftut", "alurator"], ["localstack"], ["gh"]),
  wk3("p3", 2, "Variáveis, outputs e dados", "Código parametrizável.", "Variáveis, locals, outputs, data sources e for_each nos tutoriais.", "Parametrize a VPC por ambiente (dev e prod).", "Dois ambientes criados a partir do mesmo código.", ["tftut"], ["localstack"], []),
  wk3("p3", 3, "Backend remoto e state", "State seguro e compartilhado.", "State remoto em S3, locking e workspaces.", "Configure o backend remoto no S3 e teste o locking.", "ADR: estratégia de state e ambientes.", ["tftut"], ["tfaws"], ["adr2"]),
  wk3("p3", 4, "Módulos e infra completa", "Infra reutilizável do projeto.", "Módulos: entradas, saídas e boas práticas.", "Descreva toda a infra do projeto-âncora em módulos (rede, banco, compute).", "Infra do projeto 100% em Terraform.", ["tftut"], ["tfgomex"], []),
  wk3("p3", 5, "Prova Terraform Associate", "Certificação conquistada.", "Faça os tutoriais de preparação e revise o guia da prova.", "Faça simulados e refaça os laboratórios dos pontos fracos.", "Passar na Terraform Associate.", ["tfassoc", "tfcert"], ["tftut"], ["tfcert"]),
  wk3("p3", 6, "Kubernetes: dias 1 a 3", "Primeiro cluster e Pods.", "Descomplicando o Kubernetes, Day 1 (conceitos), Day 2 (Pod) e Day 3 (Deployment).", "Crie um cluster local com kind e rode a API do projeto.", "Manifests (Deployment e Service) no repositório.", ["desck8s", "linuxtips"], ["kind"], []),
  wk3("p3", 7, "Kubernetes: dias 4 a 6", "ReplicaSet, DaemonSet, probes e cluster.", "Day 4 (ReplicaSet, DaemonSet e probes), Day 5 (instalação de cluster) e Day 6.", "Adicione liveness/readiness probes e limites de recursos à API.", "Probes e limites configurados e testados.", ["desck8s"], ["killercoda"], []),
  wk3("p3", 8, "Kubernetes: dias 7 a 9", "Configuração, armazenamento e Ingress.", "Day 7 e 8, e Day 9 (Ingress).", "Exponha a API via Ingress; use ConfigMap e Secret.", "Ingress funcionando localmente.", ["desck8s", "k8sdocs"], ["kind"], []),
  wk3("p3", 9, "Kubernetes: dias 10 a 12", "TLS, labels, HPA e scheduling.", "Day 10 (TLS e cert-manager), Day 11 (HPA e metrics-server) e Day 12 (taints, tolerations, affinity).", "Configure HPA para a API e teste com carga.", "HPA validado com um teste de carga.", ["desck8s"], ["k6"], []),
  wk3("p3", 10, "Kubernetes: dias 13 a 15", "Políticas, rede e RBAC.", "Day 13 (Kyverno), Day 14 (Network Policies) e Day 15 (RBAC).", "Restrinja o tráfego entre pods e crie um perfil de acesso mínimo.", "NetworkPolicy e RBAC aplicados ao projeto.", ["desck8s"], ["killercoda"], []),
  wk3("p3", 11, "Helm e deploy do projeto", "Empacotar e implantar.", "Day 16 (Helm).", "Empacote o projeto em um chart e implante no cluster.", "Chart do projeto publicado no repositório.", ["desck8s", "deschelm"], ["kind"], []),
  wk3("p3", 12, "Observabilidade", "Métricas, traces e logs.", "Descomplicando o Prometheus e o guia do OpenTelemetry.", "Instrumente a API com OpenTelemetry e crie dashboards no Grafana.", "Dashboard com SLIs e um alerta de burn rate.", ["descprom", "otel", "sre"], ["oteldemo"], []),
  wk3("p3", 13, "CI/CD e deploy progressivo", "Pipeline com canary ou blue-green.", "GitHub Actions e Descomplicando o ArgoCD.", "Pipeline que constrói, testa e faz deploy com canary ou blue-green.", "Pipeline funcionando de ponta a ponta.", ["gh", "descargo", "esm10"], ["gh"], []),
  wk3("p3", 14, "Preparação prática para a CKA", "Velocidade e domínio da documentação.", "Treine os domínios da CKA usando a documentação oficial (é permitida na prova).", "Resolva laboratórios cronometrados no Killercoda.", "Lista dos 10 comandos kubectl que você ainda erra.", ["k8sdocs", "cka"], ["killercoda"], []),
  wk3("p3", 15, "Simulados da CKA", "Chegar com folga na prova.", "Revise os erros dos laboratórios.", "Faça os 2 simulados do killer.sh (confirme se vêm com a inscrição).", "Nota nos simulados anotada e plano para os pontos fracos.", ["killer"], ["killer"], []),
  wk3("p3", 16, "Prova CKA e post", "Certificação publicada.", "Revisão final e descanso na véspera.", "Prova CKA (exame prático, em inglês).", "Post “Do zero à produção com Terraform e K8s” e LinkedIn atualizado.", ["cka"], ["cka"], ["devto"])
]});

// ===== FASE 4 (nível semanal)
PHASES.push({ id: "p4", color: "#db2777", title: "Fase 4: Sistemas distribuídos e IA", sub: "Meses 12 a 15. Consistência distribuída e decisões com IA em produção.",
  note: "Também em nível semanal. Em português: padrões de nuvem da Microsoft e cursos de Kafka e microsserviços da Alura (pagos). Conteúdo de RAG, MCP e avaliação de IA é majoritariamente em inglês e muda rápido, então peça o detalhamento dia a dia quando chegar aqui.",
  weeks: [
  wk3("p4", 1, "Saga e Outbox", "Consistência sem transação distribuída.", "Padrão Saga (Microsoft, PT) e Transactional Outbox.", "Desenhe o fluxo pedido, estoque e pagamento com compensações.", "Diagrama de sequência e ADR da Saga.", ["mssaga", "msiosaga", "msioout"], ["drawio"], ["adr2"]),
  wk3("p4", 2, "CQRS, idempotência e eventos", "Leitura e escrita separadas e operações seguras.", "CQRS e catálogo de padrões.", "Defina chaves de idempotência e eventos de domínio.", "Contratos de eventos documentados.", ["mscqrs", "msio", "msapi"], ["nest"], []),
  wk3("p4", 3, "Kafka: fundamentos", "Tópicos, partições e consumidores.", "Cursos gratuitos da Confluent (inglês) ou Kafka na Alura (pago, português).", "Suba o Kafka local e produza e consuma eventos.", "Produtor e consumidor do projeto funcionando.", ["confluent", "alurakafka"], ["kafka"], []),
  wk3("p4", 4, "Kafka: confiabilidade", "Retentativas, DLQ e reprocessamento.", "Garantias de entrega e consumer groups.", "Implemente retry, DLQ e replay.", "Teste derrubando um consumidor sem perder mensagens.", ["kafka", "confluent"], ["kafka"], []),
  wk3("p4", 5, "Implementar a Saga (1)", "Pedido e Estoque.", "Revise os ADRs da semana 1.", "Implemente o fluxo pedido para estoque com compensação.", "Testes de ponta a ponta do caminho feliz e da falha.", ["mssaga"], ["nest"], []),
  wk3("p4", 6, "Implementar a Saga (2)", "Pagamento e Outbox.", "Revise Outbox.", "Adicione pagamento e a tabela outbox no PostgreSQL.", "Eventos publicados sem perda mesmo com falhas.", ["msioout"], ["nest"], []),
  wk3("p4", 7, "Idempotência e DLQ no projeto", "Operações repetidas sem efeitos duplicados.", "Padrões de idempotência.", "Aplique chaves de idempotência na API e nos consumidores.", "Teste enviando a mesma requisição 10 vezes.", ["msapi"], ["nest"], []),
  wk3("p4", 8, "Testes de carga e falhas", "Validar sob estresse.", "Documentação do k6.", "Teste de carga no fluxo e derrube dependências de propósito.", "Relatório com gargalos e correções.", ["k6", "sre"], ["k6"], []),
  wk3("p4", 9, "IA: RAG com pgvector", "Busca semântica sobre o catálogo.", "Conceitos de RAG e embeddings (cursos curtos gratuitos em inglês).", "Indexe o catálogo no PostgreSQL com pgvector e crie a busca.", "Busca semântica funcionando com exemplos.", ["dlai", "pgvector"], ["pgvector"], []),
  wk3("p4", 10, "IA: gateway, custo e latência", "IA com orçamento e fallback.", "Padrões de gateway de IA, timeout e fallback.", "Crie um gateway com fallback entre provedores e registro de custo por chamada.", "Painel de custo e latência por requisição.", ["otel", "msapi"], ["otel"], []),
  wk3("p4", 11, "IA: avaliação e segurança", "Medir qualidade e evitar abuso.", "OWASP Top 10 para LLMs e prompt injection.", "Monte um conjunto de avaliação e rode no CI.", "Pipeline que falha se a qualidade cair.", ["owaspllm", "dlai"], ["gh"], []),
  wk3("p4", 12, "MCP: parte 1", "Expor a API como ferramentas.", "Documentação do MCP.", "Crie um servidor MCP com 2 ferramentas (consultar pedido, criar pedido).", "Servidor funcionando localmente.", ["mcp"], ["mcp"], []),
  wk3("p4", 13, "MCP: permissões e governança", "Privilégio mínimo para agentes.", "Autenticação, escopos e auditoria.", "Adicione autenticação e limite o que cada ferramenta pode fazer.", "ADR de governança de agentes.", ["mcp", "owaspllm"], ["mcp"], ["adr2"]),
  wk3("p4", 14, "Observabilidade do fluxo todo", "Ver o caminho de um pedido.", "Tracing distribuído.", "Propague trace id por API, Kafka e consumidores.", "Trace de um pedido de ponta a ponta.", ["otel", "oteldemo"], ["otel"], []),
  wk3("p4", 15, "Estudo de caso (PT)", "Contar a história com evidências.", "Releia seus ADRs e diagramas.", "Escreva o estudo de caso: problema, decisões, trade-offs e resultados medidos.", "Publicar o estudo de caso em português.", ["adr2", "c4"], ["devto"], ["devto"]),
  wk3("p4", 16, "Estudo de caso (EN) e checkpoint", "Alcance internacional.", "Revise o texto com atenção ao inglês técnico.", "Traduza e adapte o estudo de caso para inglês.", "Publicar a versão em inglês e atualizar o LinkedIn.", ["bbc"], ["devto"], ["devto"])
]});

// ===== FASE 5
PHASES.push({ id: "p5", color: "#16a34a", title: "Fase 5: Decisão da pós", sub: "Mês 16. Decidir com dados, não com medo.", weeks: [
  week("p5", 1, "Decidir sobre a pós", "Escolha informada.", [
    D("Dia 1", 60, "Revise o que a trilha entregou: certificações, projeto, ADRs, posts.", []),
    D("Dia 2", 45, "Pergunte ao RH se a empresa banca ou reembolsa pós-graduação.", []),
    D("Dia 3", 60, "Peça grade completa e preço atualizados das duas pós e compare.", ["fullcycle"]),
    D("Dia 4 · decisão", 60, "Decida: fazer a pós ou seguir só com certificações e experiência.", [], true),
    D("Dia 5 · revisão", 45, "Planeje o próximo ciclo e adicione os itens na aba “Meus itens”.", [])
  ])
]});



