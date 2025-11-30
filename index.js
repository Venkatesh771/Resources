// Handle Import and Submit Sheet buttons for Excel file
const importBtn = document.querySelector('.btn-get-started:nth-child(1)');
const submitBtn = document.querySelector('.btn-get-started:nth-child(2)');
const excelInput = document.getElementById('excelInput');
let tempFileName = null;

function showSuccessModal(message) {
    document.getElementById('successModalMsg').textContent = message;
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
}

importBtn.addEventListener('click', () => {
    excelInput.value = '';
    excelInput.click();
});

excelInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append('file', file);
        importBtn.textContent = 'Importing...';
        fetch('/import-excel', {
            method: 'POST',
            body: formData
        })
        .then(response => response.text())
        .then(data => {
            tempFileName = data;
            importBtn.textContent = `Imported: ${file.name}`;
            showSuccessModal('Imported successfully!');
        })
        .catch(error => {
            importBtn.textContent = 'Import Sheet';
            alert('Error importing file.');
            console.error(error);
        });
    }
});

submitBtn.addEventListener('click', () => {
    if (!tempFileName) {
        alert('Please import an Excel file first.');
        return;
    }
    submitBtn.textContent = 'Submitting...';
    fetch('/submit-excel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `tempFileName=${encodeURIComponent(tempFileName)}`
    })
    .then(response => response.text())
    .then(data => {
        showSuccessModal('Submitted successfully!');
        submitBtn.textContent = 'Submit Sheet';
        tempFileName = null;
        importBtn.textContent = 'Import Sheet';
    })
    .catch(error => {
        alert('Error submitting file.');
        submitBtn.textContent = 'Submit Sheet';
        console.error(error);
    });
});
