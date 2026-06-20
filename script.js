
const STORAGE_KEYS={
TASKS:"mlg_tasks",
EVENTS:"mlg_events",
REFLECTIONS:"mlg_reflections",
MEMORIES:"mlg_memories"
};

const get=key=>JSON.parse(localStorage.getItem(key)||"[]");
const set=(key,val)=>localStorage.setItem(key,JSON.stringify(val));
const uid=()=>Date.now()+Math.random();

function initTasks(){
const form=document.getElementById("taskForm");
const board=document.getElementById("taskBoard");
if(!form||!board)return;

render();

form.addEventListener("submit",e=>{
e.preventDefault();
const t=document.getElementById("taskTitle").value;
const data=get(STORAGE_KEYS.TASKS);
data.push({id:uid(),title:t,done:false});
set(STORAGE_KEYS.TASKS,data);
form.reset();
render();
});

function render(){
board.innerHTML="";
get(STORAGE_KEYS.TASKS).forEach(task=>{
const d=document.createElement("div");
d.className="paper";
d.innerHTML=`
<h3>${task.title}</h3>
<button onclick="toggleTask('${task.id}')">Done</button>
`;
board.appendChild(d);
});
}
}

window.toggleTask=(id)=>{
let t=get(STORAGE_KEYS.TASKS);
t=t.map(x=>x.id==id?{...x,done:!x.done}:x);
set(STORAGE_KEYS.TASKS,t);
location.reload();
};

document.addEventListener("DOMContentLoaded",()=>{
initTasks();
});
