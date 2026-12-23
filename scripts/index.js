import { todayDate } from "./data/date.js";
import { listItem } from "./data/storage.js";

const date = document.querySelector(".header__date p");
date.textContent = todayDate();


const input = document.querySelector(".input");
const addButton = document.querySelector(".input-btn");
const ul = document.querySelector(".lists");
const listOrder = document.querySelector(".main__list-order");
const active = document.querySelector("#list__order__radio-2");
const done = document.querySelector("#list__order__radio-3");

addButton.addEventListener("click", (e)=>{
    const id = crypto.randomUUID();
    let inputValue = input.value.trim();
    input.value = "";
    if (!inputValue) {
        return;
    }
    listItem.savingData(id, inputValue, false);
    render();
})

render();

function addList(id, checkbox) {
    let html = `
        <li data-id="${id}">
            <div class="list__item">
                <label for="${id}" class="list__item__check">
                    <svg viewBox="0 0 24 24" fill="none">
                        <path d="M7 12.5l3.2 3.2L17.8 8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
                    </svg>
                </label>
                <input type="checkbox" id="${id}" name="check" ${(!checkbox) ? "" : "checked"} class="list__item__checkbox">
                <span></span>
            </div>
            <div class="list__delete">
                <button>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </li>
    `
    return html;
}


function filterDoneList(items) {
    let doneItem = items.filter((element) => {
        return element.checkbox === true;
    });
    return doneItem;    
}
function filterActiveList(items) {
    let activeItem = items.filter((element) => {
            return element.checkbox === false;
        });
    return activeItem;
}
function getVisibleItems(items) {
    if (active.checked) return filterActiveList(items);
    if (done.checked) return filterDoneList(items);
    return items;
}

function render() {
    const items = listItem.getData();
    const visibleItems = getVisibleItems(items);
    ul.innerHTML = "";
    visibleItems.forEach((element) => {
        const html = addList(element.id, element.checkbox);
        ul.insertAdjacentHTML("afterbegin", html);
        const span = document.querySelector(`[data-id="${element.id}"] span`);
        span.textContent = element.text;
    });
    taskLeft();
}


ul.addEventListener("click", (e)=>{
    const inputCheckBox = e.target.closest(".list__item__checkbox");
    if (!inputCheckBox) {
        return;
    }
    const liDataId = e.target.closest("li").dataset.id;
    e.target.closest("li").classList.add("list__item--checked");
    listItem.checkboxData(liDataId, inputCheckBox.checked); 
    taskLeft();
})

ul.addEventListener("animationend", (e)=>{
    if (e.animationName === "listdone") {
        render();
    }
})


listOrder.addEventListener("change", render)


listOrder.addEventListener("click", (e)=>{
    const clearItems = e.target.closest(".lists__delete button");
    if(!clearItems) {
        return;
    }
    let items = listItem.getData();
    let activeItem = filterActiveList(items);
    listItem.setData(activeItem);
    render();
})


ul.addEventListener("click", (e)=>{
    const clearItem = e.target.closest(".list__delete button");
    if(!clearItem) {
        return;
    }
    const targetItem = e.target.closest("li");
    const targetItemId = targetItem.dataset.id;
    targetItem.remove();
    listItem.deleteLi(targetItemId);
    taskLeft();
})

function taskLeft() {
    const items = listItem.getData();
    const footerText1 = document.querySelector(".footer__first span");
    const footerText2 = document.querySelector(".footer__second span");
    let doneItem = filterDoneList(items);
    let count = items.length - doneItem.length;
    let countPercent = ((doneItem.length * 100) / (items.length)).toFixed(0);
    if (items.length === 0) {
        countPercent = 0;
    }
    footerText1.textContent = count;
    footerText2.textContent = countPercent;
}
