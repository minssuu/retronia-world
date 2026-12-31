// 방문자 이름. 이 브라우저에만 저장하고 어디로도 보내지 않는다.
// 글에 쓰는 자리는 이중노출과 같다.
//   {이름}가, {이름}는, {이름}를 : 받침 없는 조사로 적으면 '지민이가'처럼 저절로 맞춰진다
//   {이름}야                     : 부르는 말. 지민아 / 민지야
//   {이름만}                     : 조사 없이 이름 그대로
export const NAME_KEY = 'retronia-world:name';
export const SEEN_KEY = 'retronia-world:entered';
const FALLBACK = '루시드';

let memory = '';
export const cleanName = (v: unknown) =>
  String(v ?? '').normalize('NFC').replace(/[<>{}[\]\\/"`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 10).trim();
export function getName() {
  try { return cleanName(localStorage.getItem(NAME_KEY)) || memory; } catch { return memory; }
}
export function setName(v: string) {
  memory = cleanName(v);
  try { localStorage.setItem(NAME_KEY, memory); } catch {}
}
function hasFinal(name: string) {
  const c = name.charCodeAt(name.length - 1);
  if (c >= 0xac00 && c <= 0xd7a3) return (c - 0xac00) % 28 !== 0;
  return /[bcdfghjklmnpqrstvwxz]$/i.test(name);
}
export function personalize(text: string, name = getName()) {
  const n = name || FALLBACK;
  const f = hasFinal(n);
  return text
    .replace(/\{이름만\}/g, () => n)
    .replace(/\{이름\}야/g, () => n + (f ? '아' : '야'))
    .replace(/\{이름\}/g, () => n + (f ? '이' : ''));
}
// <Named text="..."> 로 넣은 글을 방문자 이름으로 바꾼다
export function applyName(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-named]').forEach((el) => { el.textContent = personalize(el.dataset.named!); });
}
