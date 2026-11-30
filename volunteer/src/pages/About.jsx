import Icon from '../components/Icon.jsx';
import Card from '../components/Card.jsx';
import Button from '../components/Button.jsx';

const roles = [
  {
    icon: 'eye',
    name: 'Гост',
    text: 'Посетител без профил.',
    items: ['Разглежда публичните кампании', 'Търси и филтрира по град и категория', 'Може да се регистрира'],
  },
  {
    icon: 'heart',
    name: 'Доброволец',
    text: 'Човек, който иска да помага.',
    items: ['Кандидатства за кампании', 'Следи статуса на кандидатурите си', 'Събира часове и значки', 'Управлява профила си'],
  },
  {
    icon: 'building',
    name: 'Организация',
    text: 'НПО, училище или инициатива.',
    items: ['Публикува кампании', 'Одобрява или отказва кандидатури', 'Приключва кампании и отчита часове', 'Вижда статистика за дейността си'],
  },
  {
    icon: 'shield',
    name: 'Администратор',
    text: 'Отговаря за платформата.',
    items: ['Управлява потребители и роли', 'Одобрява нови кампании', 'Скрива или изтрива неподходящо съдържание', 'Следи общата статистика'],
  },
];

export default function About() {
  return (
    <div className="container page">
      <div className="about__intro">
        <h1>Доброволчеството започва с намирането на правилната кауза.</h1>
        <p>
          Много хора искат да помагат, но не знаят откъде да започнат. Много организации търсят помощ, но трудно
          стигат до хората. Volunteer решава и двата проблема: на едно място има ясен списък с кампании, прозрачно
          кандидатстване и отчитане на отработените часове.
        </p>
      </div>

      <section className="about__roles">
        <h2>Кой какво може да прави</h2>
        <div className="grid-4">
          {roles.map((r) => (
            <Card key={r.name} className="role">
              <span className="role__icon"><Icon name={r.icon} size={24} /></span>
              <h3>{r.name}</h3>
              <p className="role__text">{r.text}</p>
              <ul className="checklist checklist--sm">
                {r.items.map((i) => (
                  <li key={i}><Icon name="check" size={16} />{i}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section className="about__cta">
        <h2>Готови ли сте да започнете?</h2>
        <div className="about__cta-btns">
          <Button to="/register" size="lg">Създай профил</Button>
          <Button to="/campaigns" size="lg" variant="secondary">Разгледай кампаниите</Button>
        </div>
      </section>
    </div>
  );
}
