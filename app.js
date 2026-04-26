const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

let todos = [];

// Home Page
app.get('/', (req, res) => {
    let list = todos.map((t, i) => `
        <li class="task">
            <span class="${t.done ? 'done' : ''}">
                ${t.task}
            </span>

            <div class="actions">
                <a href="/toggle/${i}">
                    <button class="complete">✔</button>
                </a>

                <a href="/delete/${i}">
                    <button class="delete">✖</button>
                </a>
            </div>
        </li>
    `).join("");

    res.send(`
    <html>
    <head>
        <title>To-Do App</title>
        <style>
            * {
                box-sizing: border-box;
                font-family: 'Segoe UI', sans-serif;
            }

            body {
                margin: 0;
                height: 100vh;
                background: linear-gradient(135deg, #667eea, #764ba2);
                display: flex;
                justify-content: center;
                align-items: center;
            }

            .app {
                background: white;
                width: 400px;
                padding: 25px;
                border-radius: 12px;
                box-shadow: 0 15px 40px rgba(0,0,0,0.2);
                text-align: center;
            }

            h1 {
                margin-bottom: 20px;
                color: #333;
            }

            form {
                display: flex;
                gap: 10px;
            }

            input {
                flex: 1;
                padding: 10px;
                border-radius: 6px;
                border: 1px solid #ccc;
                outline: none;
            }

            input:focus {
                border-color: #667eea;
            }

            .add-btn {
                background: #667eea;
                color: white;
                border: none;
                padding: 10px 15px;
                border-radius: 6px;
                cursor: pointer;
                transition: 0.3s;
            }

            .add-btn:hover {
                background: #5a67d8;
            }

            ul {
                list-style: none;
                padding: 0;
                margin-top: 20px;
            }

            .task {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: #f7f7f7;
                padding: 12px;
                border-radius: 8px;
                margin-bottom: 10px;
                transition: 0.2s;
            }

            .task:hover {
                transform: scale(1.02);
                background: #eef1ff;
            }

            .done {
                text-decoration: line-through;
                color: #888;
            }

            .actions button {
                border: none;
                padding: 6px 10px;
                margin-left: 5px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 14px;
            }

            .complete {
                background: #38a169;
                color: white;
            }

            .delete {
                background: #e53e3e;
                color: white;
            }

            .complete:hover {
                background: #2f855a;
            }

            .delete:hover {
                background: #c53030;
            }
        </style>
    </head>

    <body>
        <div class="app">
            <h1>📝 To-Do App</h1>

            <form method="POST" action="/add">
                <input type="text" name="task" placeholder="Add a new task..." required>
                <button class="add-btn">Add</button>
            </form>

            <ul>${list}</ul>
        </div>
    </body>
    </html>
    `);
});

// Add task
app.post('/add', (req, res) => {
    todos.push({ task: req.body.task, done: false });
    res.redirect('/');
});

// Toggle complete
app.get('/toggle/:id', (req, res) => {
    const id = req.params.id;
    todos[id].done = !todos[id].done;
    res.redirect('/');
});

// Delete task
app.get('/delete/:id', (req, res) => {
    const id = req.params.id;
    todos.splice(id, 1);
    res.redirect('/');
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
