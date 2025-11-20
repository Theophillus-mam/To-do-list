
var activitylist = [];

function display() {
    const Activity = document.getElementById('act').value.trim();
    const Importance = document.getElementById('priority').value;

    if (!Activity) {
        alert("Insert activity type");
        return;
    }

    const listItem = document.createElement("li");
    listItem.innerHTML = `${Activity}: (${Importance}) 
        <button class="btn" onclick="update(this)">Update</button>
        <span class="closebtn" onclick="this.parentElement.remove();">&times;</span>`;

    listItem.style.backgroundColor = Importance === "High" ? "red" :
                                     Importance === "Mid" ? "orange" : "green";

    document.getElementById("myList").appendChild(listItem);

    activitylist.push({ Activity, Importance });
    localStorage.setItem("activitylist", JSON.stringify(activitylist));

    listItem.addEventListener('click', function (ev) {
        if (ev.target.tagName === 'LI') {
            ev.target.classList.toggle('checked');
        }
    });

    document.getElementById('act').value = '';
    document.getElementById('search').addEventListener('input', function () {
    const query = this.value.toLowerCase();
    const listItems = document.querySelectorAll('#myList li');

    listItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
    });
});
}


