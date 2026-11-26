// Student: Cayandra Hall | ID: 2506737 | BSc Computing | Lab: Thursday 1:00–3:00 PM
// Sample data and localStorage helper functions for the portal.
// All names and records below are fictional demonstration data.
const STORAGE_KEY = 'eahsPortalData';
const DEFAULT_DATA = {
  students: [
    {id:'EA1001',name:'Jordan Brown',className:'10A',semester:'Semester 1'},
    {id:'EA1002',name:'Alicia Campbell',className:'11A',semester:'Semester 1'},
    {id:'EA1003',name:'Dwayne Morgan',className:'9A',semester:'Semester 2'}
  ],
  grades: [
    {studentId:'EA1001',subject:'Mathematics',score:82},
    {studentId:'EA1001',subject:'English Language',score:76},
    {studentId:'EA1002',subject:'Biology',score:89},
    {studentId:'EA1002',subject:'Mathematics',score:74},
    {studentId:'EA1003',subject:'Information Technology',score:91}
  ],
  finance: [
    {studentId:'EA1001',tuition:10600,paid:10600},
    {studentId:'EA1002',tuition:10600,paid:5000},
    {studentId:'EA1003',tuition:10600,paid:0}
  ]
};
function getData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
  try { return JSON.parse(saved); }
  catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}
function saveData(data) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
function gradeLetter(score) {
  if (score >= 80) return 'A';
  if (score >= 70) return 'B';
  if (score >= 60) return 'C';
  if (score >= 50) return 'D';
  return 'F';
}
function money(amount) {
  return new Intl.NumberFormat('en-JM', {style:'currency',currency:'JMD',maximumFractionDigits:0}).format(amount);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[character]));
}
