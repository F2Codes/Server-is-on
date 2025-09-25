const dataDisplay = document.getElementById('dataDisplay');
const dataInput = document.getElementById('dataInput');
const sendBtn = document.getElementById('sendBtn');

// Fetch current data on load
fetch('/api/data')
    .then(res => res.json())
    .then(res => {
        dataDisplay.textContent = res.data;
    });

// Send new data
sendBtn.addEventListener('click', () => {
    const newData = dataInput.value.trim();
    if (!newData) return alert("Please enter some data!");

    fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: newData })
    })
    .then(res => res.json())
    .then(res => {
        if (res.status === "OK") {
            dataDisplay.textContent = newData;
            dataInput.value = '';
        } else {
            alert(res.message);
        }
    });
});
