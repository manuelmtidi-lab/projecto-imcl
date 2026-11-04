import { Link, router } from '@inertiajs/react';

export default function Index({ noticias }) {
  function apagar(id) {
    if (confirm('Apagar esta notícia?')) {
      router.delete(`/admin/noticias/${id}`);
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1>Notícias</h1>
      <Link href="/admin/noticias/create">+ Nova notícia</Link>

      <table width="100%" border="1" cellPadding="8" style={{ marginTop: 16 }}>
        <thead>
          <tr><th>Título</th><th>Estado</th><th>Acções</th></tr>
        </thead>
        <tbody>
          {noticias.data.map(n => (
            <tr key={n.id}>
              <td>{n.titulo}</td>
              <td>{n.publicado_em ? 'Publicada' : 'Rascunho'}</td>
              <td>
                <Link href={`/admin/noticias/${n.id}/edit`}>Editar</Link>{' '}
                <button onClick={() => apagar(n.id)}>Apagar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 16 }}>
        {noticias.links.map((l, i) => (
          l.url
            ? <Link key={i} href={l.url} dangerouslySetInnerHTML={{ __html: l.label }}
                    style={{ marginRight: 8, fontWeight: l.active ? 'bold' : 'normal' }} />
            : <span key={i} dangerouslySetInnerHTML={{ __html: l.label }} style={{ marginRight: 8 }} />
        ))}
      </div>
    </div>
  );
}