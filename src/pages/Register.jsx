import { useState } from 'react';
import Field from '../components/Field.jsx';
import Button from '../components/Button.jsx';
import Icon from '../components/Icon.jsx';
import { Link, useRouter } from '../router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { CITIES, homeFor } from '../data/constants.js';

const types = [
  { id: 'volunteer', icon: 'heart', title: 'Доброволец', text: 'Искам да помагам' },
  { id: 'organization', icon: 'building', title: 'Организация', text: 'Търся доброволци' },
];

export default function Register() {
  const { register } = useAuth();
  const { navigate } = useRouter();
  const toast = useToast();
  const [form, setForm] = useState({ role: 'volunteer', name: '', email: '', city: CITIES[0], password: '', confirm: '' });
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (form.name.trim().length < 3) err.name = 'Въведете поне 3 символа.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Въведете валиден имейл.';
    if (form.password.length < 6) err.password = 'Паролата трябва да е поне 6 символа.';
    if (form.confirm !== form.password) err.confirm = 'Паролите не съвпадат.';
    setErrors(err);
    if (Object.keys(err).length) return;

    const res = register({ role: form.role, name: form.name.trim(), email: form.email.trim(), city: form.city, password: form.password });
    if (!res.ok) return setErrors({ email: res.error });
    toast('Добре дошли във Volunteer!');
    navigate(homeFor(form.role));
  };

  return (
    <div className="container page auth">
      <aside className="auth__promo">
        <Icon name="users" size={32} />
        <h2>Присъединете се към общността.</h2>
        <p>Регистрацията е безплатна. Доброволците кандидатстват за кампании, а организациите публикуват свои.</p>
      </aside>

      <div className="auth__form">
        <h1>Регистрация</h1>
        <form onSubmit={submit} className="form-grid" noValidate>
          <fieldset className="roleswitch">
            <legend className="field__label">Как ще използвате платформата?</legend>
            <div className="roleswitch__grid">
              {types.map((t) => (
                <label key={t.id} className={'roleswitch__opt' + (form.role === t.id ? ' is-active' : '')}>
                  <input type="radio" name="role" value={t.id} checked={form.role === t.id} onChange={set('role')} className="sr-only" />
                  <Icon name={t.icon} size={22} />
                  <strong>{t.title}</strong>
                  <span>{t.text}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field
            label={form.role === 'organization' ? 'Име на организацията' : 'Име и фамилия'}
            autoComplete="name"
            value={form.name}
            onChange={set('name')}
            error={errors.name}
          />
          <Field label="Имейл" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} />
          <Field as="select" label="Град" value={form.city} onChange={set('city')}>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </Field>
          <div className="form-grid form-grid--2">
            <Field label="Парола" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} error={errors.password} hint="Поне 6 символа" />
            <Field label="Повторете паролата" type="password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} />
          </div>
          <Button type="submit" size="lg" full>Създай профил</Button>
        </form>
        <p className="auth__switch">Вече имате профил? <Link to="/login">Влезте</Link></p>
      </div>
    </div>
  );
}
