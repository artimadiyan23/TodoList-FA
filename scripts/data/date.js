export function todayDate() {
    const date = new Date();
    const weekDay = date.toLocaleDateString("fa-IR", {
        weekday: "short"
    }).toUpperCase();
    const month = date.toLocaleDateString("fa-IR", {
        month: "short"
    }).toUpperCase();
    const day = date.toLocaleDateString("fa-IR", {
        day: "numeric"
    }).toUpperCase();

    return `${weekDay}، ${day} ${month}`;
}