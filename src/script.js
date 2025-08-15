// Timeline toggle
function toggleDetails(id, element) {
    const target = document.getElementById(id);
    target.classList.toggle('hidden');
    const expanded = target.classList.contains('hidden') ? 'false' : 'true';
    element.setAttribute('aria-expanded', expanded);
}

// Chart.js Skills
const skillsData = {
    all: { labels:['Selenium','Playwright','Postman','RestAssured','Appium','Java','SQL','Gherkin','JUnit','TestNG','Cucumber'], data:[95,85,90,90,75,95,88,85,80,90,92] },
    tools: { labels:['Selenium','Playwright','Postman','RestAssured','Appium'], data:[95,85,90,90,75] },
    languages: { labels:['Java','SQL','Gherkin'], data:[95,88,85] },
    frameworks: { labels:['JUnit','TestNG','Cucumber'], data:[80,90,92] }
};
const ctx = document.getElementById('skillsChart').getContext('2d');
let skillsChart = new Chart(ctx, {
    type:'bar',
    data:{ labels: skillsData.all.labels, datasets:[{ label:'Proficiency', data: skillsData.all.data, backgroundColor:'rgba(165,138,115,0.6)', borderColor:'rgba(165,138,115,1)', borderWidth:1 }] },
    options:{ indexAxis:'y', responsive:true, maintainAspectRatio:false, scales:{ x:{ beginAtZero:true, max:100, grid:{ display:false } }, y:{ grid:{ display:false } } }, plugins:{ legend:{ display:false }, tooltip:{ callbacks:{ label: function(context){ return `Proficiency: ${context.raw}%`; } } } } }
});

function filterSkills(category, event) {
    const data = skillsData[category];
    skillsChart.data.labels = data.labels;
    skillsChart.data.datasets[0].data = data.data;
    skillsChart.update();
    document.querySelectorAll('#skills button').forEach(btn=>{
        btn.classList.remove('bg-[#A58A73]','text-white');
        btn.classList.add('bg-gray-200','text-gray-800','dark:bg-gray-700','dark:text-gray-100');
    });
    event.target.classList.add('bg-[#A58A73]','text-white');
    event.target.classList.remove('bg-gray-200','bg-gray-800','dark:bg-gray-700','dark:text-gray-100');
}

// Dark mode
document.getElementById('darkModeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// PDF download (print-friendly)
document.getElementById('downloadPDF').addEventListener('click', async () => {
    const { jsPDF } = window.jspdf;
    const clone = document.querySelector('.container').cloneNode(true);
    clone.querySelectorAll('[role="button"]').forEach(btn => btn.remove());
    clone.querySelectorAll('.hidden').forEach(el => el.classList.remove('hidden'));
    const chartContainer = clone.querySelector('#skillsChart');
    if(chartContainer){
        const skillsText = document.createElement('div');
        skillsText.style.fontSize='12px'; skillsText.style.marginTop='10px';
        skillsText.innerHTML='<strong>Skills:</strong> Selenium (95%), Playwright (85%), Postman (90%), RestAssured (90%), Appium (75%), Java (95%), SQL (88%), Gherkin (85%), JUnit (80%), TestNG (90%), Cucumber (92%)';
        chartContainer.parentNode.replaceChild(skillsText, chartContainer);
    }
    const doc = new jsPDF('p','pt','a4');
    await html2canvas(clone).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const imgProps = doc.getImageProperties(imgData);
        const pdfWidth = doc.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth)/imgProps.width;
        doc.addImage(imgData,'PNG',0,0,pdfWidth,pdfHeight);
        doc.save('Miloud_Chikhi_Resume_PrintFriendly.pdf');
    });
});

// Smooth scroll nav
document.querySelectorAll('nav a').forEach(anchor=>{
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior:'smooth' });
    });
});
