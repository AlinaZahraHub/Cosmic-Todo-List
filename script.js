let tasks = JSON.parse(localStorage.getItem('cosmicTasks')) || [];
const MAX_TASKS = 20;

function renderTasks() {
    const list = document.getElementById('taskList');
    const counter = document.getElementById('counter');
    list.innerHTML = '';
    
    tasks.forEach((task, tIdx) => {
        let card = document.createElement('div');
        card.className = `task-card ${task.done ? 'done' : ''}`;
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <strong>${task.name}</strong>
                <button onclick="deleteTask(${tIdx})" style="width:30px; height:30px; font-size:14px; background:rgba(255,0,0,0.2); border:none; color:white; cursor:pointer;">✕</button>
            </div>
            <div id="reqs-${tIdx}"></div>
            <div id="input-area-${tIdx}">
                ${task.isAdding ? `<input type="text" class="req-input-box" id="req-in-${tIdx}" placeholder="Req likhein..." onkeypress="handleKey(event, ${tIdx})">` : ''}
            </div>
            <button class="add-req-btn" id="btn-${tIdx}" onclick="showReqInput(${tIdx})" style="${task.isAdding ? 'display:none' : ''}">+ Requirement</button>
        `;
        list.appendChild(card);
        
        const reqContainer = document.getElementById(`reqs-${tIdx}`);
        task.reqs.forEach((r, rIdx) => {
            reqContainer.innerHTML += `<div class="req-item">
                <input type="checkbox" ${r.done ? 'checked' : ''} onchange="toggleReq(${tIdx}, ${rIdx})"> ${r.text}
            </div>`;
        });
    });
    counter.innerText = `${tasks.length} / ${MAX_TASKS} Tasks`;
}

function showReqInput(tIdx) {
    tasks[tIdx].isAdding = true; // State change ki
    saveAndRender();
}

function handleKey(e, tIdx) {
    if (e.key === 'Enter') {
        const val = document.getElementById(`req-in-${tIdx}`).value;
        if (val) {
            tasks[tIdx].reqs.push({ text: val, done: false });
            tasks[tIdx].isAdding = false; // Input band kar diya
            saveAndRender();
        }
    }
}

function addTask() {
    const input = document.getElementById('taskInput');
    if (input.value.trim() !== "" && tasks.length < MAX_TASKS) {
        tasks.push({ name: input.value, done: false, reqs: [], isAdding: false });
        saveAndRender();
        input.value = '';
    }
}

function toggleReq(tIdx, rIdx) {
    tasks[tIdx].reqs[rIdx].done = !tasks[tIdx].reqs[rIdx].done;
    tasks[tIdx].done = tasks[tIdx].reqs.length > 0 && tasks[tIdx].reqs.every(r => r.done);
    saveAndRender();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveAndRender();
}

function saveAndRender() {
    localStorage.setItem('cosmicTasks', JSON.stringify(tasks));
    renderTasks();
}

renderTasks();