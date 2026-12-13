# Azimute — Visual Game Authoring Toolkit

**Estado: experimental / pré-alpha.** Ferramenta de autoria visual para jogos 2D e 2.5D orientados a cenas ilustradas, geometria semântica, eventos e módulos de comportamento.

## Visão

Reduzir a distância entre uma ilustração e um ambiente jogável. O autor importa a arte, marca regiões, conecta cenas, descreve regras e exporta um projeto declarativo. Um runtime independente deverá interpretar esse projeto. Não pretendemos substituir motores 3D generalistas.

O projeto nasceu durante a produção de *Gatinho a Passeio*, mas não é restrito a esse jogo. Aventuras, investigação, atividades educacionais e visitas virtuais são aplicações candidatas.

## Estado da entrega

A base histórica monolítica v1.1 está em `legacy/azimute-v1.1.html`. A v1.2 modular existe como pacote local, mas sua publicação integral neste repositório está pendente; a documentação descreve explicitamente essa versão. Runtime, SDK público, exportador executável e integração VLG são propostas, não funcionalidades entregues.

| Componente | Estado |
|---|---|
| Editor espacial, portais, histórico e narrativa básica | Protótipo v1.1 |
| Importadores, framepages e lógica estruturada | Protótipo local v1.2 |
| Runtime, SDK e exportador | Planejado |

## Primeiros passos

Para executar a base histórica: clone o repositório, execute `python3 -m http.server 8080 --directory legacy` e abra `http://localhost:8080/azimute-v1.1.html`. As imagens originais do jogo não acompanham o código; copie os diretórios `praças/` e `v0/` para junto do HTML. Faça backup dos JSONs existentes. A origem do navegador determina o armazenamento local.

## Documentação

- [Arquitetura](docs/architecture.md)
- [Guia de autoria](docs/authoring.md)
- [Formato de projeto v1](specs/project-v1.md)
- [Proposta de API de módulos](specs/module-api-draft.md)
- [Runtime — desenho preliminar](runtime/README.md)
- [Segurança](SECURITY.md)
- [Roteiro](ROADMAP.md)
- [Contribuição](CONTRIBUTING.md)
- [Histórico](CHANGELOG.md)

## Princípios

Local-first, portabilidade, separação entre dados e código, IDs estáveis, comportamento declarativo, módulos explícitos e compatibilidade documentada. Integração com COVIL/Jogai será opcional. Nenhuma dependência operacional desses serviços é pressuposta.

## Licença

Licença ainda não definida pelo titular. A visibilidade pública do repositório não equivale a uma licença de redistribuição ou uso comercial.
