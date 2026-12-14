# Código-fonte — LinkDown

## Downloads

Os códigos-fonte são disponibilizados junto aos instaladores nas [Releases oficiais](https://github.com/guuzanotti/LinkDown/releases).

Arquivos preparados para a nova atualização:

- `LinkDown-Fonte-Android.zip` — código Android recuperado, com Smali, DEX, patches e componentes de recompilação; não é o projeto Java original completo.
- `LinkDown-Fonte-PS5.tar.gz` — código-fonte PS5 em arquivo compactado único.
- `SHA256SUMS.txt` — hashes dos instaladores e dos códigos-fonte.

Após a publicação da atualização, baixe os arquivos da Release mais recente. Não é necessário juntar partes do novo código-fonte PS5. As publicações anteriores podem ter arquivos divididos; consulte suas instruções específicas.

## Extração e integridade

Extraia o ZIP Android e o TAR.GZ PS5 com um descompactador compatível. Em Linux/macOS, o TAR.GZ também pode ser extraído com:

```sh
tar -xzf LinkDown-Fonte-PS5.tar.gz
```

Confira os hashes da publicação correspondente: no Linux, `sha256sum -c SHA256SUMS.txt`; no macOS, `shasum -a 256 nome-do-arquivo`; no Windows, `certutil -hashfile nome-do-arquivo SHA256`.

- [Hashes dos arquivos preparados para a nova atualização](docs/SHA256SUMS-atualizacao.txt)
- [Hashes dos instaladores da publicação anterior](docs/SHA256SUMS.txt)

Consulte [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). A chave privada de assinatura do Android não é distribuída.
