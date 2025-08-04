 import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
  import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

  const firebaseConfig = {
    apiKey: "AIzaSyALqJB8cR0wSe2aunRyp7h5diVsx_cmCsY",
    authDomain: "todo-app-84404.firebaseapp.com",
    projectId: "todo-app-84404",
    storageBucket: "todo-app-84404.appspot.com",
    messagingSenderId: "199369041841",
    appId: "1:199369041841:web:90e64b5f37d2d678cdff90",
    measurementId: "G-SPPH2PZYF9"
  };
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);
  const todosRef = ref(db, "todos");

  // Add Todo
  window.addTodo = function () {
    const input = document.getElementById("todo-input");
    const value = input.value.trim();
    if (value !== "") {
      push(todosRef, {
        task: value
      });
      input.value = "";
    }
  };

  // Show Todos
  const todoList = document.getElementById("todo-list");
  onValue(todosRef, (snapshot) => {
    todoList.innerHTML = "";
    snapshot.forEach(child => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${child.val().task}</span>
        <button onclick="deleteTodo('${child.key}')">Delete</button>
      `;
      todoList.appendChild(li);
    });
  });

  // Delete Todo
  window.deleteTodo = function (key) {
    const todoRef = ref(db, "todos/" + key);
    remove(todoRef);
  };