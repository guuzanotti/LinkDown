// Vincula os downloads e os hashes à mesma publicação pública.
const base = 'https://github.com/guuzanotti/LinkDown';
fetch('https://api.github.com/repos/guuzanotti/LinkDown/releases/latest')
  .then(r => { if (!r.ok) throw Error('Release indisponível'); return r.json(); })
  .then(release => {
    document.querySelectorAll('[data-asset]').forEach(a => {
      const asset = release.assets.find(x => x.name === a.dataset.asset);
      if (asset) a.href = asset.browser_download_url;
    });
    const hashes = release.assets.find(x => x.name === 'LinkDown-SHA256.txt') || release.assets.find(x => x.name === 'SHA256SUMS.txt');
    const hashLink = document.querySelector('#hash-link');
    if (hashLink) hashLink.href = hashes ? hashes.browser_download_url : (release.tag_name === 'v1.0' ? 'SHA256SUMS.txt' : release.html_url);
    document.querySelector('#release-note').textContent = 'Confira os instaladores oficiais e os hashes de integridade na release.';
  })
  .catch(() => {
    const hashLink = document.querySelector('#hash-link');
    // Preserva o link direto já definido no HTML se a API estiver indisponível.
    document.querySelector('#release-note').textContent = 'Consulte os instaladores e hashes no GitHub Releases.';
  });
