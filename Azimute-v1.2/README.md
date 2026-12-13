# Azimute 1.2

Editor de mapas e autoria narrativa, sem instalação de dependências.

## Uso
Extraia a pasta. Abra `index.html` em um navegador moderno, preferencialmente via servidor local: `python3 -m http.server 8080` dentro da pasta e acesse http://localhost:8080. Para as imagens antigas, copie as pastas `praças/` e `v0/` do jogo para a raiz desta pasta. Elas não foram fornecidas. Exporte o mapa antigo antes de mudar de endereço; o localStorage é específico da origem. Importe-o em Abrir JSON. Arquivos de imagem novos são incorporados em base64 no mapa. O armazenamento local pode atingir a quota; exporte JSON frequentemente. Não há upload remoto.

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
Editor declarativo, sem simulação de física ou execução de cutscenes/módulos. A auditoria legada não verifica integralmente referências da nova lógica. Testes de sintaxe e estrutura não substituem testes de navegador. Faça backup antes de usar em produção.
