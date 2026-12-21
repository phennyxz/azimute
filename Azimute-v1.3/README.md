# Azimute 1.3

Editor de mapas e autoria narrativa, sem instalação de dependências.

## Projetos e uso

Execute `python3 -m http.server 8080` na pasta do repositório e abra `http://localhost:8080/Azimute-v1.3/`. Ao iniciar, crie um projeto ou escolha um existente. No editor, **Projetos** permite voltar à lista, abrir, renomear ou excluir projetos. Cada projeto tem seu próprio mapa e recursos; somente o escolhido é carregado. Ao abrir outro JSON no editor, ele substitui o mapa do projeto ativo.

Os projetos são armazenados no IndexedDB deste navegador, separados por projeto. A lista carrega apenas metadados. Projetos compartilham a capacidade disponível para a mesma origem; um projeto grande pode ocupar espaço necessário aos demais. A capacidade varia conforme o navegador e o dispositivo. Um aviso aparece se o salvamento falhar; exporte o mapa em JSON com frequência. Limpar os dados do navegador pode apagar os projetos.

Se houver um mapa salvo pela v1.2 ou versão anterior na mesma origem (protocolo, domínio e porta), a tela inicial oferece **Copiar mapa anterior**. O original permanece intacto. Se a origem mudou ou o armazenamento antigo não estiver disponível, exporte JSON na versão antiga e abra-o em um projeto novo. A origem do navegador determina também onde ficam os projetos da v1.3.

Para as imagens antigas, copie `praças/` e `v0/` do jogo para dentro desta pasta. Elas não acompanham o editor. Imagens novas importadas são incorporadas em base64 ao mapa. Não há upload remoto.

Em navegadores com Web Locks, uma segunda aba não pode abrir ou excluir simultaneamente um projeto em edição. Sem esse recurso, evite editar o mesmo projeto em mais de uma aba.

## Configuração
- Backgrounds: importa PNG/JPEG/WebP, adiciona ao mapa e permite excluir imagens não utilizadas.
- Framepages: PNG, grade regular, margem e espaçamento em pixels, seleção ordenada de células, poses/animações nomeadas, FPS, loop, prévia canvas. Índices exportados começam em zero. Não suporta atlas irregular.
- Módulos JS: importa código como texto, ativa/desativa no manifesto, exporta e remove. Nenhum código importado é executado no editor. O contrato do motor é futuro; exemplo em `mods/`.
- Cenas: importa JSON de cena ou mapa, remapeia IDs de nós e áreas e os portais/arestas internos; conexões externas são descartadas. Referências textuais em ações e parâmetros (como IDs de área/cena) devem ser conferidas manualmente após importar ou duplicar. Exporta a cena selecionada e os recursos do projeto.

## Contrato de dados
`version:1` continua representando o formato legado. Novos campos opcionais: `project.backgrounds`, `project.framepages`, `project.mods`, `area.logic`. `logic.trigger` contém mode/event/intervalMs; `conditions` combina condições com AND; `actions` é a sequência ordenada; `params` contém propriedades específicas da classe. `area.narrative.once` indica ativação única, `requires` e `grants` eventos narrativos. A interpretação, persistência do estado de jogo e execução de ações pertencem ao motor, não ao editor. Campos textuais podem identificar recursos por ID ou convenção definida pelo motor. Importação da versão 1 mantém campos desconhecidos.

## Arquivos
`js/assets.js`: biblioteca e recursos; `js/core.js`: mapa, conexões e exportação; `js/areas.js`: geometria e edição de áreas; `js/history.js`: narrativa legada, histórico e auditoria; `js/logic.js`: parâmetros, condições e ações; `js/config.js`: importadores, configuração e prévia de sprites; `js/start.js`: inicialização; `css/editor.css`: estilos.

## Limites
Editor declarativo, sem simulação de física ou execução de cutscenes/módulos. A auditoria legada não verifica integralmente referências da nova lógica. A execução e a disponibilidade de armazenamento dependem do navegador. Faça backup antes de usar em produção.

## Referências de profundidade

Em **Áreas** de uma cena, marque duas áreas com o papel **Referência de profundidade**: uma próxima e outra ao fundo. Em cada área, ajuste **Escala de profundidade (%)** em Lógica e parâmetros estruturados; por exemplo, 100 para a frente e 50 para o fundo. A escala deve ser maior que zero. As áreas podem ser ajustadas pelas quinas e ficam salvas no JSON como `role: "depthReference"` e `logic.params.scalePercent`.

O motor do jogo deve usar a coordenada vertical do centro de cada área como referência e interpolar linearmente a escala pela posição vertical dos pés da entidade, limitando o resultado às escalas das duas referências. As referências precisam ter centros em alturas diferentes. A escala é relativa ao tamanho original do sprite: 100% mantém o tamanho, 50% reduz pela metade. O editor registra os dados; não simula nem aplica essa escala.
