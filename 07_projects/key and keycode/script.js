//generating div
const div = document.createElement("div");
document.body.append(div);
div.innerHTML = "Hello";

window.addEventListener("keydown", (e) => {
  div.innerHTML = `<table>
  <tr>
    <th>key</th>
    <th>keycode</th>
    <th>code</th>
  </tr>
  <tr>
    <td>${e.key}</td>
    <td>${e.keyCode}</td>
    <td>${e.code}</td>
  </tr>
</table>
  `;
});
