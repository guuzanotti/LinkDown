// A página acompanha automaticamente os arquivos da release pública mais recente.
const repository = 'https://github.com/guuzanotti/LinkDown';
const aliases = {'LinkDown-Android.apk':['LinkDown-Android.apk','LinkDown.apk'],'LinkDown-PS5-Fonte.tar.gz':['LinkDown-PS5-Fonte.tar.gz','LinkDown-Fonte-PS5.tar.gz'],'LinkDown-Android-Fonte.zip':['LinkDown-Android-Fonte.zip','LinkDown-Fonte-Android.zip']};
fetch('https://api.github.com/repos/guuzanotti/LinkDown/releases/latest')
  .then(response => { if (!response.ok) throw new Error('Release indisponível'); return response.json(); })
  .then(release => {
    const assets = Array.isArray(release.assets) ? release.assets : [];
    document.querySelectorAll('[data-asset]').forEach(link => {
      const names = aliases[link.dataset.asset] || [link.dataset.asset];
      const asset = assets.find(item => names.includes(item.name));
      link.href = asset ? asset.browser_download_url : repository + '/releases/latest';
    });
    const hash = assets.find(item => ['LinkDown-Android-SHA256.txt','LinkDown-SHA256.txt','SHA256SUMS.txt'].includes(item.name));
    const hashLink = document.querySelector('#hash-link');
    if (hashLink) hashLink.href = hash ? hash.browser_download_url : repository + '/releases/latest';
    const note = document.querySelector('#release-note');
    if (note) note.textContent = 'Instaladores oficiais da publicação mais recente.';
  })
  .catch(() => {
    const note = document.querySelector('#release-note');
    if (note) note.textContent = 'Instaladores oficiais disponíveis no GitHub Releases.';
  });
