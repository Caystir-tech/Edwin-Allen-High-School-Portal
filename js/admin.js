// Student: Cayandra Hall | ID: 2506737 | BSc Computing | Lab: Thursday 1:00–3:00 PM
// Administrator dashboard: student CRUD, grade records and tuition ledger.
const user = JSON.parse(sessionStorage.getItem('eahsUser') || 'null');
if (!user || user.role !== 'admin') window.location.href = '../login.html';
document.getElementById('currentUser').textContent = 'Signed in: ' + (user ? user.username : 'Administrator');
document.getElementById('logoutBtn').addEventListener('click', () => { sessionStorage.removeItem('eahsUser'); window.location.href='../login.html'; });
document.querySelectorAll('.side-link[data-panel]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.side-link[data-panel]').forEach(item => item.classList.remove('selected'));
  document.querySelectorAll('.dash-panel').forEach(panel => panel.classList.remove('active'));
  button.classList.add('selected');
  document.getElementById('panel-' + button.dataset.panel).classList.add('active');
}));
let data = getData();
function render() {
  document.getElementById('totalStudents').textContent = data.students.length;
  document.getElementById('totalGrades').textContent = data.grades.length;
  document.getElementById('outstandingCount').textContent = data.finance.filter(item => item.paid < item.tuition).length;
  document.getElementById('studentRows').innerHTML = data.students.map(student => `<tr><td>${escapeHTML(student.name)}</td><td>${escapeHTML(student.id)}</td><td>${escapeHTML(student.className)}</td><td>${escapeHTML(student.semester)}</td><td><button class="action-btn" data-edit="${escapeHTML(student.id)}">Edit</button><button class="action-btn delete" data-delete="${escapeHTML(student.id)}">Delete</button></td></tr>`).join('');
  document.getElementById('gradeStudent').innerHTML = data.students.map(student => `<option value="${escapeHTML(student.id)}">${escapeHTML(student.name)}</option>`).join('');
  document.getElementById('gradeRows').innerHTML = data.grades.map((grade,index) => {
    const student = data.students.find(item => item.id === grade.studentId);
    return `<tr><td>${student ? escapeHTML(student.name) : 'Unknown'}</td><td>${escapeHTML(grade.subject)}</td><td>${grade.score}%</td><td>${gradeLetter(grade.score)}</td><td><button class="action-btn delete" data-grade-delete="${index}">Delete</button></td></tr>`;
  }).join('');
  document.getElementById('financeRows').innerHTML = data.students.map(student => {
    let account = data.finance.find(item => item.studentId === student.id);
    if (!account) { account={studentId:student.id,tuition:10600,paid:0}; data.finance.push(account); }
    const balance = Math.max(0,account.tuition-account.paid);
    const status = balance === 0 ? 'Paid' : account.paid === 0 ? 'Outstanding' : 'Pending';
    return `<tr><td>${escapeHTML(student.name)}</td><td>${money(account.tuition)}</td><td>${money(account.paid)}</td><td>${money(balance)}</td><td class="${status==='Paid'?'status-paid':'status-pending'}">${status}</td><td><button class="action-btn" data-payment="${escapeHTML(student.id)}">Record full payment</button></td></tr>`;
  }).join('');
  saveData(data);
}
document.getElementById('studentForm').addEventListener('submit', event => {
  event.preventDefault();
  const id = document.getElementById('studentId').value;
  const record = {id:document.getElementById('studentNumber').value.trim(),name:document.getElementById('studentName').value.trim(),className:document.getElementById('studentClass').value,semester:document.getElementById('studentSemester').value};
  if (!record.id || !record.name) return;
  if (id) {
    const index = data.students.findIndex(item => item.id === id);
    if (index >= 0) { const oldId=data.students[index].id; data.students[index]=record; data.grades.forEach(g=>{if(g.studentId===oldId)g.studentId=record.id;}); data.finance.forEach(f=>{if(f.studentId===oldId)f.studentId=record.id;}); }
  } else {
    if (data.students.some(item => item.id.toLowerCase() === record.id.toLowerCase())) { alert('That student ID already exists.'); return; }
    data.students.push(record);
  }
  saveData(data); event.target.reset(); document.getElementById('studentId').value=''; render();
});
document.getElementById('clearStudent').addEventListener('click',()=>{document.getElementById('studentForm').reset();document.getElementById('studentId').value='';});
document.getElementById('studentRows').addEventListener('click',event=>{
  const edit=event.target.dataset.edit, remove=event.target.dataset.delete;
  if(edit){const student=data.students.find(item=>item.id===edit);document.getElementById('studentId').value=student.id;document.getElementById('studentName').value=student.name;document.getElementById('studentNumber').value=student.id;document.getElementById('studentClass').value=student.className;document.getElementById('studentSemester').value=student.semester;}
  if(remove && confirm('Delete this student and their associated records?')){data.students=data.students.filter(item=>item.id!==remove);data.grades=data.grades.filter(item=>item.studentId!==remove);data.finance=data.finance.filter(item=>item.studentId!==remove);saveData(data);render();}
});
document.getElementById('gradeForm').addEventListener('submit',event=>{
  event.preventDefault(); const score=Number(document.getElementById('gradeScore').value);
  if(score<0||score>100||!Number.isFinite(score))return;
  data.grades.push({studentId:document.getElementById('gradeStudent').value,subject:document.getElementById('gradeSubject').value,score});
  saveData(data);event.target.reset();render();
});
document.getElementById('gradeRows').addEventListener('click',event=>{if(event.target.dataset.gradeDelete!==undefined){data.grades.splice(Number(event.target.dataset.gradeDelete),1);saveData(data);render();}});
document.getElementById('financeRows').addEventListener('click',event=>{const id=event.target.dataset.payment;if(id){let account=data.finance.find(item=>item.studentId===id);if(!account){account={studentId:id,tuition:10600,paid:0};data.finance.push(account);}account.paid=account.tuition;saveData(data);render();}});
render();
