import { useState } from 'react';
import Card from '../../components/Card.jsx';
import Field from '../../components/Field.jsx';
import Button from '../../components/Button.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import { useRouter } from '../../router.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { CATEGORIES, CITIES } from '../../data/constants.js';
import { todayISO } from '../../utils/format.js';

export default function CampaignForm() {
  const { user } = useAuth();
  const { addCampaign } = useData();
  const { navigate } = useRouter();
  const toast = useToast();

  const [form, setForm] = useState({
    title: '',
    category: CATEGORIES[0].id,
    city: user.city || CITIES[0],
    date: '',
    hours: 3,
    spots: 20,
    description: '',
    tasks: '',
  });
  const [errors, setErrors] = useState({});
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (form.title.trim().length < 5) err.title = 'Заглавието трябва да е поне 5 символа.';
    if (!form.date) err.date = 'Изберете дата.';
    else if (form.date < todayISO()) err.date = 'Датата не може да е в миналото.';
    if (Number(form.hours) < 1 || Number(form.hours) > 24) err.hours = 'Между 1 и 24 часа.';
    if (Number(form.spots) < 1) err.spots = 'Поне 1 място.';
    if (form.description.trim().length < 30) err.description = 'Опишете кампанията с поне 30 символа.';
    setErrors(err);
    if (Object.keys(err).length) return;

    const tasks = form.tasks.split('\n').map((t) => t.trim()).filter(Boolean);
    addCampaign({
      orgId: user.id,
      title: form.title.trim(),
      category: form.category,
      city: form.city,
      date: form.date,
      hours: Number(form.hours),
      spots: Number(form.spots),
      description: form.description.trim(),
      tasks: tasks.length ? tasks : ['Помощ на място'],
    });
    toast('Кампанията е изпратена за одобрение');
    navigate('/organization/campaigns');
  };

  return (
    <>
      <PageHeader title="Нова кампания" subtitle="След публикуване администратор я преглежда и я прави видима за доброволците." />
      <Card>
        <form onSubmit={submit} className="form-grid" noValidate>
          <Field label="Заглавие" value={form.title} onChange={set('title')} error={errors.title} placeholder="Напр. Почистване на речния бряг" />
          <div className="form-grid form-grid--2">
            <Field as="select" label="Категория" value={form.category} onChange={set('category')}>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </Field>
            <Field as="select" label="Град" value={form.city} onChange={set('city')}>
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Field>
          </div>
          <div className="form-grid form-grid--2">
            <Field label="Дата" type="date" min={todayISO()} value={form.date} onChange={set('date')} error={errors.date} />
            <Field label="Продължителност (часове)" type="number" min="1" max="24" value={form.hours} onChange={set('hours')} error={errors.hours} />
          </div>
          <Field label="Брой места" type="number" min="1" value={form.spots} onChange={set('spots')} error={errors.spots} />
          <Field as="textarea" label="Описание" value={form.description} onChange={set('description')} error={errors.description} />
          <Field as="textarea" label="Какво ще правят доброволците" hint="По една задача на ред." value={form.tasks} onChange={set('tasks')} />
          <div className="form-actions">
            <Button type="submit" icon="check">Изпрати за одобрение</Button>
            <Button to="/organization/campaigns" variant="ghost">Отказ</Button>
          </div>
        </form>
      </Card>
    </>
  );
}
