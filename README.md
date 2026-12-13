# Azimute — Visual Game Authoring Toolkit

**Estado: experimental / pré-alpha.** Azimute é um editor visual de mapas e autoria narrativa para jogos 2D e 2.5D baseados em cenas ilustradas. Nasceu durante o desenvolvimento de *Gatinho a Passeio*, mas pode servir a outros projetos.

A versão 1.3 está em [Azimute-v1.3/](Azimute-v1.3/) e adiciona gestão de projetos independentes. O editor permite organizar cenas, marcar áreas, conectar portais, descrever narrativa e lógica, importar recursos e exportar projetos JSON. O editor produz dados declarativos; um jogo ou runtime precisa interpretá-los. Não há runtime independente ou SDK público nesta versão.

## Começar

É necessário apenas um navegador moderno. Na raiz do repositório:

```sh
python3 -m http.server 8080
```

Acesse <http://localhost:8080/Azimute-v1.3/> e crie ou escolha um projeto. Use **Configuração** para importar imagens, framepages, módulos como texto e cenas; adicione cenários ao mapa e exporte em **Baixar mapa.json**. Consulte o [guia da v1.3](Azimute-v1.3/README.md) para os detalhes e limitações.

A biblioteca predefinida referencia imagens do jogo que não acompanham o repositório. Para usá-las, copie as pastas `praças/` e `v0/` do Covil Jogos para dentro de `Azimute-v1.3/`. Também é possível importar imagens próprias. O exemplo [cena.json](Azimute-v1.3/examples/cena.json) depende de uma dessas imagens.

Os projetos são salvos separadamente no IndexedDB do navegador, sujeito à capacidade compartilhada e à origem (endereço e porta). Um mapa salvo anteriormente na mesma origem pode ser copiado para um projeto na tela inicial. Exporte backups em JSON, especialmente antes de mudar de endereço. Imagens importadas são incorporadas ao projeto e podem aumentar bastante o arquivo.

## Estrutura

- [Azimute-v1.3/](Azimute-v1.3/): editor com gestão de projetos.
- [Azimute-v1.2/](Azimute-v1.2/): versão modular anterior.
- [legacy/azimute-v1.1.html](legacy/azimute-v1.1.html): versão histórica independente.
- [Arquitetura e formato](docs/arquitetura.md): organização, dados e integração.
- [Roteiro](ROADMAP.md): possibilidades futuras, sem compromisso de implementação.
- [Histórico](CHANGELOG.md): versões presentes neste repositório.

## Limitações e segurança

A v1.3 é um protótipo: a validação não cobre todas as referências da lógica, e importação ou duplicação de cenas pode exigir ajuste manual de referências textuais. Os módulos são armazenados como texto e não são executados pelo editor. O projeto não fornece servidor nem upload remoto. Confira dados e comportamento no motor de destino e mantenha backups.

## Licença

Ainda não definida pelo titular. A visibilidade pública do repositório não concede, por si só, licença de redistribuição ou uso comercial.
