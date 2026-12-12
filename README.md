# LinkDown

**Gerenciador de downloads para PS5, com controle remoto pelo Android.**  
Desenvolvido por **guuzanotti**.

## Recursos

- Downloads por links diretos e links de sites de hospedagem compatíveis.
- Suporte a Torrent (.torrent) e Magnet.
- Extração de arquivos ZIP, RAR e 7Z.
- Instalação e exclusão de PKG pelo PS5.
- Gerenciador de arquivos, com suporte ao SSD interno, NVMe e dispositivos USB/HD externos.
- Acompanhamento do progresso e controle pelo aplicativo Android, pela rede local.
- Limpeza de subpastas vazias identificadas como resíduos da extração, preservando jogos em formato de pasta.

## Downloads e instalação

Os instaladores oficiais estão disponíveis em [GitHub Releases](https://github.com/guuzanotti/LinkDown/releases/latest). Confira os [hashes SHA-256](docs/SHA256SUMS.txt) antes da instalação.

| Plataforma | Arquivo |
| --- | --- |
| PS5 | [LinkDown.ffpkg](https://github.com/guuzanotti/LinkDown/releases/latest/download/LinkDown.ffpkg) |
| Android | [LinkDown.apk](https://github.com/guuzanotti/LinkDown/releases/latest/download/LinkDown.apk) |
| iOS | Planejado para desenvolvimento em breve; sem data de lançamento confirmada |

O PS5 precisa de um ambiente homebrew compatível. No Android, instale o APK oficial e faça o pareamento com o LinkDown aberto no PS5, seguindo as instruções exibidas. Mantenha os aparelhos na mesma rede local.

A compatibilidade com hospedagens, firmwares e dispositivos pode variar. Use o aplicativo apenas para conteúdos que você tenha autorização para baixar e instalar.

## Código-fonte

Os arquivos da versão v1.0 e as instruções para reconstruir o ZIP do PS5 estão em [Código-fonte e verificação SHA-256](CODIGO-FONTE.md).

## Bugs, sugestões e suporte

Encontrou algum erro ou tem uma ideia de melhoria? Envie um relato em [Issues](https://github.com/guuzanotti/LinkDown/issues/new/choose). Você também pode enviar relatos de bugs, dúvidas e sugestões diretamente para [26zanotti@gmail.com](mailto:26zanotti@gmail.com).

Ao relatar um problema, informe o aparelho, firmware ou versão do Android, armazenamento utilizado, passos para reproduzir e mensagem de erro. Capturas de tela são úteis, mas não compartilhe senhas, tokens, chaves privadas ou links de download privados.

## Créditos e licenças

Desenvolvimento e integração do LinkDown: **guuzanotti**. O projeto PS5 deriva de PS Play, com origem em [ProsperoPlayer](https://github.com/KINGDKAK/ProsperoPlayer), e utiliza componentes de terceiros, incluindo partes do [PS5 Web File Manager](https://github.com/owendswang/ps5-web-file-manager). A versão PS5 mantém a licença GPL-3.0-or-later. Os avisos completos e a licença devem acompanhar os arquivos distribuídos. O código Android disponível é uma recuperação do APK final (Smali, DEX e patches), não o projeto Java original completo.

