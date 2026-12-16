// All records below are fictional and exist only for this browser-side demo.
const STORAGE_KEYS = {
  results: 'greenfield-demo-results',
  exams: 'greenfield-demo-exams'
};

const SUBJECTS = ['English', 'Mathematics', 'Science', 'Social Studies', 'Computer Studies'];
const DEFAULT_EXAMS = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
const SAMPLE_RESULTS = [
  {
    id: 'demo-1001',
    name: 'Alex Morgan',
    father: 'Jordan Morgan',
    mother: 'Taylor Morgan',
    roll: 'GF-1001',
    registration: 'REG-2025-1001',
    exam: 'Class 10',
    marks: [82, 76, 91, 68, 87]
  },
  {
    id: 'demo-1002',
    name: 'Riley Chen',
    father: 'Casey Chen',
    mother: 'Avery Chen',
    roll: 'GF-1002',
    registration: 'REG-2025-1002',
    exam: 'Class 8',
    marks: [71, 84, 79, 88, 93]
  },
  {
    id: 'demo-1003',
    name: 'Sam Rivera',
    father: 'Robin Rivera',
    mother: 'Jamie Rivera',
    roll: 'GF-1003',
    registration: 'REG-2025-1003',
    exam: 'Class 12',
    marks: [42, 38, 55, 61, 47]
  }
];

