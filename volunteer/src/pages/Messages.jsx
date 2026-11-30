import { Fragment, useEffect, useRef, useState } from 'react';
import Avatar from '../components/Avatar.jsx';
import Icon from '../components/Icon.jsx';
import Button from '../components/Button.jsx';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { Link, useRouter } from '../router.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { conversationsFor, findCampaign, findUser, isPinned, isReadBy, threadMessages } from '../data/selectors.js';
import { formatClock, formatDayLabel, formatWhen } from '../utils/format.js';
import './Messages.css';

const QUICK_QUESTIONS = ['Какво трябва да нося?', 'Има ли още свободни места?', 'Подходящо ли е за начинаещи?'];

const convLink = (campaignId, volunteerId) => `/messages?campaign=${campaignId}&volunteer=${volunteerId}`;

/** Отметки за състоянието на изпратено съобщение: една – изпратено, две – прочетено. */
function Ticks({ read, showLabel = false }) {
  const label = read ? 'Прочетено' : 'Изпратено';
  return (
    <span className={'ticks' + (read ? ' is-read' : '')} title={label}>
      <Icon name={read ? 'checks' : 'check'} size={14} />
      {showLabel ? <span className="ticks__label">{label}</span> : <span className="sr-only">{label}</span>}
    </span>
  );
}

function IconButton({ icon, label, onClick, pressed, danger = false }) {
  return (
    <button
      type="button"
      className={'iconbtn' + (danger ? ' iconbtn--danger' : '') + (pressed ? ' is-on' : '')}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      onClick={onClick}
    >
      <Icon name={icon} size={18} />
    </button>
  );
}

/** Закачане и изтриване на разговор – общо за списъка и за заглавието на разговора. */
function useChatActions() {
  const { user } = useAuth();
  const { data, togglePin, deleteConversation } = useData();
  const toast = useToast();
  const { navigate, query } = useRouter();

  const pin = (campaign, volunteerId) => {
    const wasPinned = isPinned(data, campaign.id, volunteerId, user.id);
    togglePin(campaign.id, volunteerId, user.id);
    toast(wasPinned ? 'Разговорът е откачен' : 'Разговорът е закачен');
  };

  const remove = (campaign, volunteerId, name) => {
    const ok = window.confirm(
      `Да изтрием ли разговора с ${name}? Ще се изтрие само при вас, а другата страна ще запази своя екземпляр.`,
    );
    if (!ok) return;
    deleteConversation(campaign.id, volunteerId, user.id);
    toast('Разговорът е изтрит');
    if (query.get('campaign') === campaign.id) navigate('/messages');
  };

  return { pin, remove };
}

