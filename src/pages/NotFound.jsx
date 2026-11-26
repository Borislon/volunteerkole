import EmptyState from '../components/EmptyState.jsx';
import Button from '../components/Button.jsx';

export default function NotFound() {
  return (
    <div className="container page">
      <EmptyState
        icon="search"
        title="Страницата не е намерена"
        text="Адресът може да е грешен или страницата да е преместена."
        action={<Button to="/">Към началната страница</Button>}
      />
    </div>
  );
}
