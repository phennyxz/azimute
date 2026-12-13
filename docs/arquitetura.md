# Arquitetura e formato

O editor v1.3 é uma aplicação estática de HTML, CSS e JavaScript, sem dependências de instalação. A página carrega scripts clássicos em sequência; eles compartilham o estado do mapa no navegador.

A v1.3 armazena metadados e mapas em registros separados no IndexedDB. A lista de projetos lê apenas metadados; o mapa selecionado é carregado sob demanda. O limite de armazenamento da origem continua compartilhado.

## Componentes

- `assets.js`: biblioteca de imagens e recursos do projeto.
- `core.js`: cenas, conexões, persistência e importação/exportação do mapa.
- `areas.js`: geometria e edição das áreas de uma cena.
- `history.js`: narrativa, histórico de alterações e auditoria.
- `logic.js`: gatilhos, condições, ações e parâmetros declarativos.
- `config.js`: importação de recursos e cenas, framepages e prévia de animação.
- `start.js`: inicialização; `css/editor.css` reúne os estilos.

## Dados

O JSON usa `version: 1`, `nodes` para cenas e `edges` para conexões. Cada cena pode conter `areas`, com retângulo normalizado e, opcionalmente, quatro pontos normalizados para sua geometria. Áreas de portal podem referenciar uma cena e área de destino. Há campos de narrativa e o objeto opcional `logic`, com gatilho, condições, ações e parâmetros. `project` pode conter `backgrounds`, `framepages` e `mods`.

Os campos adicionais da v1.2 são opcionais em mapas legados. A importação preserva campos desconhecidos, mas isso não garante que outros programas entendam os novos campos. Imagens importadas ficam como dados base64; imagens legadas podem ser caminhos relativos.

Ao importar cenas, IDs de cenas e áreas e conexões internas são remapeados; conexões externas são descartadas. Referências textuais em ações e parâmetros não são remapeadas automaticamente. Confira-as após importar ou duplicar.

## Integração com jogos

O editor não executa a lógica, física, cutscenes ou módulos armazenados. O jogo consumidor define o significado dos campos, valida as referências e implementa execução e persistência. O Gatinho v0.5 é um exemplo de consumidor de mapas anteriores; compatibilidade integral com a lógica adicional da v1.2 não está estabelecida.

O arquivo `mods/exemplo.mod.js` ilustra uma ideia de contrato, não uma API estável nem código executado pelo editor.