function ConversationList({ items, active, user, actions }) {
  const { data } = useData();
  const isVol = user.role === 'volunteer';

  return (
    <ul>
      {items.map((c) => {
        const other = findUser(data, isVol ? c.campaign.orgId : c.volunteerId);
        const isActive = active && active.campaign.id === c.campaign.id && active.volunteerId === c.volunteerId;
        return (
          <li key={c.key} className="convwrap">
            <Link
              to={convLink(c.campaign.id, c.volunteerId)}
              className={'conv' + (isActive ? ' is-active' : '') + (c.unread > 0 ? ' is-unread' : '')}
              aria-current={isActive ? 'true' : undefined}
            >
              <Avatar name={other?.name || '?'} size={44} />
              <div className="conv__body">
                <div className="conv__top">
                  <strong>{other?.name}</strong>
                  <span className="conv__time">
                    {c.pinned && <Icon name="pushpin" size={13} className="conv__pin" aria-label="Закачен" role="img" />}
                    {c.last && <time dateTime={c.last.createdAt}>{formatWhen(c.last.createdAt)}</time>}
                  </span>
                </div>
                <p className="conv__camp">{c.campaign.title}</p>
                <p className="conv__last">
                  {c.last && c.last.from === user.id && (
                    <>
                      Вие: <Ticks read={isReadBy(data, c.campaign.id, c.volunteerId, other?.id, c.last.createdAt)} />{' '}
                    </>
                  )}
                  {c.last ? c.last.text : 'Нов разговор'}
                </p>
              </div>
              {c.unread > 0 && (
                <span className="conv__badge" aria-label={`${c.unread} непрочетени`}>
                  {c.unread}
                </span>
              )}
            </Link>
            {c.last && (
              <div className="conv__actions">
                <IconButton
                  icon="pushpin"
                  label={c.pinned ? 'Откачи разговора' : 'Закачи разговора'}
                  pressed={c.pinned}
                  onClick={() => actions.pin(c.campaign, c.volunteerId)}
                />
                <IconButton
                  icon="trash"
                  danger
                  label="Изтрий разговора"
                  onClick={() => actions.remove(c.campaign, c.volunteerId, other?.name)}
                />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function Thread({ campaign, volunteerId }) {
  const { user } = useAuth();
  const { data, sendMessage, markRead } = useData();
  const isVol = user.role === 'volunteer';
  const other = findUser(data, isVol ? campaign.orgId : volunteerId);
  const msgs = threadMessages(data, campaign.id, volunteerId, user.id);
  const actions = useChatActions();
  const pinned = isPinned(data, campaign.id, volunteerId, user.id);
  const lastAt = msgs.length ? msgs[msgs.length - 1].createdAt : '';
  const [text, setText] = useState('');
  const listRef = useRef(null);
  const inputRef = useRef(null);

  // Полето расте с текста до около пет реда.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight + 2, 120) + 'px';
  }, [text]);

  // Отварянето на разговора (и всяко ново съобщение, докато е отворен) го маркира като прочетен.
  useEffect(() => {
    if (lastAt) markRead(campaign.id, volunteerId, user.id, lastAt);
  }, [campaign.id, volunteerId, user.id, lastAt, markRead]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs.length]);

  const send = () => {
    const t = text.trim();
    if (!t) return;
    sendMessage(campaign.id, volunteerId, user.id, t);
    setText('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const otherId = isVol ? campaign.orgId : volunteerId;
  const lastMineId = [...msgs].reverse().find((m) => m.from === user.id)?.id;
  let prevDay = '';

  return (
    <div className="thread">
      <header className="thread__head">
        <Link to="/messages" className="thread__back" aria-label="Към всички разговори">
          <Icon name="arrowLeft" size={20} />
        </Link>
        <Avatar name={other?.name || '?'} size={42} />
        <div className="thread__who">
          <strong>{other?.name}</strong>
          <Link to={`/campaigns/${campaign.id}`}>{campaign.title}</Link>
        </div>
        {msgs.length > 0 && (
          <div className="thread__actions">
            <IconButton
              icon="pushpin"
              label={pinned ? 'Откачи разговора' : 'Закачи разговора'}
              pressed={pinned}
              onClick={() => actions.pin(campaign, volunteerId)}
            />
            <IconButton icon="trash" danger label="Изтрий разговора" onClick={() => actions.remove(campaign, volunteerId, other?.name)} />
          </div>
        )}
      </header>

      <div className="thread__msgs" ref={listRef} role="log" aria-live="polite" aria-label="Съобщения">
        {msgs.length === 0 && (
          <div className="thread__empty">
            <p>
              {isVol
                ? `Напишете първото съобщение до ${other?.name}. Питайте за всичко, което искате да знаете преди кампанията.`
                : 'Все още няма съобщения в този разговор.'}
            </p>
            {isVol && (
              <div className="quick">
                {QUICK_QUESTIONS.map((q) => (
                  <button key={q} type="button" className="chip" onClick={() => setText(q)}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {msgs.map((m) => {
          const day = new Date(m.createdAt).toDateString();
          const newDay = day !== prevDay;
          prevDay = day;
          const mine = m.from === user.id;
          return (
            <Fragment key={m.id}>
              {newDay && (
                <p className="thread__day">
                  <span>{formatDayLabel(m.createdAt)}</span>
                </p>
              )}
              <div className={'bubble' + (mine ? ' bubble--mine' : '')}>
                <p>{m.text}</p>
                <div className="bubble__meta">
                  <time dateTime={m.createdAt}>{formatClock(m.createdAt)}</time>
                  {mine && (
                    <Ticks
                      read={isReadBy(data, campaign.id, volunteerId, otherId, m.createdAt)}
                      showLabel={m.id === lastMineId}
                    />
                  )}
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>

      <div className="composer">
        <textarea
          className="input composer__input"
          ref={inputRef}
          rows={1}
          maxLength={1000}
          placeholder="Напишете съобщение"
          aria-label="Съобщение"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <Button icon="send" onClick={send} disabled={!text.trim()}>
          Изпрати
        </Button>
      </div>
    </div>
  );
}

export default function Messages() {
  const { user } = useAuth();
  const { data } = useData();
  const { query } = useRouter();
  const isVol = user.role === 'volunteer';

  const actions = useChatActions();
  const convs = conversationsFor(data, user);
  const campaign = query.get('campaign') ? findCampaign(data, query.get('campaign')) : null;
  const volunteerId = isVol ? user.id : query.get('volunteer');
  const volunteer = volunteerId ? findUser(data, volunteerId) : null;

  const exists = campaign && convs.some((c) => c.campaign.id === campaign.id && c.volunteerId === volunteerId);
  const reachable = campaign && (isVol ? campaign.status === 'active' || campaign.status === 'completed' || exists : campaign.orgId === user.id);
  const valid = Boolean(campaign && reachable && volunteer?.role === 'volunteer');
  const active = valid ? { campaign, volunteerId } : null;

  // Нов разговор, в който още няма съобщения, се показва най-отгоре в списъка.
  const items = active && !exists ? [{ key: 'draft', campaign, volunteerId, last: null, unread: 0 }, ...convs] : convs;

  return (
    <>
      <PageHeader
        title="Съобщения"
        subtitle={
          isVol
            ? 'Разговаряйте директно с организаторите на кампаниите.'
            : 'Отговаряйте на въпросите на доброволците за вашите кампании.'
        }
      />

      <div className={'chat' + (active ? ' chat--thread' : '')}>
        <aside className="chat__list" aria-label="Разговори">
          {items.length > 0 ? (
            <ConversationList items={items} active={active} user={user} actions={actions} />
          ) : (
            <EmptyState
              icon="chat"
              title="Още нямате разговори"
              text={
                isVol
                  ? 'Отворете кампания и натиснете „Пиши на организацията“, за да зададете въпрос.'
                  : 'Когато доброволец ви пише от страницата на кампания, разговорът ще се появи тук.'
              }
              action={isVol ? <Button to="/campaigns">Към кампаниите</Button> : null}
            />
          )}
        </aside>

        <section className="chat__pane" aria-label="Разговор">
          {active ? (
            <Thread key={`${active.campaign.id}|${active.volunteerId}`} campaign={active.campaign} volunteerId={active.volunteerId} />
          ) : (
            <div className="chat__idle">
              <span className="chat__idle-icon">
                <Icon name="chat" size={26} />
              </span>
              <h3>Изберете разговор</h3>
              <p>Всяка кампания има отделен разговор, за да не се губи нищо.</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
