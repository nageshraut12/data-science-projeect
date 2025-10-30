const csvFile = document.getElementById('csvFile');
}


function renderCharts(data) {
const ctx1 = document.getElementById('avgChart').getContext('2d');
const ctx2 = document.getElementById('genderChart').getContext('2d');
const names = data.map(s => s.Name || 'Student');
const averages = data.map(s => s.Average_Score);
const genderData = { Male: 0, Female: 0 };
data.forEach(s => genderData[s.Gender]++);


new Chart(ctx1, {
type: 'bar',
data: {
labels: names,
datasets: [{ label: 'Average Score', data: averages, backgroundColor: '#44bd32' }]
}
});


new Chart(ctx2, {
type: 'pie',
data: {
labels: ['Male', 'Female'],
datasets: [{ data: [genderData.Male, genderData.Female], backgroundColor: ['#273c75', '#e84118'] }]
}
});
}


function showInsights(data) {
const avgClass = (data.reduce((sum, s) => sum + parseFloat(s.Average_Score), 0) / data.length).toFixed(2);
insightDiv.innerHTML = `<p>Class Average Score: <strong>${avgClass}</strong></p>`;
}


function processData(data) {
data.forEach(s => s.Average_Score = calculateAverage(s));
renderTable(data);
renderCharts(data);
showInsights(data);
}


csvFile.addEventListener('change', e => {
const file = e.target.files[0];
const reader = new FileReader();
reader.onload = event => {
studentData = parseCSV(event.target.result);
processData(studentData);
};
reader.readAsText(file);
});


loadSample.addEventListener('click', () => {
const sample = `Name,Gender,Math_Score,Reading_Score,Writing_Score\nNeha,Female,78,84,80\nNagesh,Male,85,79,90\nPriya,Female,70,75,72\nRohit,Male,65,68,70`;
studentData = parseCSV(sample);
processData(studentData);
});


downloadCSV.addEventListener('click', () => {
const headers = Object.keys(studentData[0]).join(',');
const rows = studentData.map(obj => Object.values(obj).join(',')).join('\n');
const csv = `${headers}\n${rows}`;
const blob = new Blob([csv], { type: 'text/csv' });
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = 'processed_student_data.csv';
a.click();
});
