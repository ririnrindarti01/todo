let currentUser ='';
let checklists  = {};
let currentChecklist ='';

function showPage(id) {
    document.querySelectorAll('#app > div').forEach(d =>d.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

function login() {
    const user = document.getElementById('loginUsername').value ;
    if (user) {
        currentUser = user;
        if (!checklists[user])
            checklists[user] = {};
        showDashboard();
    }
}
function register() {
    const user = 
    document.getElementById('registerUsername').value;
    if (user) {
        currentUser = user;
        checklists[user] = {};
        showDashboard();
    }
}
function showDashboard() {
    showPage('dashboardPage');
    renderChecklists();
}
function addChecklist() {
    const name = document.getElementById('newChecklist').value;
    if (name) {
        checklists[currentUser] [name] = [];
        document.getElementById('newChecklist').value = '';
        renderChecklists();
    }
}
function renderChecklists() {
    const container = document.getElementById('checklistContainer')
    container.innerHTML = '';
    const userChecklists  =  checklists[currentUser];
    for (let title in userChecklists) {
        const div = document.createElement('div');
        div.className =  'card';
        div.innerHTML =  <><h3>${title}</h3><button class='btn' onclick="openChecklist('${title}')"> Hapus</button></>;
        container.appendChild(div);
    }
}
function deleteChecklist(title) {
    delete  checklists[currentUser]  [title];
    renderChecklists();
}
function opennChecklist(title)  {
    currentChecklist  =  title;
    document.getElementById('checklistTitle').innerText = title;
    showPage('detailPage')
    renderItems();
}
function addItem() {
    const item = document.getElementById(newItem).value;
    if (item) {
        checklists[currentUser] [currentChecklist].push({text:item,done: false});
        document.getElementById('newItem').value = '';
        renderItems();
    }
}
function toggleItem(index) {
    const item = checklist[currentUser]
    [currentChecklist] [index];
    item.done = !item.done;
    renderItems();
}
function renderItems() {
    const ul = document.getElementById('itemList');
    ul.innerHTML = '';
    const items = checklists[currentUser][currentChecklist];
    items.forEach((item,index)=> {
        const li = document.createElement('li');
        li.innerHTML = ${item.text} <button onclick="toggleItem(${index})">V</button>;
       <button class="btn delete" onclick="deleteItem(${index})">x </button>;
       ul.appendChild(li);
    });
}
