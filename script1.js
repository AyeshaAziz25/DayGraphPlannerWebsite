
let activeTasks = [];
let sortToggleDirection = true;


const taskRows = document.getElementById('task-rows');
const findTaskInput = document.getElementById('find-task');
const sortPriorityBtn = document.getElementById('sort-priority');
const themeBtn = document.getElementById('theme-btn');
const taskEntryForm = document.getElementById('task-entry-form');
const galleryCards = document.querySelectorAll('.gallery-card');
const statusHintBox = document.getElementById('status-hint-box');


const englishTaskPool = [
    "Review project code structure",
    "Design mobile responsive layout",
    "Optimize website images",
    "Update CSS media queries",
    "Write documentation overview"
];

async function downloadRemoteTasks() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
        if (!response.ok) throw new Error('API network failed');
        
        const rawList = await response.json();
        
        
        activeTasks = rawList.map((item, index) => ({
            
            title: englishTaskPool[index] || "Complete assigned routine task", 
            category: index % 2 === 0 ? "Development" : "Personal Routine",
            duration: Math.floor(Math.random() * 4) + 1, 
            urgency: item.completed ? "Low Priority" : "High Priority"
        }));
        
        generateTableStructure(activeTasks);
    } catch (err) {
        console.warn("API disconnect, loading quick local items instead:", err);
        
        activeTasks = [
            { title: "Review engineering lecture", category: "Education", duration: 2, urgency: "High Priority" },
            { title: "Organize project folder", category: "Development", duration: 1, urgency: "Low Priority" },
            { title: "Buy groceries & meal prep", category: "Personal Routine", duration: 3, urgency: "High Priority" }
        ];
        generateTableStructure(activeTasks);
    }
}

function generateTableStructure(dataArray) {
    taskRows.innerHTML = '';
    
    if (dataArray.length === 0) {
        taskRows.innerHTML = `<tr><td colspan="4" style="text-align:center;">No matching goals found in current viewport.</td></tr>`;
        return;
    }
    
    dataArray.forEach(element => {
        const rowNode = document.createElement('tr');
        rowNode.innerHTML = `
            <td><strong>${element.title}</strong></td>
            <td style="color: var(--text-sub); font-size: 0.9rem;">${element.category}</td>
            <td>${element.duration} hrs</td>
            <td style="font-weight: 600; color: ${element.urgency === 'High Priority' ? '#dc2626' : '#16a34a'}">${element.urgency}</td>
        `;
        taskRows.appendChild(rowNode);
    });
}


findTaskInput.addEventListener('input', (event) => {
    const searchString = event.target.value.toLowerCase();
    const targetedMatches = activeTasks.filter(item => 
        item.title.toLowerCase().includes(searchString) || 
        item.category.toLowerCase().includes(searchString)
    );
    generateTableStructure(targetedMatches);
});


sortPriorityBtn.addEventListener('click', () => {
    sortToggleDirection = !sortToggleDirection;
    const itemsSorted = [...activeTasks].sort((first, second) => {
        return sortToggleDirection ? first.duration - second.duration : second.duration - first.duration;
    });
    sortPriorityBtn.innerHTML = `Hours ${sortToggleDirection ? '▲' : '▼'}`;
    generateTableStructure(itemsSorted);
});


taskEntryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const inputTitleText = document.getElementById('task-title').value.trim();
    const inputHoursCount = document.getElementById('task-hours').value.trim();
    
    let checksValidated = true;
    
   
    if (inputTitleText.length < 4) {
        document.getElementById('err-title').innerText = "Task description must contain at least 4 letters.";
        checksValidated = false;
    } else {
        document.getElementById('err-title').innerText = "";
    }
    
    
    const numericHours = parseFloat(inputHoursCount);
    if (isNaN(numericHours) || numericHours <= 0 || numericHours > 24) {
        document.getElementById('err-hours').innerText = "Input an hours range greater than 0 and less than 24.";
        checksValidated = false;
    } else {
        document.getElementById('err-hours').innerText = "";
    }
    
    
    if (checksValidated) {
        const toastNotification = document.getElementById('form-toast');
        
       
        const newGoalObject = {
            title: inputTitleText,
            category: "Custom Active Input",
            duration: numericHours,
            urgency: numericHours >= 4 ? "High Priority" : "Low Priority"
        };
        
        activeTasks.unshift(newGoalObject); 
        generateTableStructure(activeTasks);
        
        toastNotification.innerText = `Appended: "${inputTitleText}" added successfully.`;
        taskEntryForm.reset();
        setTimeout(() => toastNotification.innerText = "", 3500);
    }
});


galleryCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const metadataExplanation = card.getAttribute('data-info');
        statusHintBox.innerText = metadataExplanation;
        statusHintBox.style.borderLeftColor = "var(--brand-color)";
        statusHintBox.style.fontWeight = "600";
    });
    
    card.addEventListener('mouseleave', () => {
        statusHintBox.innerText = "Select a card focus view by hovering over it.";
        statusHintBox.style.borderLeftColor = "var(--line-border)";
        statusHintBox.style.fontWeight = "400";
    });
});

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const toggleActive = document.body.classList.contains('light-theme');
    themeBtn.innerHTML = toggleActive ? `<i class="fa-solid fa-sun"></i>` : `<i class="fa-solid fa-moon"></i>`;
});

downloadRemoteTasks();