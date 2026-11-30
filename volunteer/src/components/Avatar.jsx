import { initials } from '../utils/format.js';
import './Avatar.css';

const tones = ['#0e6b5c', '#12263a', '#a86a06', '#2b6cb0', '#7a4b94', '#b4533c'];

export default function Avatar({ name = '', size = 40 }) {
  const hash = [...name].reduce((s, ch) => s + ch.charCodeAt(0), 0);
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, fontSize: size * 0.38, background: tones[hash % tones.length] }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}
