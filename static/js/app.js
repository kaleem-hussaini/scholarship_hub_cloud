const initialScholarships = [
 {id:1,title:"Global Excellence Scholarship",provider:"Global Education Foundation",category:"Merit-based",level:"Master's",amount:"$8,000",deadline:"2027-02-15",description:"Recognizing outstanding academic achievement and leadership potential in students pursuing postgraduate study.",requirements:"Strong academic record, personal statement, two references.",featured:true,mark:"GE",tone:"blue"},
 {id:2,title:"Future Leaders Grant",provider:"Bright Futures Trust",category:"Need-based",level:"Undergraduate",amount:"$5,000",deadline:"2027-01-28",description:"Supporting motivated students who demonstrate financial need and a commitment to community impact.",requirements:"Proof of financial need, transcript, short essay.",featured:true,mark:"FL",tone:"gold"},
 {id:3,title:"STEM Research Fellowship",provider:"Institute for Innovation",category:"Research",level:"PhD",amount:"$12,500",deadline:"2027-03-10",description:"Funding for emerging researchers working on meaningful science, technology, engineering, or mathematics projects.",requirements:"Research proposal, supervisor endorsement, academic CV.",featured:true,mark:"IR",tone:"purple"},
 {id:4,title:"International Student Award",provider:"World Scholars Network",category:"International",level:"Undergraduate",amount:"$4,500",deadline:"2027-02-04",description:"An award for international learners who bring curiosity, perspective, and strong academic potential.",requirements:"Admission offer, academic transcript, personal statement.",featured:false,mark:"WS",tone:"green"},
 {id:5,title:"Academic Merit Bursary",provider:"Northstar University",category:"Merit-based",level:"Master's",amount:"$3,000",deadline:"2027-04-02",description:"A merit bursary for students with a consistent record of academic excellence.",requirements:"Minimum GPA requirement, transcript, recommendation.",featured:false,mark:"NU",tone:"blue"},
 {id:6,title:"Community Impact Scholarship",provider:"Civic Change Fund",category:"Need-based",level:"Undergraduate",amount:"$2,500",deadline:"2027-01-19",description:"For students making a positive difference through volunteering and local community initiatives.",requirements:"Activity record, reference letter, 500-word statement.",featured:false,mark:"CC",tone:"gold"},
 {id:7,title:"Emerging Innovators Award",provider:"NextGen Labs",category:"Research",level:"PhD",amount:"$10,000",deadline:"2027-05-12",description:"Encouraging ambitious early-stage researchers to explore original ideas and practical solutions.",requirements:"Project outline, CV, academic references.",featured:false,mark:"NL",tone:"purple"},
 {id:8,title:"Women in Global Education Fund",provider:"Global Access Alliance",category:"International",level:"Master's",amount:"$6,000",deadline:"2027-03-22",description:"Expanding access to postgraduate education and supporting future leaders from around the world.",requirements:"Personal statement, transcript, proof of enrollment.",featured:false,mark:"GA",tone:"green"}
];
const initialApplications = [
 {id:101,scholarshipId:1,status:"In review",updated:"Dec 18, 2026"},
 {id:102,scholarshipId:2,status:"Draft",updated:"Dec 21, 2026"},
 {id:103,scholarshipId:3,status:"Approved",updated:"Dec 12, 2026"},
 {id:104,scholarshipId:5,status:"Draft",updated:"Dec 23, 2026"}
];
let scholarships = structuredClone(initialScholarships);
let applications = structuredClone(initialApplications);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmtDate = d => new Date(d+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
const daysLeft = d => Math.ceil((new Date(d+"T00:00:00")-new Date("2026-12-29T00:00:00"))/86400000);
const getScholarship = id => scholarships.find(s=>s.id===id);
const toneClass = t => ({blue:"blue-bg",gold:"gold-bg",purple:"purple-bg",green:"green-bg"}[t]||"blue-bg");
const mark = s => `<div class="org-mark ${toneClass(s.tone)}">${s.mark||s.title.slice(0,2).toUpperCase()}</div>`;
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2600)}
function navigate(view){$$(".view").forEach(v=>v.classList.remove("active-view"));$("#"+view+"View").classList.add("active-view");$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#breadcrumbCurrent").textContent=({overview:"Overview",scholarships:"Scholarships",applications:"My applications"})[view];$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(view==="applications")renderApplications();if(view==="scholarships")renderScholarships()}
function updateDashboard(){
 $("#availableStat").textContent=String(scholarships.length).padStart(2,"0");
 const started=applications.filter(a=>a.status==="Draft"||a.status==="In review").length;
 $("#startedStat").textContent=String(started).padStart(2,"0");
 $("#reviewStat").textContent=String(applications.filter(a=>a.status==="In review").length).padStart(2,"0");
 $("#approvedStat").textContent=String(applications.filter(a=>a.status==="Approved").length).padStart(2,"0");
 $("#scholarshipNavCount").textContent=scholarships.length;
 const complete=applications.filter(a=>["Approved","In review"].includes(a.status)).length;
 const percent=applications.length?Math.round(complete/applications.length*100):0;
 $("#progressPercent").textContent=percent+"%";$("#progressBar").style.width=percent+"%";
 $("#completedCount").textContent=complete;$("#pendingCount").textContent=applications.length-complete;
 const featured=scholarships.filter(s=>s.featured).slice(0,3);
 $("#featuredList").innerHTML=featured.map(s=>`<div class="featured-item">${mark(s)}<div class="featured-copy"><strong>${s.title}</strong><span>${s.provider} · ${s.category}</span></div><div class="amount">${s.amount}</div></div>`).join("")||'<p class="modal-body-copy">Add opportunities to feature them here.</p>';
 const soon=[...scholarships].sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,3);
 $("#deadlineList").innerHTML=soon.map(s=>{const d=new Date(s.deadline+"T00:00:00");return `<div class="deadline-item"><div class="date-tile"><strong>${d.getDate()}</strong><span>${d.toLocaleDateString("en-US",{month:"short"})}</span></div><div class="deadline-copy"><strong>${s.title}</strong><span>${daysLeft(s.deadline)} days remaining</span></div></div>`}).join("");
}
function renderScholarships(){
 const q=$("#searchInput").value.toLowerCase(),cat=$("#categoryFilter").value,level=$("#levelFilter").value;
 const list=scholarships.filter(s=>(s.title+" "+s.provider+" "+s.category).toLowerCase().includes(q)&&(cat==="all"||s.category===cat)&&(level==="all"||s.level===level)).sort((a,b)=>a.deadline.localeCompare(b.deadline));
 $("#resultsCount").textContent=`${list.length} ${list.length===1?"opportunity":"opportunities"}`;
 $("#scholarshipGrid").innerHTML=list.map(s=>`<article class="scholarship-card"><div class="card-top">${mark(s)}<span class="category-tag">${s.category}</span></div><h3>${s.title}</h3><div class="provider">${s.provider}</div><div class="card-meta"><span>AWARD AMOUNT<strong>${s.amount}</strong></span><span>STUDY LEVEL<strong>${s.level}</strong></span></div><div class="card-actions"><span class="deadline-label">Due ${fmtDate(s.deadline)}</span><button class="small-btn" data-detail="${s.id}">View details →</button></div></article>`).join("")||'<div class="empty-state"><div>⌕</div><h3>No matching scholarships</h3><p>Try changing your search or filters.</p></div>';
}
function renderApplications(){
 const filtered=applications.filter(a=>$("#statusFilter").value==="all"||a.status===$("#statusFilter").value);
 const counts=["Draft","In review","Approved","Rejected"].map(status=>({status,count:applications.filter(a=>a.status===status).length}));
 $("#applicationSummary").innerHTML=counts.map(x=>`<div class="summary-chip"><span>${x.status}</span><strong>${x.count}</strong></div>`).join("");
 $("#applicationRows").innerHTML=filtered.map(a=>{const s=getScholarship(a.scholarshipId);if(!s)return "";return `<tr><td><div class="table-title">${mark(s)}<span>${s.title}</span></div></td><td>${fmtDate(s.deadline)}</td><td><span class="status status-${a.status.toLowerCase().replace(" ","-")}">${a.status}</span></td><td>${a.updated}</td><td><button class="row-action" data-app-action="${a.id}" aria-label="Application actions">···</button></td></tr>`}).join("");
 $("#emptyApplications").hidden=filtered.length!==0;
}
function openModal(title,eyebrow,content){$("#modalTitle").textContent=title;$("#modalEyebrow").textContent=eyebrow;$("#modalContent").innerHTML=content;$("#modalBackdrop").classList.add("open");$("#modalBackdrop").setAttribute("aria-hidden","false")}
function closeModal(){$("#modalBackdrop").classList.remove("open");$("#modalBackdrop").setAttribute("aria-hidden","true")}
function detailModal(id){
 const s=getScholarship(id);if(!s)return;
 const applied=applications.some(a=>a.scholarshipId===id);
 openModal(s.title,"SCHOLARSHIP DETAILS",`<p class="modal-body-copy">${s.description}</p><div class="detail-line"><span>Provider</span><strong>${s.provider}</strong></div><div class="detail-line"><span>Category</span><strong>${s.category}</strong></div><div class="detail-line"><span>Study level</span><strong>${s.level}</strong></div><div class="detail-line"><span>Award amount</span><strong>${s.amount}</strong></div><div class="detail-line"><span>Application deadline</span><strong>${fmtDate(s.deadline)}</strong></div><div class="detail-line"><span>Requirements</span><strong>${s.requirements}</strong></div><div class="modal-actions"><button class="secondary-btn" id="detailClose">Close</button><button class="primary-btn" id="applyNow" ${applied?"disabled":""}>${applied?"Application started":"＋ Start application"}</button></div>`);
 $("#detailClose").onclick=closeModal;$("#applyNow").onclick=()=>{if(!applied){applications.push({id:Date.now(),scholarshipId:id,status:"Draft",updated:"Dec 29, 2026"});updateDashboard();renderApplications();showToast("Application added to your tracker");}closeModal();};
}
function applicationChooser(){
 const choices=scholarships.filter(s=>!applications.some(a=>a.scholarshipId===s.id));
 openModal("Start an application","NEW APPLICATION",`<p class="modal-body-copy">Choose a scholarship to add to your application tracker. You can update its status as you make progress.</p><div class="form-field"><label for="chooseScholarship">Scholarship opportunity</label><select id="chooseScholarship">${choices.map(s=>`<option value="${s.id}">${s.title} — ${s.amount}</option>`).join("")}</select></div><div class="modal-actions"><button class="secondary-btn" id="cancelAction">Cancel</button><button class="primary-btn" id="confirmApplication" ${choices.length?"":"disabled"}>Create application</button></div>`);
 $("#cancelAction").onclick=closeModal;$("#confirmApplication").onclick=()=>{const id=Number($("#chooseScholarship").value);if(!id)return;applications.push({id:Date.now(),scholarshipId:id,status:"Draft",updated:"Dec 29, 2026"});closeModal();updateDashboard();renderApplications();showToast("Application created in this session");};
}
function addScholarshipModal(){
 openModal("Add an opportunity","CUSTOM SCHOLARSHIP",`<form id="addScholarshipForm"><div class="form-grid"><div class="form-field full"><label for="newTitle">Scholarship name *</label><input id="newTitle" required placeholder="e.g. Future Scholars Award"></div><div class="form-field full"><label for="newProvider">Provider *</label><input id="newProvider" required placeholder="Organization or university"></div><div class="form-field"><label for="newAmount">Award amount *</label><input id="newAmount" required placeholder="$2,000"></div><div class="form-field"><label for="newDeadline">Deadline *</label><input id="newDeadline" type="date" required min="2026-12-29"></div><div class="form-field"><label for="newCategory">Category</label><select id="newCategory"><option>Merit-based</option><option>Need-based</option><option>Research</option><option>International</option></select></div><div class="form-field"><label for="newLevel">Study level</label><select id="newLevel"><option>Undergraduate</option><option>Master's</option><option>PhD</option></select></div><div class="form-field full"><label for="newDescription">Description</label><textarea id="newDescription" rows="2" placeholder="What is this scholarship about?"></textarea></div></div><div class="modal-actions"><button type="button" class="secondary-btn" id="cancelAction">Cancel</button><button class="primary-btn" type="submit">Add opportunity</button></div></form>`);
 $("#cancelAction").onclick=closeModal;
 $("#addScholarshipForm").onsubmit=e=>{e.preventDefault();const title=$("#newTitle").value.trim(),provider=$("#newProvider").value.trim();if(!title||!provider)return;scholarships.push({id:Date.now(),title,provider,category:$("#newCategory").value,level:$("#newLevel").value,amount:$("#newAmount").value.trim(),deadline:$("#newDeadline").value,description:$("#newDescription").value.trim()||"No description provided.",requirements:"Contact the provider for full eligibility and document requirements.",featured:false,mark:title.slice(0,2).toUpperCase(),tone:"blue"});closeModal();updateDashboard();renderScholarships();showToast("Opportunity added for this session");};
}
function appActions(id){
 const a=applications.find(x=>x.id===id);if(!a)return;const s=getScholarship(a.scholarshipId);
 openModal("Update application","APPLICATION TRACKER",`<p class="modal-body-copy">${s.title}</p><div class="form-field"><label for="newStatus">Application status</label><select id="newStatus">${["Draft","In review","Approved","Rejected"].map(v=>`<option ${a.status===v?"selected":""}>${v}</option>`).join("")}</select></div><div class="modal-actions"><button class="secondary-btn" id="deleteApp">Remove</button><button class="primary-btn" id="saveStatus">Save changes</button></div>`);
 $("#deleteApp").onclick=()=>{applications=applications.filter(x=>x.id!==id);closeModal();updateDashboard();renderApplications();showToast("Application removed");};
 $("#saveStatus").onclick=()=>{a.status=$("#newStatus").value;a.updated="Dec 29, 2026";closeModal();updateDashboard();renderApplications();showToast("Application status updated");};
}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
$("#browseBtn").onclick=()=>navigate("scholarships");$("#addScholarshipBtn").onclick=addScholarshipModal;$("#newApplicationBtn").onclick=applicationChooser;
$("#searchInput").addEventListener("input",renderScholarships);$("#categoryFilter").addEventListener("change",renderScholarships);$("#levelFilter").addEventListener("change",renderScholarships);$("#statusFilter").addEventListener("change",renderApplications);
$("#scholarshipGrid").addEventListener("click",e=>{const b=e.target.closest("[data-detail]");if(b)detailModal(Number(b.dataset.detail))});
$("#applicationRows").addEventListener("click",e=>{const b=e.target.closest("[data-app-action]");if(b)appActions(Number(b.dataset.appAction))});
$("#modalClose").onclick=closeModal;$("#modalBackdrop").addEventListener("click",e=>{if(e.target===$("#modalBackdrop"))closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
$("#noticeClose").onclick=()=>$(".notice").remove();$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#resetBtn").onclick=()=>{scholarships=structuredClone(initialScholarships);applications=structuredClone(initialApplications);$("#searchInput").value="";$("#categoryFilter").value="all";$("#levelFilter").value="all";$("#statusFilter").value="all";updateDashboard();renderScholarships();renderApplications();showToast("Demo data reset");};
updateDashboard();renderScholarships();renderApplications();
