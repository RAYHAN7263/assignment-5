// ১. লগইন লজিক
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        window.location.href = "dashboard.html";
    });
}

// ২. ড্যাশবোর্ড লজিক
const grid = document.getElementById('issuesGrid');
let allIssues = [];

if (grid) {
    // ৫০টি ইস্যু তৈরি করার লজিক
    for (let i = 1; i <= 50; i++) {
        let status = "open";
        let priority = (i % 2 === 0) ? "MEDIUM" : "HIGH";

        // আপনার শর্ত: ৩, ৬, ১১, ১৫, ১৯ নম্বরগুলো CLOSED এবং LOW হবে
        if ([3, 6, 11, 15, 19, 50].includes(i)) {
            status = "closed";
            priority = "LOW";
        }

        allIssues.push({
            id: 1, // ফিক্সড আইডি
            title: "Fix Navigation Menu On Mobile Devices",
            priority: priority,
            status: status,
            user: "john_doe",
            date: "1/15/2024" // ফিক্সড তারিখ
        });
    }

    // ১.৫ সেকেন্ড লোডিং স্ক্রিন দেখানো
    window.onload = function() {
        setTimeout(() => {
            const loader = document.getElementById('loading-overlay');
            if(loader) loader.style.display = 'none';
            
            // শুরুতে 'All' ক্লিক করা অবস্থায় ২০টি কার্ড দেখাবে
            const initial20 = allIssues.slice(0, 20);
            renderIssues(initial20);
        }, 1500); 
    };

    // ফিল্টার বাটন ফাংশন
    document.getElementById('btn-all').addEventListener('click', (e) => {
        const initial20 = allIssues.slice(0, 20);
        updateFilter('all', e.target, initial20, "50 Issues");
    });

    document.getElementById('btn-open').addEventListener('click', (e) => {
        const opens = allIssues.filter(i => i.status === "open");
        updateFilter('open', e.target, opens, "44 Issues");
    });

    document.getElementById('btn-closed').addEventListener('click', (e) => {
        const closeds = allIssues.filter(i => i.status === "closed");
        updateFilter('closed', e.target, closeds, "6 Issues");
    });
}

function updateFilter(status, btn, data, countText) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderIssues(data);
    document.getElementById('issue-count').innerText = countText;
}

function renderIssues(data) {
    grid.innerHTML = '';
    data.forEach(issue => {
        const pClass = issue.priority.toLowerCase();
        const sClass = issue.status;
        
        const card = document.createElement('div');
        card.className = `issue-card ${sClass}`;
        card.innerHTML = `
            <div style="margin-bottom:10px;">
                <i class="fas ${sClass === 'open' ? 'fa-cog' : 'fa-check-circle'} status-icon" 
                   style="color: ${sClass === 'open' ? '#2da44e' : '#8250df'}; font-size: 18px;"></i>
                <span class="priority ${pClass}">${issue.priority}</span>
            </div>
            <h4 style="font-size:14px; color:#24292e;">${issue.title}</h4>
            <p style="font-size:12px; color:#666; margin:10px 0;">The navigation menu doesn't collapse properly on mobile devices...</p>
            <div class="labels">
                <span class="label bug">BUG</span>
                <span class="label help">HELP WANTED</span>
            </div>
            <div class="card-footer">
                #${issue.id} by ${issue.user} <br>
                <strong>${issue.date}</strong>
            </div>
        `;
        
        // কার্ডে ক্লিক করলে পপআপ খোলার ফাংশন
        card.onclick = () => openModal(issue);
        grid.appendChild(card);
    });
}

// পপআপ ফাংশন
function openModal(issue) {
    const modal = document.getElementById('issueModal');
    const priorityLabel = document.getElementById('modalPriorityLabel');
    const statusLabel = document.getElementById('modalStatusLabel');

    document.getElementById('modalTitle').innerText = issue.title;
    priorityLabel.innerText = issue.priority;
    
    // প্রায়োরিটি কালার সেট করা
    if(issue.priority === "HIGH") priorityLabel.style.backgroundColor = "#ff3b30";
    else if(issue.priority === "MEDIUM") priorityLabel.style.backgroundColor = "#ffcc00";
    else priorityLabel.style.backgroundColor = "#2da44e";

    // স্ট্যাটাস কালার সেট করা
    statusLabel.innerText = issue.status === "open" ? "Opened" : "Closed";
    statusLabel.style.backgroundColor = issue.status === "open" ? "#2da44e" : "#8250df";

    modal.style.display = "block";
}

// পপআপ বন্ধ করা
document.getElementById('closeModalBtn').onclick = () => document.getElementById('issueModal').style.display = "none";
document.getElementById('closeBtn').onclick = () => document.getElementById('issueModal').style.display = "none";
window.onclick = (e) => { if(e.target == document.getElementById('issueModal')) document.getElementById('issueModal').style.display = "none"; }