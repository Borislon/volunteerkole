import { useState } from 'react';
import Card from '../../components/Card.jsx';
import Badge from '../../components/Badge.jsx';
import Button from '../../components/Button.jsx';
import Avatar from '../../components/Avatar.jsx';
import Icon from '../../components/Icon.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import { useData } from '../../context/DataContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { ROLES } from '../../data/constants.js';
import { formatDate } from '../../utils/format.js';

export default function AdminUsers() {
  const { user: me } = useAuth();
  const { data, updateUser } = useData();
  const toast = useToast();
  const [text, setText] = useState('');
  const [role, setRole] = useState('all');

  const t = text.trim().toLowerCase();
  const users = data.users.filter(
    (u) => (role === 'all' || u.role === role) && (!t || (u.name + ' ' + u.email).toLowerCase().includes(t)),
  );

  const changeRole = (u, newRole) => {
    updateUser(u.id, { role: newRole });
    toast(`Ролята на ${u.name} е променена`);
  };

  const toggleBlock = (u) => {
    updateUser(u.id, { blocked: !u.blocked });
    toast(u.blocked ? 'Профилът е отблокиран' : 'Профилът е блокиран');
  };

  return (
    <>
      <PageHeader title="Потребители" subtitle="Управлявайте роли и достъп до платформата." />

      <div className="filters filters--users">
        <div className="filters__search">
          <Icon name="search" size={18} />
          <input className="input" type="search" placeholder="Търсене по име или имейл" aria-label="Търсене" value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <select className="input" aria-label="Роля" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="all">Всички роли</option>
          {Object.entries(ROLES).map(([id, r]) => (
            <option key={id} value={id}>{r.label}</option>
          ))}
        </select>
      </div>

      <Card padded={false}>
        {users.length === 0 ? (
          <EmptyState icon="users" title="Няма намерени потребители" text="Променете търсенето или избраната роля." />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Потребител</th><th>Роля</th><th>Град</th><th>Регистриран</th><th>Статус</th><th /></tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const self = u.id === me.id;
                  return (
                    <tr key={u.id}>
                      <td>
                        <div className="row-user">
                          <Avatar name={u.name} size={38} />
                          <div>
                            <p className="row-user__name">{u.name}</p>
                            <p className="row-user__sub">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <select className="input input--sm" aria-label={`Роля на ${u.name}`} value={u.role} disabled={self} onChange={(e) => changeRole(u, e.target.value)}>
                          {Object.entries(ROLES).map(([id, r]) => (
                            <option key={id} value={id}>{r.label}</option>
                          ))}
                        </select>
                      </td>
                      <td>{u.city}</td>
                      <td>{formatDate(u.createdAt, true)}</td>
                      <td>{u.blocked ? <Badge tone="red">Блокиран</Badge> : <Badge tone="green">Активен</Badge>}</td>
                      <td>
                        <div className="cell-actions">
                          {!self && (
                            <Button size="sm" variant={u.blocked ? 'secondary' : 'danger'} icon={u.blocked ? 'refresh' : 'ban'} onClick={() => toggleBlock(u)}>
                              {u.blocked ? 'Отблокирай' : 'Блокирай'}
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
