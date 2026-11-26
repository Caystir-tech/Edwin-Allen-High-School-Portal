// Student: Cayandra Hall | ID: 2506737 | BSc Computing | Lab: Thursday 1:00–3:00 PM
// Read-only search and reporting view for demonstration records.
const user=JSON.parse(sessionStorage.getItem('eahsUser')||'null');
if(!user||user.role!=='viewer')window.location.href='../login.html';
document.getElementById('logoutBtn').addEventListener('click',()=>{sessionStorage.removeItem('eahsUser');window.location.href='../login.html';});
const data=getData();
function render(query=''){const q=query.toLowerCase();const students=data.students.filter(s=>(s.name+' '+s.id+' '+s.className).toLowerCase().includes(q));document.getElementById('viewerRows').innerHTML=students.map(s=>{const grades=data.grades.filter(g=>g.studentId===s.id).map(g=>`${escapeHTML(g.subject)}: ${g.score}%`).join('<br>')||'No grades';const f=data.finance.find(item=>item.studentId===s.id);const balance=f?Math.max(0,f.tuition-f.paid):10600;const status=balance===0?'Paid':f&&f.paid>0?'Pending':'Outstanding';return `<tr><td>${escapeHTML(s.name)}</td><td>${escapeHTML(s.id)}</td><td>${escapeHTML(s.className)}</td><td>${grades}</td><td>${status}</td></tr>`;}).join('')||'<tr><td colspan="5">No matching records found.</td></tr>';}
document.getElementById('searchInput').addEventListener('input',event=>render(event.target.value));
render();
