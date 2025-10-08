const form = document.getElementById('loginForm');

const users = [
  { login: "user1", password: "12345", name: "Lilly" },
  { login: "user2", password: "54321", name: "Lune" },
  { login: "user3", password: "1122334455", name: "Kira" },
  { login: "user4", password: "5544332211", name: "Mielunne" },
  { login: "user5", password: "45454545", name: "Victoria" }
];

form.addEventListener('submit', e => {
  e.preventDefault();

  const { value: login } = document.getElementById('login');
  const { value: password } = document.getElementById('password');

  const user = users.find(u => u.login === login && u.password === password);

  if (user) {
    alert(`Hello, ${user.name}!`);
  } else {
    alert("Invalid login or password");
  }

  form.reset();

});




















