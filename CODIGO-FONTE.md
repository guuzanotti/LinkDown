# Código-fonte — LinkDown

## Downloads

Os códigos-fonte são disponibilizados junto aos instaladores nas [Releases oficiais](https://github.com/guuzanotti/LinkDown/releases).

Arquivos da atualização publicada:

- [LinkDown-Android-Fonte.zip](https://github.com/guuzanotti/LinkDown/releases/latest/download/LinkDown-Android-Fonte.zip) — código Android recuperado, com Smali, DEX, patches e componentes de recompilação; não é o projeto Java original completo.
- [LinkDown-PS5-Fonte.tar.gz](https://github.com/guuzanotti/LinkDown/releases/latest/download/LinkDown-PS5-Fonte.tar.gz) — código-fonte PS5 em arquivo compactado único.
- [LinkDown-Android-SHA256.txt](https://github.com/guuzanotti/LinkDown/releases/latest/download/LinkDown-Android-SHA256.txt) — hashes do instalador e código-fonte Android. Para verificar também o PS5, consulte a lista completa abaixo.

Baixe os arquivos da Release mais recente. Não é necessário juntar partes do novo código-fonte PS5. As publicações anteriores podem ter arquivos divididos; consulte suas instruções específicas.

## Extração e integridade

Extraia o ZIP Android e o TAR.GZ PS5 com um descompactador compatível. Em Linux/macOS, o TAR.GZ também pode ser extraído com:

```sh
tar -xzf LinkDown-PS5-Fonte.tar.gz
```

Confira os hashes da publicação correspondente: no Linux, use a [lista com os nomes atuais dos arquivos](docs/SHA256SUMS-atualizacao.txt) e execute `sha256sum -c SHA256SUMS-atualizacao.txt` na pasta dos downloads; no macOS, `shasum -a 256 nome-do-arquivo`; no Windows, `certutil -hashfile nome-do-arquivo SHA256`.

- [Hashes dos arquivos da atualização publicada](docs/SHA256SUMS-atualizacao.txt)
- [Hashes dos instaladores da publicação inicial](docs/SHA256SUMS.txt)

Consulte [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). A chave privada de assinatura do Android não é distribuída.
