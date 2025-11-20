var tasks = []; 
var color = document.getElementById('level');
var Activity ;
var Importance = document.getElementById('priority').value;
 

function display(){
Activity = document.getElementById('act').value;
var Importance = document.getElementById('priority').value;

tasks.push({ Activity, Importance});
let listItem = document.createElement("li");
if(Importance == "High"){
   listItem.style.backgroundColor = "red"
}else if(Importance == "Mid"){
  listItem.style.backgroundColor = "orange";
}else{
    listItem.style.backgroundColor = "green";
}
localStorage.setItem("task", JSON.stringify(tasks))
let list = document.getElementById("myList");
tasks.forEach(item => {
  
  listItem.innerHTML = `${item.Activity}: (${item.Importance})`+ `<button id="btn" class="btn" onclick= "update()">update</button>`+ `<span class="closebtn" onclick="this.parentElement.style.display='none';">&times;</span>`;
  list.appendChild(listItem);
});

list.addEventListener('click', function(ev) {
  if (ev.target.tagName === 'LI') {
    ev.target.classList.toggle('checked');
  }
}, false);
if(!Activity){
    alert ("insert activity type")
    listItem.style.display = "none";
}
tasks = JSON.parse(localStorage.getItem("task")) || [];
document.getElementById('search').addEventListener('input', function () {
    const query = this.value.toLowerCase();
    const listItems = document.querySelectorAll('#myList li');

    listItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
    });
});

Activity = '';

}



