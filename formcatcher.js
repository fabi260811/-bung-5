const KEY = "medt_uebung5_eintraege";

function laden() {
    try {
        const t = localStorage.getItem(KEY);
        return t ? JSON.parse(t) : [];
    } catch {
        return [];
    }
}

function speichern(arr) {
    localStorage.setItem(KEY, JSON.stringify(arr));
}

document.querySelector("#nameForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);
    const obj = {};
    for (const [k, v] of formData.entries()) {
        obj[k] = v;
    }

    obj.id = String(Date.now());
    obj.gespeichertAm = new Date().toLocaleString("de-AT");

    const arr = laden();
    arr.push(obj);
    speichern(arr);

    window.location.href = "übersicht.html";
});
