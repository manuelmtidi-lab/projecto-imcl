export default function Form({ data, setData, errors, processing, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="grid gap-4 max-w-2xl">
      <div>
        <label className="block text-sm font-medium mb-1">Título</label>
        <input
          className="w-full border rounded p-2"
          value={data.titulo}
          onChange={e => setData('titulo', e.target.value)}
        />
        {errors.titulo && <p className="text-red-600 text-sm">{errors.titulo}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Conteúdo</label>
        <textarea
          rows="10"
          className="w-full border rounded p-2"
          value={data.conteudo}
          onChange={e => setData('conteudo', e.target.value)}
        />
        {errors.conteudo && <p className="text-red-600 text-sm">{errors.conteudo}</p>}
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={data.publicada}
          onChange={e => setData('publicada', e.target.checked)}
        />
        Publicada
      </label>

      <button disabled={processing} className="bg-blue-900 text-white px-4 py-2 rounded w-fit">
        Guardar
      </button>
    </form>
  );
}