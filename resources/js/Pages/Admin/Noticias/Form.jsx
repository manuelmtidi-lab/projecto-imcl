export default function Form({ data, setData, errors, processing, onSubmit, imagemAtual }) {
  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 600 }}>
      <div>
        <input placeholder="Título" value={data.titulo}
               onChange={e => setData('titulo', e.target.value)} />
        {errors.titulo && <p style={{ color: 'red' }}>{errors.titulo}</p>}
      </div>

      <div>
        <textarea placeholder="Resumo" value={data.resumo}
                  onChange={e => setData('resumo', e.target.value)} />
        {errors.resumo && <p style={{ color: 'red' }}>{errors.resumo}</p>}
      </div>

      <div>
        <textarea rows="8" placeholder="Conteúdo" value={data.conteudo}
                  onChange={e => setData('conteudo', e.target.value)} />
        {errors.conteudo && <p style={{ color: 'red' }}>{errors.conteudo}</p>}
      </div>

      <div>
        {imagemAtual && <img src={`/storage/${imagemAtual}`} width="150" alt="" />}
        <input type="file" onChange={e => setData('imagem', e.target.files[0])} />
        {errors.imagem && <p style={{ color: 'red' }}>{errors.imagem}</p>}
      </div>

      <label>
        <input type="checkbox" checked={data.publicado}
               onChange={e => setData('publicado', e.target.checked)} />
        {' '}Publicar
      </label>

      <button disabled={processing}>Guardar</button>
    </form>
  );
}