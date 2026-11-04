import { useForm } from '@inertiajs/react';

export default function Login() {
  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
  });

  function submit(e) {
    e.preventDefault();
    post('/login');
  }

  return (
    <form onSubmit={submit}>
      <input
        type="email"
        placeholder="Email"
        value={data.email}
        onChange={e => setData('email', e.target.value)}
      />
      {errors.email && <p>{errors.email}</p>}

      <input
        type="password"
        placeholder="Palavra-passe"
        value={data.password}
        onChange={e => setData('password', e.target.value)}
      />

      <button disabled={processing}>Entrar</button>
    </form>
  );
}