// Provided teaching aid: displays submitted values locally; no network requests.
const pairs = new URLSearchParams(window.location.search);
if (pairs.size) {
  const table = document.createElement('table');
  const caption = table.createCaption();
  caption.textContent = 'Submitted name/value pairs';
  const header = table.createTHead().insertRow();
  for (const title of ['Name', 'Value']) {
    const th = document.createElement('th');
    th.scope = 'col'; th.textContent = title; header.append(th);
  }
  const body = table.createTBody();
  for (const [name, value] of pairs) {
    const row = body.insertRow();
    row.insertCell().textContent = name;
    row.insertCell().textContent = value;
  }
  document.getElementById('result').replaceChildren(table);
}
