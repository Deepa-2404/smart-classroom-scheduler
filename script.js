class SmartScheduler {
    constructor() {
        this.baseUrl = 'http://localhost:3000/api';
        this.currentSection = 'dashboard';

        // Arrays to store demo + newly added data
        this.scheduledClasses = [
            {subject: "Data Structures", room_number: "A101", faculty_name: "Dr. Robert Johnson", batch_name: "CS-2024-A", day: "Monday", time_slot: "9:00-10:00"},
            {subject: "Calculus I", room_number: "A102", faculty_name: "Prof. Sarah Williams", batch_name: "MATH-2024", day: "Monday", time_slot: "10:00-11:00"},
            {subject: "Physics Lab", room_number: "B101", faculty_name: "Dr. Michael Brown", batch_name: "PHYS-2024", day: "Tuesday", time_slot: "14:00-15:00"},
            {subject: "Organic Chemistry", room_number: "C101", faculty_name: "Prof. Jennifer Davis", batch_name: "CHEM-2024", day: "Wednesday", time_slot: "11:00-12:00"},
            {subject: "Circuit Theory", room_number: "A101", faculty_name: "Prof. Emily Wilson", batch_name: "EE-2024", day: "Thursday", time_slot: "9:00-10:00"},
            {subject: "Thermodynamics", room_number: "A201", faculty_name: "Dr. Richard White", batch_name: "ME-2024", day: "Friday", time_slot: "15:00-16:00"}
        ];

        this.demoFaculty = [
            {id: 1, name: "Dr. Robert Johnson - Computer Science"},
            {id: 2, name: "Prof. Sarah Williams - Mathematics"},
            {id: 3, name: "Dr. Michael Brown - Physics"},
            {id: 4, name: "Prof. Jennifer Davis - Chemistry"},
            {id: 5, name: "Dr. David Miller - Biology"},
            {id: 6, name: "Prof. Emily Wilson - Electrical Eng"},
            {id: 7, name: "Dr. Richard White - Mechanical Eng"}
        ];

        this.demoBatches = [
            {id: 1, name: "CS-2024-A (60 students)"},
            {id: 2, name: "CS-2024-B (55 students)"},
            {id: 3, name: "MATH-2024 (45 students)"},
            {id: 4, name: "PHYS-2024 (35 students)"},
            {id: 5, name: "CHEM-2024 (40 students)"},
            {id: 6, name: "EE-2024 (50 students)"},
            {id: 7, name: "ME-2024 (55 students)"}
        ];

        this.demoClassrooms = [
            {id: 1, name: "A101 - Lecture Hall (60 seats)"},
            {id: 2, name: "A102 - Lecture Hall (55 seats)"},
            {id: 3, name: "A103 - Lecture Hall (70 seats)"},
            {id: 4, name: "B101 - Computer Lab (30 seats)"},
            {id: 5, name: "B102 - Physics Lab (25 seats)"},
            {id: 6, name: "C101 - Seminar Room (25 seats)"},
            {id: 7, name: "A201 - Auditorium (90 seats)"}
        ];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadInitialData();
        this.showToast('Smart Classroom Scheduler Initialized', 'success');
    }

    setupEventListeners() {
        // Navigation
        document.getElementById('dashboardBtn').addEventListener('click', () => this.showSection('dashboard'));
        document.getElementById('scheduleBtn').addEventListener('click', () => this.showSection('schedule'));
        document.getElementById('timetableViewBtn').addEventListener('click', () => this.showSection('timetableView'));
        document.getElementById('manageBtn').addEventListener('click', () => this.showSection('manage'));

        // Quick Actions
        document.getElementById('quickSchedule').addEventListener('click', () => this.showSection('schedule'));
        document.getElementById('quickView').addEventListener('click', () => this.showSection('timetableView'));
        document.getElementById('quickManage').addEventListener('click', () => this.showSection('manage'));

        // Schedule Form
        document.getElementById('scheduleForm').addEventListener('submit', (e) => this.handleScheduleSubmit(e));
        document.getElementById('checkAvailability').addEventListener('click', () => this.checkAvailability());
        document.getElementById('classroom').addEventListener('change', () => this.updateCapacity());

        // Timetable
        document.getElementById('viewDay').addEventListener('change', () => this.loadTimetable());
        document.getElementById('viewClassroom').addEventListener('change', () => this.loadTimetable());
        document.getElementById('refreshTimetable').addEventListener('click', () => this.loadTimetable());

        // Management Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Add Forms
        document.getElementById('addClassroomForm').addEventListener('submit', (e) => this.handleAddClassroom(e));
        document.getElementById('addFacultyForm').addEventListener('submit', (e) => this.handleAddFaculty(e));
        document.getElementById('addBatchForm').addEventListener('submit', (e) => this.handleAddBatch(e));
    }

    showSection(section) {
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
        document.getElementById(`${section}Btn`).classList.add('active');
        document.getElementById(`${section}Section`).classList.add('active');
        this.currentSection = section;

        switch(section) {
            case 'dashboard': this.loadDashboardStats(); break;
            case 'schedule': this.loadScheduleDropdowns(); break;
            case 'timetableView': this.loadTimetable(); break;
            case 'manage': this.loadManagementData(); break;
        }
    }

    loadInitialData() {
        this.loadScheduleDropdowns();
        this.loadDashboardStats();
        this.loadClassroomOptions();
    }

    loadDashboardStats() {
        document.getElementById('totalClassrooms').textContent = this.demoClassrooms.length;
        document.getElementById('totalFaculty').textContent = this.demoFaculty.length;
        document.getElementById('scheduledClasses').textContent = this.scheduledClasses.length;
        document.getElementById('todaysClasses').textContent = 3; 
    }

    loadScheduleDropdowns() {
        this.populateDropdown('faculty', this.demoFaculty);
        this.populateDropdown('batch', this.demoBatches);
        this.populateDropdown('classroom', this.demoClassrooms);
    }

    loadClassroomOptions() {
        const select = document.getElementById('viewClassroom');
        select.innerHTML = '<option value="all">All Classrooms</option>';
        this.demoClassrooms.forEach(room => {
            const option = document.createElement('option');
            option.value = room.id;
            option.textContent = room.name;
            select.appendChild(option);
        });
    }

    populateDropdown(elementId, data) {
        const select = document.getElementById(elementId);
        const firstOption = select.options[0];
        select.innerHTML = '';
        if(firstOption) select.appendChild(firstOption);

        data.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = item.name;
            select.appendChild(option);
        });
    }

    updateCapacity() {
        const classroomSelect = document.getElementById('classroom');
        const selectedText = classroomSelect.options[classroomSelect.selectedIndex].text;
        const capacityMatch = selectedText.match(/\((\d+)/);
        document.getElementById('capacity').value = capacityMatch ? capacityMatch[1] : '30';
    }

    // ----- Updated Clash Detection -----
    checkAvailability() {
        const formData = this.getFormData();
        if (!this.validateFormData(formData)) return;

        const { subject, faculty_id, batch_id, classroom_id, day, time_slot } = formData;
        const facultyName = document.getElementById('faculty').selectedOptions[0].text.split(' - ')[0];
        const batchName = document.getElementById('batch').selectedOptions[0].text.split('(')[0].trim();
        const classroomName = document.getElementById('classroom').selectedOptions[0].text.split(' - ')[0];

        const resultsDiv = document.getElementById('clashResults');
        const messagesDiv = document.getElementById('clashMessages');
        const suggestionsDiv = document.getElementById('suggestions');

        resultsDiv.style.display = 'block';
        suggestionsDiv.innerHTML = '';

        const clashes = this.scheduledClasses.filter(cls =>
            cls.day === day && cls.time_slot === time_slot && (
                cls.room_number === classroomName ||
                cls.faculty_name === facultyName ||
                cls.batch_name === batchName
            )
        );

        if (clashes.length === 0) {
            messagesDiv.innerHTML = `
                <div style="color: #27ae60;">
                    <i class="fas fa-check-circle"></i> No clashes detected! Class can be scheduled.
                </div>
            `;
            return true;
        } else {
            messagesDiv.innerHTML = `
                <div style="color: #e74c3c;">
                    <i class="fas fa-exclamation-circle"></i> Clash detected!
                </div>
            `;
            suggestionsDiv.innerHTML = '<p><strong>Conflicting Classes:</strong></p><ul>';
            clashes.forEach(c => {
                let conflictType = [];
                if (c.room_number === classroomName) conflictType.push('Room');
                if (c.faculty_name === facultyName) conflictType.push('Faculty');
                if (c.batch_name === batchName) conflictType.push('Batch');
                suggestionsDiv.innerHTML += `<li>${c.subject} - ${c.batch_name} in ${c.room_number} (${c.time_slot}) [${conflictType.join(', ')}]</li>`;
            });
            suggestionsDiv.innerHTML += '</ul>';
            return false;
        }
    }

    handleScheduleSubmit(e) {
        e.preventDefault();
        const formData = this.getFormData();
        if (!this.validateFormData(formData)) return;

        if (!this.checkAvailability()) return;

        const subject = formData.subject;
        const faculty = document.getElementById('faculty').selectedOptions[0].text.split(' - ')[0];
        const batch = document.getElementById('batch').selectedOptions[0].text.split('(')[0].trim();
        const classroom = document.getElementById('classroom').selectedOptions[0].text.split(' - ')[0];
        const day = formData.day;
        const time_slot = formData.time_slot;

        this.scheduledClasses.push({subject, faculty_name: faculty, batch_name: batch, room_number: classroom, day, time_slot});

        this.showToast('Class scheduled successfully!', 'success');
        document.getElementById('scheduleForm').reset();
        document.getElementById('clashResults').style.display = 'none';

        if(this.currentSection === 'timetableView') this.loadTimetable();

        document.getElementById('scheduledClasses').textContent = this.scheduledClasses.length;
        const selectedDay = document.getElementById('day').value;
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        if(selectedDay === today) {
            const todays = document.getElementById('todaysClasses');
            todays.textContent = parseInt(todays.textContent)+1;
        }
    }

    getFormData() {
        return {
            subject: document.getElementById('subject').value,
            faculty_id: document.getElementById('faculty').value,
            batch_id: document.getElementById('batch').value,
            classroom_id: document.getElementById('classroom').value,
            day: document.getElementById('day').value,
            time_slot: document.getElementById('timeSlot').value
        };
    }

    validateFormData(data) {
        if(!data.subject || !data.faculty_id || !data.batch_id || !data.classroom_id || !data.day || !data.time_slot) {
            this.showToast('Please fill all fields', 'warning');
            return false;
        }
        return true;
    }

    loadTimetable() {
        const dayFilter = document.getElementById('viewDay').value;
        const classroomFilter = document.getElementById('viewClassroom').value;

        const filteredClasses = this.scheduledClasses.filter(cls => {
            const dayMatch = dayFilter === 'all' || cls.day === dayFilter;
            const classMatch = classroomFilter === 'all' || cls.room_number.includes(document.getElementById('viewClassroom').selectedOptions[0].text.split(' - ')[0]);
            return dayMatch && classMatch;
        });

        this.renderTimetable(filteredClasses);
    }

    renderTimetable(data) {
        const timetableDiv = document.getElementById('timetable');
        if(!data.length) { timetableDiv.innerHTML = '<p>No classes scheduled</p>'; return; }

        const timeSlots = ['9:00-10:00','10:00-11:00','11:00-12:00','12:00-13:00','14:00-15:00','15:00-16:00'];
        const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

        let html = '<table class="timetable"><thead><tr><th>Time Slot</th>';
        days.forEach(d => html += `<th>${d}</th>`); html += '</tr></thead><tbody>';

        timeSlots.forEach(slot => {
            html += `<tr><td>${slot}</td>`;
            days.forEach(day => {
                const cls = data.filter(c => c.day === day && c.time_slot === slot);
                html += '<td>'; cls.forEach(c => {
                    html += `<div class="class-card"><strong>${c.subject}</strong><br>${c.room_number}<br>${c.faculty_name}<br>${c.batch_name}</div>`;
                }); html += '</td>';
            }); html += '</tr>';
        });

        html += '</tbody></table>';
        timetableDiv.innerHTML = html;
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}Tab`).classList.add('active');
        this.loadTabData(tabName);
    }

    loadTabData(tabName) {
        let data = [];
        if(tabName === 'classrooms') data = this.demoClassrooms;
        else if(tabName === 'faculty') data = this.demoFaculty;
        else if(tabName === 'batches') data = this.demoBatches;

        this.renderTabData(tabName, data);
    }

    renderTabData(tabName, data) {
        const container = document.getElementById(`${tabName}List`);
        container.innerHTML = '';
        data.forEach(item => {
            const div = document.createElement('div');
            div.className = 'data-item';
            if(tabName==='classrooms') div.innerHTML = `<div><strong>${item.name}</strong></div>`;
            if(tabName==='faculty') div.innerHTML = `<div><strong>${item.name}</strong></div>`;
            if(tabName==='batches') div.innerHTML = `<div><strong>${item.name}</strong></div>`;
            container.appendChild(div);
        });
    }

    handleAddClassroom(e) {
        e.preventDefault();
        const name = document.getElementById('roomNumber').value + ' - ' + document.getElementById('roomType').value + ` (${document.getElementById('roomCapacity').value} seats)`;
        if(!name) return this.showToast('Enter classroom', 'warning');
        this.demoClassrooms.push({id:this.demoClassrooms.length+1, name});
        this.populateDropdown('classroom', this.demoClassrooms);
        this.loadClassroomOptions();
        this.showToast('Classroom added successfully!', 'success');
        document.getElementById('addClassroomForm').reset();
    }

    handleAddFaculty(e) {
        e.preventDefault();
        const name = document.getElementById('facultyName').value;
        if(!name) return this.showToast('Enter faculty name', 'warning');
        this.demoFaculty.push({id:this.demoFaculty.length+1, name});
        this.populateDropdown('faculty', this.demoFaculty);
        this.showToast('Faculty added successfully!', 'success');
        document.getElementById('addFacultyForm').reset();
    }

    handleAddBatch(e) {
        e.preventDefault();
        const name = document.getElementById('batchName').value;
        if(!name) return this.showToast('Enter batch name', 'warning');
        this.demoBatches.push({id:this.demoBatches.length+1, name});
        this.populateDropdown('batch', this.demoBatches);
        this.showToast('Batch added successfully!', 'success');
        document.getElementById('addBatchForm').reset();
    }

    showToast(message, type='info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = 'toast show';
        toast.style.background = type==='success'?'#27ae60': type==='error'?'#e74c3c': type==='warning'?'#f39c12':'#3498db';
        setTimeout(()=>toast.classList.remove('show'), 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.scheduler = new SmartScheduler();
});
