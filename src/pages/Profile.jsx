import { useState } from 'react';
import Card from '../components/Card.jsx';
import Field from '../components/Field.jsx';
import Button from '../components/Button.jsx';
import Badge from '../components/Badge.jsx';
import Avatar from '../components/Avatar.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { CITIES, ROLES } from '../data/constants.js';
import { formatDate } from '../utils/format.js';

export default function Profile() {
  const { user } = useAuth();
  const { updateUser } = useData();
  const toast = useToast();
  const [form, setForm] = useState({ name: user.name, city: user.city, bio: user.bio || '' });
  const [error, setError] = useState('');

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const isOrg = user.role === 'organization';

  const submit = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 3) return setError('Името трябва да е поне 3 символа.');
    setError('');
    updateUser(user.id, { name: form.name.trim(), city: form.city, bio: form.bio.trim() });
    toast('Профилът е запазен');
  };

  return (
    <>
      <PageHeader title="Профил" subtitle="Управлявайте информацията, която другите виждат за вас." />
      <div className="profile">
        <Card className="profile__side">
          <Avatar name={user.name} size={88} />
          <h3>{user.name}</h3>
          <Badge tone="navy">{ROLES[user.role].label}</Badge>
          <dl>
            <div><dt>Имейл</dt><dd>{user.email}</dd></div>
            <div><dt>Регистриран на</dt><dd>{formatDate(user.createdAt, true)}</dd></div>
          </dl>
        </Card>

        <Card title="Лични данни">
          <form onSubmit={submit} className="form-grid" noValidate>
            <Field label={isOrg ? 'Име на организацията' : 'Име и фамилия'} value={form.name} onChange={set('name')} error={error} />
            <Field as="select" label="Град" value={form.city} onChange={set('city')}>
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Field>
            <Field
              as="textarea"
              label={isOrg ? 'За организацията' : 'За мен'}
              hint="Показва се в профила ви и на страниците на кампаниите."
              value={form.bio}
              onChange={set('bio')}
              maxLength={400}
            />
            <div><Button type="submit" icon="check">Запази промените</Button></div>
          </form>
        </Card>
      </div>
    </>
  );
}
