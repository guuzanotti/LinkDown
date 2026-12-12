# Código-fonte — LinkDown v1.0

## Downloads

- [LinkDown-Fonte-Android.zip](https://github.com/guuzanotti/LinkDown/releases/download/v1.0/LinkDown-Fonte-Android.zip)
- [LinkDown-PS5-Fonte.zip.part01](https://github.com/guuzanotti/LinkDown/releases/download/v1.0/LinkDown-PS5-Fonte.zip.part01)
- [LinkDown-PS5-Fonte.zip.part02](https://github.com/guuzanotti/LinkDown/releases/download/v1.0/LinkDown-PS5-Fonte.zip.part02)
- [LinkDown-PS5-Fonte.zip.part03](https://github.com/guuzanotti/LinkDown/releases/download/v1.0/LinkDown-PS5-Fonte.zip.part03)

O código PS5 foi dividido em três partes binárias para facilitar o envio. Baixe todas para a mesma pasta. O Android é distribuído como código recuperado (Smali, DEX e patches), não como projeto Java original completo.

## Reconstruir o ZIP do PS5

Linux/macOS (terminal):

```sh
cat LinkDown-PS5-Fonte.zip.part01 LinkDown-PS5-Fonte.zip.part02 LinkDown-PS5-Fonte.zip.part03 > LinkDown-PS5-Fonte.zip
```

Windows (Prompt de Comando, não PowerShell):

```bat
copy /b LinkDown-PS5-Fonte.zip.part01+LinkDown-PS5-Fonte.zip.part02+LinkDown-PS5-Fonte.zip.part03 LinkDown-PS5-Fonte.zip
```

Depois verifique o SHA-256 do ZIP reconstruído e extraia-o normalmente. No Linux, use `sha256sum LinkDown-PS5-Fonte.zip`; no macOS, `shasum -a 256 LinkDown-PS5-Fonte.zip`; no Windows, `certutil -hashfile LinkDown-PS5-Fonte.zip SHA256`.

## SHA-256

```text
df5e88806db7bd5e530f2bed9ea9af870b2e999afdacc2d9d76e24c5baf10f9c  LinkDown-Fonte-Android.zip
76a7c268688c9501813a310d50a6ef4c4894f618fb9e19f4ae91d59097c17c6f  LinkDown-PS5-Fonte.zip.part01
c67513ad36da819e3c038172846895569b3ad9342f98711eb7bbe1cbcb8b7bd9  LinkDown-PS5-Fonte.zip.part02
f29648d0f1dbf1cf71d44e302741170d910f17313a5edf82131c2b0c1394582e  LinkDown-PS5-Fonte.zip.part03
36e4c3d957c86e1f20eb98c7f1a13385c0cfe7dd23ae5f58a3a3af787d0ca1eb  LinkDown-PS5-Fonte.zip
```

Consulte [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). A assinatura privada do Android não é distribuída.
