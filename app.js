const STORAGE_KEY = 'taskflow_tasks_v1';
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let currentFilter = 'All';
const taskList = document.getElementById('taskList');
const empty = document.getElementById('empty');

function saveTasks(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function updateStats(){
  document.getElementById('total').textContent = tasks.length;
  document.getElementById('pending').textContent = tasks.filter(t=>t.status==='Pending').length;
  document.getElementById('progress').textContent = tasks.filter(t=>t.status==='In Progress').length;
  document.getElementById('completed').textContent = tasks.filter(t=>t.status==='Completed').length;
}
function renderTasks(){
  const searchTerm = document.getElementById('search').value.toLowerCase();
  const visible = tasks.filter(t=>(currentFilter==='All'||t.status===currentFilter)&&t.title.toLowerCase().includes(searchTerm));
  taskList.innerHTML='';
  empty.classList.toggle('hidden', visible.length>0);
  if(tasks.length && visible.length===0) empty.textContent='No matching tasks found.';
  else empty.textContent='No tasks yet. Add your first task above.';
  visible.forEach(task=>{
    const row=document.createElement('div'); row.className='task';
    const name=document.createElement('span'); name.className='task-name'; name.textContent=task.title;
    const priority=document.createElement('span'); priority.className='pill '+task.priority.toLowerCase(); priority.textContent=task.priority+' priority';
    const status=document.createElement('select'); ['Pending','In Progress','Completed'].forEach(s=>{const o=document.createElement('option');o.value=s;o.textContent=s;o.selected=task.status===s;status.appendChild(o)});
    status.addEventListener('change',()=>{task.status=status.value;saveTasks();renderTasks()});
    const del=document.createElement('button');del.className='delete';del.textContent='Delete';del.addEventListener('click',()=>{tasks=tasks.filter(t=>t.id!==task.id);saveTasks();renderTasks()});
    row.append(name,priority,status,del);taskList.appendChild(row);
  });
  updateStats();
}
document.getElementById('taskForm').addEventListener('submit',e=>{
  e.preventDefault();const title=document.getElementById('taskTitle').value.trim();if(!title)return;
  tasks.unshift({id:Date.now(),title,priority:document.getElementById('priority').value,status:'Pending'});
  saveTasks();e.target.reset();renderTasks();
});
document.getElementById('search').addEventListener('input',renderTasks);
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  currentFilter=button.dataset.filter;document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');renderTasks();
}));
renderTasks();