const getStored = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Unable to read demo data (${key}).`, error);
    return fallback;
  }
};

let results = getStored(STORAGE_KEYS.results, SAMPLE_RESULTS);
let exams = getStored(STORAGE_KEYS.exams, DEFAULT_EXAMS);

const searchForm = document.querySelector('#result-search-form');
const searchMessage = document.querySelector('#search-message');
const resultArea = document.querySelector('#result-area');
const resultCard = document.querySelector('#result-card');
const adminForm = document.querySelector('#admin-form');
const adminMessage = document.querySelector('#admin-message');

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(results));
    localStorage.setItem(STORAGE_KEYS.exams, JSON.stringify(exams));
  } catch (error) {
    console.error('Unable to save demo data in this browser.', error);
    showMessage(adminMessage, 'Changes could not be saved in this browser.', false);
    return false;
  }
  return true;
}

function showMessage(element, message, success) {
  element.textContent = message;
  element.classList.toggle('success', success);
}

function addOption(select, value, label = value) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  select.append(option);
}

function renderExamOptions() {
  const searchSelect = document.querySelector('#search-exam');
  const adminSelect = document.querySelector('#admin-class');
  const selectedSearch = searchSelect.value;
  const selectedAdmin = adminSelect.value;
  searchSelect.replaceChildren();
  adminSelect.replaceChildren();
  addOption(searchSelect, '', 'Select your class');
  addOption(adminSelect, '', 'Select a class');
  exams.forEach((exam) => {
    addOption(searchSelect, exam);
    addOption(adminSelect, exam);
  });
  if (exams.includes(selectedSearch)) searchSelect.value = selectedSearch;
  if (exams.includes(selectedAdmin)) adminSelect.value = selectedAdmin;
}

function gradeFor(percentage) {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B';
  if (percentage >= 60) return 'C';
  if (percentage >= 50) return 'D';
  return 'Needs improvement';
}

function appendDetail(parent, label, value) {
  const item = document.createElement('div');
  item.className = 'detail-item';
  const caption = document.createElement('small');
  caption.textContent = label;
  const content = document.createElement('strong');
  content.textContent = value;
  item.append(caption, content);
  parent.append(item);
}

function displayResult(student) {
  const total = student.marks.reduce((sum, mark) => sum + mark, 0);
  const maximum = student.marks.length * 100;
  const percentage = (total / maximum) * 100;
  const passed = student.marks.every((mark) => mark >= 33);
  const banner = document.createElement('div');
  banner.className = 'result-banner';
  const bannerText = document.createElement('div');
  const schoolName = document.createElement('h3');
  schoolName.textContent = 'Greenfield Public School';
  const examName = document.createElement('p');
  examName.textContent = `${student.exam} · Annual Examination`;
  bannerText.append(schoolName, examName);
  const status = document.createElement('span');
  status.className = `status-pill${passed ? '' : ' fail'}`;
  status.textContent = passed ? 'PASS' : 'FAIL';
  banner.append(bannerText, status);

  const details = document.createElement('div');
  details.className = 'student-details';
  appendDetail(details, 'Student name', student.name);
  appendDetail(details, "Father's name", student.father);
  appendDetail(details, "Mother's name", student.mother);
  appendDetail(details, 'Roll number', student.roll);
  appendDetail(details, 'Registration number', student.registration);
  appendDetail(details, 'Class', student.exam);

  const marksHeading = document.createElement('div');
  marksHeading.className = 'marks-heading';
  const marksTitle = document.createElement('strong');
  marksTitle.textContent = 'Subject-wise marks';
  const marksScale = document.createElement('span');
  marksScale.textContent = 'Marks out of 100';
  marksHeading.append(marksTitle, marksScale);

  const table = document.createElement('table');
  table.className = 'marks-table';
  const head = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['Subject', 'Maximum marks', 'Marks obtained'].forEach((label) => {
    const th = document.createElement('th');
    th.textContent = label;
    headRow.append(th);
  });
  head.append(headRow);
  const body = document.createElement('tbody');
  student.marks.forEach((mark, index) => {
    const row = document.createElement('tr');
    [SUBJECTS[index] || `Subject ${index + 1}`, '100', String(mark)].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });
    body.append(row);
  });
  table.append(head, body);

  const summary = document.createElement('div');
  summary.className = 'result-summary';
  [
    ['Total marks', `${total} / ${maximum}`],
    ['Percentage', `${percentage.toFixed(1)}%`],
    ['Grade', gradeFor(percentage)]
  ].forEach(([label, value]) => {
    const item = document.createElement('div');
    item.className = 'summary-item';
    const caption = document.createElement('small');
    caption.textContent = label;
    const content = document.createElement('strong');
    content.textContent = value;
    item.append(caption, content);
    summary.append(item);
  });

  resultCard.replaceChildren(banner, details, marksHeading, table, summary);
  resultArea.hidden = false;
}

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(searchForm);
  const roll = String(formData.get('roll')).trim().toLowerCase();
  const registration = String(formData.get('registration')).trim().toLowerCase();
  const exam = String(formData.get('exam'));
  const student = results.find((entry) =>
    entry.roll.toLowerCase() === roll &&
    entry.registration.toLowerCase() === registration &&
    entry.exam === exam
  );
  if (!student) {
    showMessage(searchMessage, 'No matching result found. Check your details or try the sample record.', false);
    resultArea.hidden = true;
    return;
  }
  showMessage(searchMessage, 'Result found. Your sample record is shown below.', true);
  displayResult(student);
  resultArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#print-result').addEventListener('click', () => {
  document.body.classList.add('printing-result');
  window.print();
  document.body.classList.remove('printing-result');
});

document.querySelector('#close-result').addEventListener('click', () => {
  resultArea.hidden = true;
  document.querySelector('#results').scrollIntoView({ behavior: 'smooth' });
});

function resetAdminForm() {
  adminForm.reset();
  document.querySelector('#admin-id').value = '';
  document.querySelector('#admin-form-title').textContent = 'Add a sample result';
  document.querySelector('#cancel-edit').hidden = true;
  showMessage(adminMessage, '', false);
}

function renderAdminResults() {
  const body = document.querySelector('#admin-results');
  body.replaceChildren();
  document.querySelector('#empty-results').hidden = results.length > 0;
  results.forEach((student) => {
    const row = document.createElement('tr');
    [student.name, student.roll, student.exam].forEach((value) => {
      const cell = document.createElement('td');
      cell.textContent = value;
      row.append(cell);
    });
    const actions = document.createElement('td');
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'table-action';
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => editStudent(student.id));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'table-action delete';
    remove.textContent = 'Delete';
    remove.addEventListener('click', () => deleteStudent(student.id));
    actions.append(edit, remove);
    row.append(actions);
    body.append(row);
  });
}

function renderExamManagement() {
  const list = document.querySelector('#exam-management-list');
  list.replaceChildren();
  exams.forEach((exam) => {
    const chip = document.createElement('span');
    chip.className = 'exam-chip';
    const label = document.createElement('span');
    label.textContent = exam;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.setAttribute('aria-label', `Remove ${exam}`);
    remove.textContent = '×';
    remove.addEventListener('click', () => {
      if (results.some((student) => student.exam === exam)) {
        showMessage(adminMessage, 'That class is used by a result. Edit or delete those results first.', false);
        return;
      }
      exams = exams.filter((value) => value !== exam);
      if (saveData()) {
        renderExamOptions();
        renderExamManagement();
        showMessage(adminMessage, `${exam} removed.`, true);
      }
    });
    chip.append(label, remove);
    list.append(chip);
  });
}

function editStudent(id) {
  const student = results.find((entry) => entry.id === id);
  if (!student) return;
  document.querySelector('#admin-id').value = student.id;
  document.querySelector('#admin-name').value = student.name;
  document.querySelector('#admin-father').value = student.father;
  document.querySelector('#admin-mother').value = student.mother;
  document.querySelector('#admin-roll').value = student.roll;
  document.querySelector('#admin-registration').value = student.registration;
  document.querySelector('#admin-class').value = student.exam;
  document.querySelector('#admin-marks').value = student.marks.join(', ');
  document.querySelector('#admin-form-title').textContent = 'Edit sample result';
  document.querySelector('#cancel-edit').hidden = false;
  document.querySelector('#admin-form').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function deleteStudent(id) {
  const student = results.find((entry) => entry.id === id);
  if (!student || !window.confirm(`Delete the demo result for ${student.name}?`)) return;
  results = results.filter((entry) => entry.id !== id);
  if (saveData()) {
    renderAdminResults();
    showMessage(adminMessage, 'Sample result deleted.', true);
  }
}

adminForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const marks = document.querySelector('#admin-marks').value.split(',').map((value) => Number(value.trim()));
  if (marks.length !== SUBJECTS.length || marks.some((mark) => !Number.isInteger(mark) || mark < 0 || mark > 100)) {
    showMessage(adminMessage, `Enter exactly ${SUBJECTS.length} whole-number marks from 0 to 100.`, false);
    return;
  }
  const id = document.querySelector('#admin-id').value || `demo-${Date.now()}`;
  const record = {
    id,
    name: document.querySelector('#admin-name').value.trim(),
    father: document.querySelector('#admin-father').value.trim(),
    mother: document.querySelector('#admin-mother').value.trim(),
    roll: document.querySelector('#admin-roll').value.trim(),
    registration: document.querySelector('#admin-registration').value.trim(),
    exam: document.querySelector('#admin-class').value,
    marks
  };
  const duplicate = results.some((student) => student.id !== id && (
    student.roll.toLowerCase() === record.roll.toLowerCase() ||
    student.registration.toLowerCase() === record.registration.toLowerCase()
  ));
  if (duplicate) {
    showMessage(adminMessage, 'That roll or registration number is already in use.', false);
    return;
  }
  const existingIndex = results.findIndex((student) => student.id === id);
  if (existingIndex < 0) results.push(record);
  else results[existingIndex] = record;
  if (saveData()) {
    renderAdminResults();
    resetAdminForm();
    showMessage(adminMessage, existingIndex < 0 ? 'Sample result added.' : 'Sample result updated.', true);
  }
});

document.querySelector('#cancel-edit').addEventListener('click', resetAdminForm);

document.querySelector('#exam-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#new-exam');
  const exam = input.value.trim();
  if (exams.some((value) => value.toLowerCase() === exam.toLowerCase())) {
    input.setCustomValidity('This examination class already exists.');
    input.reportValidity();
    input.setCustomValidity('');
    return;
  }
  exams.push(exam);
  if (saveData()) {
    input.value = '';
    renderExamOptions();
    renderExamManagement();
    showMessage(adminMessage, `${exam} added.`, true);
  }
});

const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  document.querySelector('#nav-links').classList.toggle('is-open', open);
});
document.querySelectorAll('#nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    document.querySelector('#nav-links').classList.remove('is-open');
  });
});

window.addEventListener('afterprint', () => document.body.classList.remove('printing-result'));
document.querySelector('#current-year').textContent = new Date().getFullYear();
renderExamOptions();
renderAdminResults();
renderExamManagement();
