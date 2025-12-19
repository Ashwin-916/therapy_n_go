/* ================= GLOBAL VARIABLES ================= */
let draggedItem = null;
let currentLanguage = "ta";
let currentSchedule = [];
let currentPatientId = null;
let allPatients = [];
let currentWorksheet = null;
let currentAnswers = {};
let selectedRating = 0;

/* ================= DISEASE-SPECIFIC QUESTIONS ================= */
const diseaseQuestions = {
    fever: [
        { question: "What do you use to measure body temperature?", image: "🌡️", options: ["Thermometer", "Stethoscope", "Blood Pressure Cuff", "Syringe"], correct: "Thermometer" },
        { question: "Which liquid helps to reduce fever?", image: "💧", options: ["Water", "Oil", "Salt", "Sugar"], correct: "Water" },
        { question: "What should you do when you have fever?", image: "🛏️", options: ["Play outside", "Rest in bed", "Run fast", "Eat spicy food"], correct: "Rest in bed" },
        { question: "Which fruit is good for fever?", image: "🍊", options: ["Orange", "Mango", "Banana", "Watermelon"], correct: "Orange" },
        { question: "How many hours of sleep helps during fever?", image: "😴", options: ["2 hours", "5 hours", "8 hours", "1 hour"], correct: "8 hours" }
    ],
    cold: [
        { question: "What causes common cold?", image: "🦠", options: ["Virus", "Bacteria", "Fungus", "Dust"], correct: "Virus" },
        { question: "Which drink helps in cold?", image: "☕", options: ["Cold water", "Hot tea", "Ice cream", "Soda"], correct: "Hot tea" },
        { question: "What should you use when sneezing?", image: "🤧", options: ["Tissue", "Hand", "Cloth", "Paper"], correct: "Tissue" },
        { question: "Which vegetable helps fight cold?", image: "🧄", options: ["Garlic", "Potato", "Carrot", "Onion"], correct: "Garlic" },
        { question: "How should you cover your nose during cold?", image: "😷", options: ["Elbow bend", "Hand", "Open", "Cloth"], correct: "Elbow bend" }
    ],
    malaria: [
        { question: "Who spreads malaria?", image: "🦟", options: ["Mosquito", "Bee", "Butterfly", "Fly"], correct: "Mosquito" },
        { question: "When does malaria mosquito bite?", image: "🌙", options: ["Morning", "Evening & Night", "Afternoon", "Midnight only"], correct: "Evening & Night" },
        { question: "What medicine is used for malaria?", image: "💊", options: ["Aspirin", "Quinine", "Antibiotic", "Cough syrup"], correct: "Quinine" },
        { question: "How to prevent malaria?", image: "🧬", options: ["Eat well", "Use mosquito net", "Stay awake", "Clean teeth"], correct: "Use mosquito net" },
        { question: "Which symptom is common in malaria?", image: "🤒", options: ["High fever", "Hair loss", "Skin rash", "Loss of taste"], correct: "High fever" }
    ],
    dengue: [
        { question: "What transmits dengue?", image: "🦟", options: ["Mosquito", "Snake", "Lizard", "Bird"], correct: "Mosquito" },
        { question: "When does dengue mosquito bite?", image: "☀️", options: ["Night", "Day", "Evening", "Midnight"], correct: "Day" },
        { question: "What is dengue fever also called?", image: "🌡️", options: ["Break-bone fever", "Muscle fever", "Bone fever", "Joint fever"], correct: "Break-bone fever" },
        { question: "How to prevent dengue?", image: "🧬", options: ["Vaccination", "Drain stagnant water", "Stay indoors", "Eat fruits"], correct: "Drain stagnant water" },
        { question: "Which is a symptom of dengue?", image: "🤕", options: ["Joint pain", "Hair loss", "Stomach pain", "Ear pain"], correct: "Joint pain" }
    ],
    cough: [
        { question: "What causes cough?", image: "🫁", options: ["Virus", "Dust", "Cold air", "All of above"], correct: "All of above" },
        { question: "Which drink soothes cough?", image: "🍯", options: ["Honey water", "Ice water", "Salt water", "Oil"], correct: "Honey water" },
        { question: "How to prevent cough spread?", image: "😷", options: ["Cover mouth", "Stay home", "Eat fruits", "Sleep more"], correct: "Cover mouth" },
        { question: "Which is good for throat?", image: "🍬", options: ["Lozenges", "Candy", "Chocolate", "Ice"], correct: "Lozenges" },
        { question: "When should you see doctor for cough?", image: "👨‍⚕️", options: ["If persists 3 weeks", "After 1 day", "Never", "Only at night"], correct: "If persists 3 weeks" }
    ]
};

/* ================= TRANSLATIONS ================= */
const translations = {
    // Food
    "Chicken Biryani": { ta: "சிக்கன் பிரியாணி", hi: "चिकन बिरयानी", te: "చికెన్ బిర్యానీ", en: "Chicken Biryani" },
    "Mutton Biryani": { ta: "மட்டன் பிரியாணி", hi: "मटन बिरयानी", te: "మటన్ బిర్యానీ", en: "Mutton Biryani" },
    "Dosa": { ta: "தோசை", hi: "डोसा", te: "దోస", en: "Dosa" },
    "Idli": { ta: "இட்லி", hi: "इडली", te: "ఇడ్లీ", en: "Idli" },
    "Appam": { ta: "ஆப்பம்", hi: "अप्पम", te: "అప్పం", en: "Appam" },
    "Cake": { ta: "கேக்", hi: "केक", te: "కేక్", en: "Cake" },
    "Coffee": { ta: "காபி", hi: "कॉफी", te: "కాఫీ", en: "Coffee" },
    "Fried Rice": { ta: "ஃப்ரைட் ரைஸ்", hi: "फ्राइड राइस", te: "ఫ్రైడ్ రైస్", en: "Fried Rice" },
    "Juice": { ta: "ஜூஸ்", hi: "जूस", te: "జ్యూస్", en: "Juice" },
    "Parotta": { ta: "பரோட்டா", hi: "परोट्टा", te: "పరోటా", en: "Parotta" },
    "Poori": { ta: "பூரி", hi: "पूरी", te: "పూరి", en: "Poori" },
    "Tea": { ta: "தேநீர்", hi: "चाय", te: "టీ", en: "Tea" },
    "Rice": { ta: "சாதம्", hi: "चावल", te: "అన్నం", en: "Rice" },
    
    // Vehicles
    "Accident": { ta: "விபத்து", hi: "दुर्घटना", te: "ప్రమాదం", en: "Accident" },
    "Brake": { ta: "பிரேக்", hi: "ब्रेक", te: "బ్రేక్", en: "Brake" },
    "Clutch": { ta: "கிளட்ச்", hi: "क्लच", te: "క్లచ్", en: "Clutch" },
    "Accelerator": { ta: "ஆக்ஸிலரேட்டர்", hi: "एक्सेलरेटर", te: "యాక్సిలరేటర్", en: "Accelerator" },
    "Green Signal": { ta: "பச்சை சிக்னல்", hi: "हरी बत्ती", te: "పచ్చ సిగ్నల్", en: "Green Signal" },
    "Fire": { ta: "தீ", hi: "आग", te: "అగ్ని", en: "Fire" },
    "Collision": { ta: "மோதல்", hi: "टक्कर", te: "ఢీకొట్టు", en: "Collision" },
    
    // Sports
    "Badminton": { ta: "பாட்மிண்டன்", hi: "बैडमिंटन", te: "బ్యాడ్మింటన్", en: "Badminton" },
    "Baseball Bat": { ta: "பேஸ்பால் பேட்", hi: "बेसबॉल बैट", te: "బేస్‌బాల్ బ్యాట్", en: "Baseball Bat" },
    "Cricket Pads": { ta: "கிரிக்கெட் பேட்ஸ்", hi: "क्रिकेट पैड्स", te: "క్రికెట్ ప్యాడ్స్", en: "Cricket Pads" },
    "Boxing": { ta: "பாக்சிங்", hi: "मुक्केबाज़ी", te: "బాక్సింగ్", en: "Boxing" },
    "Cricket": { ta: "கிரிக்கெட்", hi: "क्रिकेट", te: "క్రికెట్", en: "Cricket" },
    "Football": { ta: "கால்பந்து", hi: "फुटबॉल", te: "ఫుట్‌బాల్", en: "Football" },
    "Handball Court": { ta: "ஹேண்ட்பால் கோர்ட்", hi: "हैंडबॉल कोर्ट", te: "హ్యాండ్‌బాల్ కోర్ట్", en: "Handball Court" },
    "Ice Hockey": { ta: "ஐஸ் ஹாக்கி", hi: "आइस हॉकी", te: "ఐస్ హాకీ", en: "Ice Hockey" },
    "Medal": { ta: "பதக்கம்", hi: "पदक", te: "పతకం", en: "Medal" },
    "Table Tennis": { ta: "டேபிள் டென்னிஸ்", hi: "टेबल टेनिस", te: "టేబుల్ టెన్నిస్", en: "Table Tennis" },
    
    // Emotions
    "Angry": { ta: "கோபம்", hi: "गुस्सा", te: "కోపం", en: "Angry" },
    "Confused": { ta: "குழப்பம்", hi: "उलझन", te: "అయోమయం", en: "Confused" },
    "Bored": { ta: "சலிப்பு", hi: "ऊब", te: "విసుగు", en: "Bored" },
    "Fear": { ta: "பயம்", hi: "डर", te: "భయం", en: "Fear" },
    "Fright": { ta: "அதிர்ச்சி", hi: "घबराहट", te: "భయం", en: "Fright" },
    "Proud": { ta: "பெருமை", hi: "गर्व", te: "గర్వం", en: "Proud" },
    "Satisfied": { ta: "திருப்தி", hi: "संतुष्टि", te: "సంతృప్తి", en: "Satisfied" },
    "Surprised": { ta: "ஆச்சரியம்", hi: "आश्चर्य", te: "ఆశ్చర్యం", en: "Surprised" },
    "Worried": { ta: "கவலை", hi: "चिंता", te: "ఆందోళన", en: "Worried" },
    
    // Time
    "24 Hours": { ta: "24 மணி நேரம்", hi: "24 घंटे", te: "24 గంటలు", en: "24 Hours" },
    "Again": { ta: "மீண்டும்", hi: "फिर से", te: "మళ్లీ", en: "Again" },
    "Alarm": { ta: "அலாரம்", hi: "अलार्म", te: "అలారం", en: "Alarm" },
    "Calendar": { ta: "நாட்காட்டி", hi: "कैलेंडर", te: "క్యాలెండర్", en: "Calendar" },
    "Dawn": { ta: "விடியல்", hi: "भोर", te: "ఉషోదయం", en: "Dawn" },
    "Daytime": { ta: "பகல்", hi: "दिन", te: "పగలు", en: "Daytime" },
    "Eleven O Clock": { ta: "11 மணி", hi: "11 बजे", te: "11 గంటలు", en: "Eleven O Clock" },
    "Getting Dark": { ta: "இருள் ஆகிறது", hi: "अंधेरा हो रहा है", te: "చీకటి అవుతోంది", en: "Getting Dark" },
    "January": { ta: "ஜனவரி", hi: "जनवरी", te: "జనవరి", en: "January" },
    "Night": { ta: "இரவு", hi: "रात", te: "రాత్రి", en: "Night" },
    "Moon": { ta: "நிலா", hi: "चाँद", te: "చంద్రుడు", en: "Moon" },
    
    // Activities
    "Brush Teeth": { ta: "பல் துலக்கு", hi: "दांत साफ करें", te: "దంతాలు శుభ్రం చేయండి", en: "Brush Teeth" },
    "Play": { ta: "விளையாடு", hi: "खेलो", te: "ఆడుకో", en: "Play" },
    "Sleep": { ta: "தூங்கு", hi: "सोना", te: "నిద్రించు", en: "Sleep" },
    "Wake Up": { ta: "எழுந்திரு", hi: "जागना", te: "నిద్ర లేవు", en: "Wake Up" },
    "Breakfast": { ta: "காலை உணவு", hi: "नाश्ता", te: "అల్పాహారం", en: "Breakfast" },
    "Lunch": { ta: "மதிய உணவு", hi: "दोपहर का खाना", te: "భోజనం", en: "Lunch" },
    "Dinner": { ta: "இரவு உணவு", hi: "रात का खाना", te: "రాత్రి భోజనం", en: "Dinner" },
    "Exercise": { ta: "உடற்பயிற்சி", hi: "व्यायाम", te: "వ్యాయామం", en: "Exercise" },
    "Study": { ta: "படிப்பு", hi: "पढ़ाई", te: "చదువు", en: "Study" },
    "Bath": { ta: "குளியல்", hi: "नहाना", te: "స్నానం", en: "Bath" }
};

/* ================= AAC DATA WITH IMAGE PATHS ================= */
const aacData = {
    food: [
        { text: "Chicken Biryani", img: "./images/food/chicken_biryani.jpg" },
        { text: "Mutton Biryani", img: "./images/food/mutton_biryani.jpg" },
        { text: "Dosa", img: "./images/food/dosa.jpg" },
        { text: "Idli", img: "./images/food/idly.png" },
        { text: "Appam", img: "./images/food/appam.png" },
        { text: "Cake", img: "./images/food/cake.png" },
        { text: "Coffee", img: "./images/food/coffee.jpg" },
        { text: "Fried Rice", img: "./images/food/fried_rice.png" },
        { text: "Juice", img: "./images/food/juice.png" },
        { text: "Parotta", img: "./images/food/parotta.jpg" },
        { text: "Poori", img: "./images/food/poori.png" },
        { text: "Tea", img: "./images/food/tea.png" },
        { text: "Rice", img: "./images/food/white_rice.png" }
    ],
    vehicles: [
        { text: "Accident", img: "./images/vehicles/accident.png" },
        { text: "Brake", img: "./images/vehicles/brake.png" },
        { text: "Clutch", img: "./images/vehicles/clutch.png" },
        { text: "Accelerator", img: "./images/vehicles/gas_pedal.png" },
        { text: "Green Signal", img: "./images/vehicles/green_light.png" },
        { text: "Fire", img: "./images/vehicles/fire.png" },
        { text: "Collision", img: "./images/vehicles/knock_down.png" }
    ],
    sports: [
        { text: "Badminton", img: "./images/sports/badminton.jpg" },
        { text: "Baseball Bat", img: "./images/sports/baseball_bat.png" },
        { text: "Cricket Pads", img: "./images/sports/beach_pads.png" },
        { text: "Boxing", img: "./images/sports/boxing.png" },
        { text: "Cricket", img: "./images/sports/cricket.png" },
        { text: "Football", img: "./images/sports/football.png" },
        { text: "Handball Court", img: "./images/sports/handball_court.png" },
        { text: "Ice Hockey", img: "./images/sports/ice_hockey_player.png" },
        { text: "Medal", img: "./images/sports/medal.png" },
        { text: "Table Tennis", img: "./images/sports/paddle.png" }
    ],
    emotions: [
        { text: "Angry", img: "./images/emotions/angry.jpg" },
        { text: "Confused", img: "./images/emotions/confused.png" },
        { text: "Bored", img: "./images/emotions/boring.png" },
        { text: "Fear", img: "./images/emotions/fear.png" },
        { text: "Fright", img: "./images/emotions/fright.png" },
        { text: "Proud", img: "./images/emotions/proud.png" },
        { text: "Satisfied", img: "./images/emotions/saturated.png" },
        { text: "Surprised", img: "./images/emotions/surprise.png" },
        { text: "Worried", img: "./images/emotions/worry.png" }
    ],
    time: [
        { text: "24 Hours", img: "./images/time/24h.png" },
        { text: "Again", img: "./images/time/again.png" },
        { text: "Alarm", img: "./images/time/alarm_clock.png" },
        { text: "Calendar", img: "./images/time/calendar.png" },
        { text: "Dawn", img: "./images/time/dawn.png" },
        { text: "Daytime", img: "./images/time/daytime.png" },
        { text: "Eleven O Clock", img: "./images/time/eleven.png" },
        { text: "Getting Dark", img: "./images/time/get_dark.png" },
        { text: "January", img: "./images/time/january.png" },
        { text: "Night", img: "./images/time/nighttime.png" },
        { text: "Moon", img: "./images/time/moon.png" }
    ],
    activities: [
        { text: "Brush Teeth", img: "./images/activities/brush_teeth.jpg" },
        { text: "Play", img: "./images/activities/play.png" },
        { text: "Sleep", img: "./images/activities/sleep.jpg" },
        { text: "Wake Up", img: "./images/activities/wake_up.png" },
        { text: "Breakfast", img: "./images/activities/breakfast.png" },
        { text: "Lunch", img: "./images/activities/lunch.jpeg" },
        { text: "Dinner", img: "./images/activities/dinner.jpeg" },
        { text: "Exercise", img: "./images/activities/exercise.jpeg" },
        { text: "Study", img: "./images/activities/study.jpg" },
        { text: "Bath", img: "./images/activities/bath.jpeg" }
    ]
};

/* ================= INITIALIZATION ================= */
window.onload = function() {
    loadAllPatients();
};

/* ================= LOGIN & LOGOUT ================= */
function login() {
    const role = document.getElementById("role").value;
    if (!role) {
        alert("Please select a role");
        return;
    }
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById(role + "Panel").classList.remove("hidden");
    
    if (role === "therapist") {
        loadAllPatients();
        displayPatients();
    }
}

function logout() {
    location.reload();
}

/* ================= TAB MANAGEMENT ================= */
function showTherapistTab(tab) {
    const tabs = document.querySelectorAll('#therapistPanel .tabs .tab');
    tabs.forEach(t => t.classList.remove('active'));
    
    document.getElementById("patientsTab").classList.add("hidden");
    document.getElementById("aacTab").classList.add("hidden");
    document.getElementById("scheduleTab").classList.add("hidden");
    document.getElementById("worksheetsTab").classList.add("hidden");
    
    if (tab === "patients") {
        document.getElementById("patientsTab").classList.remove("hidden");
        tabs[0].classList.add('active');
        displayPatients();
    } else if (tab === "aac") {
        document.getElementById("aacTab").classList.remove("hidden");
        tabs[1].classList.add('active');
        populatePatientDropdowns();
    } else if (tab === "schedule") {
        document.getElementById("scheduleTab").classList.remove("hidden");
        tabs[2].classList.add('active');
        populatePatientDropdowns();
    } else if (tab === "worksheets") {
        document.getElementById("worksheetsTab").classList.remove("hidden");
        tabs[3].classList.add('active');
        populatePatientDropdowns();
    }
}

function showUserTab(tab) {
    const tabs = document.querySelectorAll('#userPanel .tabs .tab');
    tabs.forEach(t => t.classList.remove('active'));
    
    document.getElementById("userBoardTab").classList.add("hidden");
    document.getElementById("userScheduleTab").classList.add("hidden");
    document.getElementById("userWorksheetTab").classList.add("hidden");
    
    if (tab === "board") {
        document.getElementById("userBoardTab").classList.remove("hidden");
        tabs[0].classList.add('active');
    } else if (tab === "schedule") {
        document.getElementById("userScheduleTab").classList.remove("hidden");
        tabs[1].classList.add('active');
    } else if (tab === "worksheet") {
        document.getElementById("userWorksheetTab").classList.remove("hidden");
        tabs[2].classList.add('active');
    }
}

/* ================= PATIENT MANAGEMENT ================= */
function loadAllPatients() {
    const stored = localStorage.getItem('allPatients');
    if (stored) {
        try {
            allPatients = JSON.parse(stored);
        } catch (e) {
            allPatients = [];
        }
    }
}

function addPatient() {
    const name = document.getElementById("patientName").value.trim();
    const disease = document.getElementById("patientDisease").value.trim().toLowerCase();
    const notes = document.getElementById("patientNotes").value.trim();

    if (!name || !disease) {
        alert("Please enter patient name and disease");
        return;
    }

    const patient = {
        id: "AAC-" + Math.floor(100000 + Math.random() * 900000),
        name,
        disease,
        notes
    };

    fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patient)
    })
    .then(res => res.json())
    .then(() => {
        alert("Patient added successfully");
        loadAllPatientsFromBackend();
    });
}



function addPatient() {
    const name = document.getElementById("patientName").value.trim();
    const disease = document.getElementById("patientDisease").value.trim().toLowerCase();
    const notes = document.getElementById("patientNotes").value.trim();
    
    if (!name || !disease) {
        alert("Please enter patient name and disease/condition");
        return;
    }
    
    const validDiseases = ['fever', 'cold', 'malaria', 'dengue', 'cough'];
    let foundDisease = false;
    for (let d of validDiseases) {
        if (disease.includes(d)) {
            foundDisease = true;
            break;
        }
    }
    
    if (!foundDisease) {
        alert("Please use a valid disease: fever, cold, malaria, dengue, or cough");
        return;
    }
    
    const patient = {
        id: "AAC-" + Math.floor(100000 + Math.random() * 900000),
        name: name,
        disease: disease,
        notes: notes,
        dateAdded: new Date().toLocaleDateString(),
        boards: [],
        schedules: [],
        worksheets: []
    };
    
    allPatients.push(patient);
    saveAllPatients();
    
    document.getElementById("patientName").value = "";
    document.getElementById("patientDisease").value = "";
    document.getElementById("patientNotes").value = "";
    
    displayPatients();
    alert("Patient added successfully! ID: " + patient.id);
}

function displayPatients(searchTerm = "") {
    const container = document.getElementById("patientsList");
    container.innerHTML = "";
    
    const filteredPatients = allPatients.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.disease.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (filteredPatients.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No patients found</p>';
        return;
    }
    
    filteredPatients.forEach(patient => {
        const div = document.createElement("div");
        div.className = "patient-card";
        div.onclick = () => openPatientModal(patient.id);
        div.innerHTML = `
            <div class="patient-header">
                <h3 class="patient-name">${patient.name}</h3>
                <span class="patient-id">${patient.id}</span>
            </div>
            <div class="patient-disease">📋 ${patient.disease}</div>
            <div class="patient-date">Added: ${patient.dateAdded}</div>
        `;
        container.appendChild(div);
    });
}

function searchPatients() {
    const searchTerm = document.getElementById("searchPatient").value;
    displayPatients(searchTerm);
}

function populatePatientDropdowns() {
    const aacSelect = document.getElementById("aacPatientSelect");
    const scheduleSelect = document.getElementById("schedulePatientSelect");
    const worksheetSelect = document.getElementById("worksheetPatientSelect");
    
    if (aacSelect) aacSelect.innerHTML = '<option value="">Select Patient</option>';
    if (scheduleSelect) scheduleSelect.innerHTML = '<option value="">Select Patient</option>';
    if (worksheetSelect) worksheetSelect.innerHTML = '<option value="">Select Patient</option>';
    
    allPatients.forEach(patient => {
        if (aacSelect) {
            const option1 = document.createElement("option");
            option1.value = patient.id;
            option1.textContent = `${patient.name} (${patient.id})`;
            aacSelect.appendChild(option1);
        }
        
        if (scheduleSelect) {
            const option2 = document.createElement("option");
            option2.value = patient.id;
            option2.textContent = `${patient.name} (${patient.id})`;
            scheduleSelect.appendChild(option2);
        }
        
        if (worksheetSelect) {
            const option3 = document.createElement("option");
            option3.value = patient.id;
            option3.textContent = `${patient.name} (${patient.id})`;
            worksheetSelect.appendChild(option3);
        }
    });
}

function updateUniqueIdForPatient() {
    const patientId = document.getElementById("aacPatientSelect").value;
    const patient = allPatients.find(p => p.id === patientId);
    
    if (patient) {
        document.getElementById("uniqueId").value = patient.id;
        document.getElementById("aacPatientInfo").textContent = `Patient: ${patient.name} | Disease: ${patient.disease}`;
        currentPatientId = patient.id;
    } else {
        document.getElementById("uniqueId").value = "";
        document.getElementById("aacPatientInfo").textContent = "";
        currentPatientId = null;
    }
}

function updateScheduleIdForPatient() {
    const patientId = document.getElementById("schedulePatientSelect").value;
    const patient = allPatients.find(p => p.id === patientId);
    
    if (patient) {
        document.getElementById("schedulePatientInfo").textContent = `Patient: ${patient.name} | Disease: ${patient.disease}`;
        currentPatientId = patient.id;
    } else {
        document.getElementById("schedulePatientInfo").textContent = "";
        currentPatientId = null;
    }
}

function openPatientModal(patientId) {
    const patient = allPatients.find(p => p.id === patientId);
    if (!patient) return;
    
    currentPatientId = patientId;
    
    document.getElementById("modalPatientName").textContent = patient.name;
    document.getElementById("modalPatientDetails").innerHTML = `
        <p><strong>ID:</strong> ${patient.id}</p>
        <p><strong>Disease/Condition:</strong> ${patient.disease}</p>
        <p><strong>Date Added:</strong> ${patient.dateAdded}</p>
        ${patient.notes ? `<p><strong>Notes:</strong> ${patient.notes}</p>` : ''}
    `;
    
    const boardsHtml = [];
    if (localStorage.getItem(patient.id)) {
        boardsHtml.push(`<div class="board-item">✅ AAC Board Created</div>`);
    }
    if (localStorage.getItem(`schedule_${patient.id}`)) {
        boardsHtml.push(`<div class="board-item">✅ Visual Schedule Created</div>`);
    }
    if (localStorage.getItem(`worksheet_${patient.id}`)) {
        boardsHtml.push(`<div class="board-item">✅ Worksheet Created</div>`);
    }
    
    document.getElementById("modalPatientBoards").innerHTML = 
        boardsHtml.length > 0 ? boardsHtml.join('') : '<p style="color: var(--text-secondary);">No boards or worksheets created yet</p>';
    
    document.getElementById("patientModal").classList.remove("hidden");
}

function closePatientModal() {
    document.getElementById("patientModal").classList.add("hidden");
    currentPatientId = null;
}

function editPatient() {
    const patient = allPatients.find(p => p.id === currentPatientId);
    if (!patient) return;
    
    const newName = prompt("Edit Patient Name:", patient.name);
    if (newName && newName.trim()) {
        patient.name = newName.trim();
    }
    
    const newDisease = prompt("Edit Disease/Condition:", patient.disease);
    if (newDisease && newDisease.trim()) {
        patient.disease = newDisease.trim();
    }
    
    const newNotes = prompt("Edit Notes:", patient.notes);
    if (newNotes !== null) {
        patient.notes = newNotes.trim();
    }
    
    saveAllPatients();
    displayPatients();
    openPatientModal(currentPatientId);
}

function deletePatient() {
    if (!confirm("Are you sure you want to delete this patient?")) {
        return;
    }
    
    localStorage.removeItem(currentPatientId);
    localStorage.removeItem(`schedule_${currentPatientId}`);
    localStorage.removeItem(`worksheet_${currentPatientId}`);
    
    allPatients = allPatients.filter(p => p.id !== currentPatientId);
    saveAllPatients();
    
    closePatientModal();
    displayPatients();
    alert("Patient deleted successfully");
}

/* ================= AAC BOARD ================= */
function loadCategory() {
    const cat = document.getElementById("categorySelect").value;
    const container = document.getElementById("symbols");
    container.innerHTML = "";
    
    if (!cat || cat === "") {
        return;
    }
    
    const categoryData = aacData[cat];
    if (!categoryData) return;
    
    categoryData.forEach(item => {
        const div = document.createElement("div");
        div.className = "image-card";
        div.draggable = true;
        div.innerHTML = `
            <img src="${item.img}" alt="${item.text}">
            <p>${item.text}</p>
        `;
        
        div.addEventListener('dragstart', function(e) {
            draggedItem = item;
            e.dataTransfer.effectAllowed = "copy";
        });
        
        div.addEventListener('dragend', function(e) {
            draggedItem = null;
        });
        
        div.addEventListener('click', function() {
            addToBoard(item);
        });
        
        container.appendChild(div);
    });
}

function addToBoard(item) {
    const board = document.getElementById("aacBoard");
    if (!board) return;
    
    const div = document.createElement("div");
    div.className = "image-card";
    div.innerHTML = `
        <img src="${item.img}" alt="${item.text}">
        <p>${item.text}</p>
        <button class="delete-btn" onclick="this.parentElement.remove()" style="margin-top: 8px;">❌</button>
    `;
    board.appendChild(div);
}

const board = document.getElementById("aacBoard");
if (board) {
    board.addEventListener('dragover', (e) => {
        e.preventDefault();
        board.classList.add('drag-over');
    });
    board.addEventListener('dragleave', () => {
        board.classList.remove('drag-over');
    });
    board.addEventListener('drop', (e) => {
        e.preventDefault();
        board.classList.remove('drag-over');
        if (draggedItem) {
            addToBoard(draggedItem);
            draggedItem = null;
        }
    });
}

function publishBoard() {
    const id = document.getElementById("uniqueId").value;
    currentLanguage = document.getElementById("therapistLanguage").value;
    
    if (!id) {
        alert("Please select a patient first");
        return;
    }
    
    const board = document.getElementById("aacBoard");
    const cards = [];
    board.querySelectorAll(".image-card").forEach(c => {
        const text = c.querySelector("p").innerText;
        const img = c.querySelector("img").src;
        cards.push({ text, img });
    });
    
    if (cards.length === 0) {
        alert("Please add some cards to the board first");
        return;
    }
    
    localStorage.setItem(id, JSON.stringify({ cards, lang: currentLanguage }));
    alert("AAC Board Published Successfully! 🎉");
    board.innerHTML = "";
    document.getElementById("categorySelect").value = "";
    document.getElementById("symbols").innerHTML = "";
}

/* ================= VISUAL SCHEDULE ================= */
function loadScheduleCategory() {
    const cat = document.getElementById("scheduleCategory").value;
    const container = document.getElementById("scheduleSymbols");
    container.innerHTML = "";
    
    if (!cat || cat === "") {
        return;
    }
    
    const categoryData = aacData[cat];
    if (!categoryData) return;
    
    categoryData.forEach(item => {
        const div = document.createElement("div");
        div.className = "image-card";
        div.innerHTML = `
            <img src="${item.img}" alt="${item.text}">
            <p>${item.text}</p>
        `;
        
        div.addEventListener('click', function() {
            addToSchedule(item);
        });
        
        container.appendChild(div);
    });
}

function addToSchedule(item) {
    const scheduleItem = {
        text: item.text,
        img: item.img,
        id: Date.now(),
        time: ""
    };
    
    currentSchedule.push(scheduleItem);
    renderSchedule();
}

function renderSchedule() {
    const timeline = document.getElementById("scheduleTimeline");
    timeline.innerHTML = "";
    
    currentSchedule.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "schedule-item";
        div.innerHTML = `
            <span class="schedule-order">${index + 1}</span>
            <img src="${item.img}" alt="${item.text}">
            <span class="schedule-text">${item.text}</span>
            <input type="time" value="${item.time}" onchange="updateScheduleTime(${item.id}, this.value)">
            <button class="delete-btn" onclick="removeFromSchedule(${item.id})">🗑️</button>
        `;
        timeline.appendChild(div);
    });
}

function updateScheduleTime(id, time) {
    const item = currentSchedule.find(s => s.id === id);
    if (item) {
        item.time = time;
    }
}

function removeFromSchedule(id) {
    currentSchedule = currentSchedule.filter(item => item.id !== id);
    renderSchedule();
}

function saveSchedule() {
    const scheduleName = document.getElementById("scheduleName").value;
    currentLanguage = document.getElementById("therapistLanguage").value;
    
    if (!currentPatientId) {
        alert("Please select a patient first");
        return;
    }
    
    if (!scheduleName) {
        alert("Please enter a schedule name");
        return;
    }
    
    if (currentSchedule.length === 0) {
        alert("Please add activities to the schedule");
        return;
    }
    
    const scheduleData = {
        id: currentPatientId,
        name: scheduleName,
        items: currentSchedule,
        lang: currentLanguage
    };
    
    localStorage.setItem(`schedule_${currentPatientId}`, JSON.stringify(scheduleData));
    alert("Schedule Saved Successfully! 🎉");
    
    currentSchedule = [];
    document.getElementById("scheduleName").value = "";
    document.getElementById("scheduleTimeline").innerHTML = "";
    document.getElementById("scheduleCategory").value = "";
    document.getElementById("scheduleSymbols").innerHTML = "";
}

/* ================= WORKSHEET FUNCTIONS ================= */
function onWorksheetPatientChange() {
    const patientId = document.getElementById("worksheetPatientSelect").value;
    const patient = allPatients.find(p => p.id === patientId);
    
    if (patient) {
        document.getElementById("worksheetPatientInfo").textContent = `Patient: ${patient.name} | Disease: ${patient.disease}`;
        currentPatientId = patient.id;
        renderWorksheetForm(patient.disease);
    } else {
        document.getElementById("worksheetPatientInfo").textContent = "";
        document.getElementById("worksheetFormContainer").innerHTML = "";
        currentPatientId = null;
    }
}

function renderWorksheetForm(disease) {
    const container = document.getElementById("worksheetFormContainer");
    const diseaseType = disease.toLowerCase();
    
    let matchedDisease = null;
    for (let key in diseaseQuestions) {
        if (diseaseType.includes(key)) {
            matchedDisease = key;
            break;
        }
    }
    
    if (!matchedDisease) {
        container.innerHTML = `<p style="color: var(--text-secondary);">No worksheet available for this disease. Supported: fever, cold, malaria, dengue, cough</p>`;
        return;
    }
    
    const questions = diseaseQuestions[matchedDisease];
    currentAnswers = {};
    
    let html = `
        <h4>Disease: ${disease} (${questions.length} Questions)</h4>
        <div class="worksheet-container">
    `;
    
    questions.forEach((q, idx) => {
        html += `
            <div class="question-card">
                <span class="question-number">${idx + 1}</span>
                <div class="question-text">${q.question}</div>
                <div style="font-size: 60px; text-align: center; margin: 16px 0;">${q.image}</div>
                <div class="options-container">
                    ${q.options.map((opt, optIdx) => `
                        <button class="option-btn" onclick="selectOption(${idx}, '${opt}', '${q.correct}')">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    html += `
        </div>
        <button onclick="submitWorksheet('${matchedDisease}', ${questions.length})" class="button-secondary" style="margin-top: 24px;">
            ✅ Submit Worksheet
        </button>
    `;
    
    container.innerHTML = html;
}

function selectOption(questionIdx, option, correct) {
    currentAnswers[questionIdx] = option;
    
    const cards = document.querySelectorAll(".question-card");
    if (cards[questionIdx]) {
        const buttons = cards[questionIdx].querySelectorAll(".option-btn");
        buttons.forEach(btn => {
            btn.classList.remove("selected");
            if (btn.textContent.trim() === option) {
                btn.classList.add("selected");
            }
        });
    }
}

function submitWorksheet(diseaseType, totalQuestions) {
    if (Object.keys(currentAnswers).length < totalQuestions) {
        alert("Please answer all questions before submitting");
        return;
    }
    
    const questions = diseaseQuestions[diseaseType];
    let correctCount = 0;
    
    questions.forEach((q, idx) => {
        if (currentAnswers[idx] === q.correct) {
            correctCount++;
        }
    });
    
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    showWorksheetResult(percentage, correctCount, totalQuestions);
}

function showWorksheetResult(percentage, correctCount, totalQuestions) {
    const container = document.getElementById("worksheetFormContainer");
    const isCured = percentage >= 85;
    selectedRating = 0;
    
    const html = `
        <div class="score-display">
            <h3>📊 Worksheet Results</h3>
            <div class="score-value">${percentage}%</div>
            <div class="score-message">
                Correct Answers: ${correctCount} / ${totalQuestions}
            </div>
            <span class="status-badge ${isCured ? 'cured' : 'progress'}">
                ${isCured ? '✅ CURED - Recovery Confirmed!' : '⚠️ NEEDS IMPROVEMENT'}
            </span>
        </div>
        
        ${!isCured ? `
            <p style="text-align: center; color: var(--text-secondary); margin: 16px 0;">
                Score above 85% for full recovery status. Keep practicing!
            </p>
        ` : ''}
        
        <div class="feedback-form">
            <h4>📝 Patient Feedback</h4>
            
            <div class="feedback-field">
                <label class="feedback-label">How did you feel about this worksheet?</label>
                <div class="rating-stars" id="ratingStars">
                    <span class="star" onclick="selectRating(1)">⭐</span>
                    <span class="star" onclick="selectRating(2)">⭐</span>
                    <span class="star" onclick="selectRating(3)">⭐</span>
                    <span class="star" onclick="selectRating(4)">⭐</span>
                    <span class="star" onclick="selectRating(5)">⭐</span>
                </div>
            </div>
            
            <div class="feedback-field">
                <label class="feedback-label">Any comments or suggestions?</label>
                <textarea id="feedbackText" placeholder="Share your thoughts..." rows="4"></textarea>
            </div>
            
            <button onclick="submitFeedback(${percentage}, ${correctCount}, ${totalQuestions})" class="button-success">
                💾 Save Feedback & Results
            </button>
        </div>
    `;
    
    container.innerHTML = html;
}

function selectRating(rating) {
    selectedRating = rating;
    const stars = document.querySelectorAll(".rating-stars .star");
    stars.forEach((star, idx) => {
        if (idx < rating) {
            star.classList.add("selected");
        } else {
            star.classList.remove("selected");
        }
    });
}

function submitFeedback(score, correctCount, totalQuestions) {
    const feedbackText = document.getElementById("feedbackText").value.trim();
    
    if (!selectedRating) {
        alert("Please rate your experience");
        return;
    }
    
    if (!feedbackText) {
        alert("Please share your comments");
        return;
    }
    
    const worksheetData = {
        patientId: currentPatientId,
        date: new Date().toLocaleString(),
        score: score,
        correctCount: correctCount,
        totalQuestions: totalQuestions,
        rating: selectedRating,
        feedback: feedbackText
    };
    
    let allResults = JSON.parse(localStorage.getItem(`worksheet_${currentPatientId}`) || '[]');
    allResults.push(worksheetData);
    localStorage.setItem(`worksheet_${currentPatientId}`, JSON.stringify(allResults));
    
    alert(`Feedback saved! Score: ${score}% - Rating: ${'⭐'.repeat(selectedRating)}`);
    
    currentAnswers = {};
    selectedRating = 0;
    document.getElementById("worksheetFormContainer").innerHTML = `<p style="text-align: center; color: var(--text-secondary);">Worksheet completed. Select another patient to create a new worksheet.</p>`;
}

/* ================= USER FUNCTIONS ================= */
function loadUserBoard() {
    const id = document.getElementById("userIdInput").value.trim();
    if (!id) {
        alert("Please enter your patient ID");
        return;
    }
    
    const data = localStorage.getItem(id);
    
    if (!data) {
        alert("Invalid ID or Board not found");
        return;
    }
    
    try {
        const parsed = JSON.parse(data);
        currentLanguage = parsed.lang || "ta";
        document.getElementById("userLanguage").value = currentLanguage;
        
        const container = document.getElementById("userCards");
        container.innerHTML = "";
        
        parsed.cards.forEach(item => {
            const div = document.createElement("div");
            div.className = "image-card";
            div.innerHTML = `
                <img src="${item.img}" alt="${item.text}">
                <p>${translations[item.text]?.[currentLanguage] || item.text}</p>
            `;
            div.onclick = () => speak(item.text);
            container.appendChild(div);
        });
    } catch (e) {
        alert("Error loading board. Invalid ID or corrupted data.");
    }
}

function loadSchedule() {
    const id = document.getElementById("userIdInput").value.trim();
    if (!id) {
        alert("Please enter your patient ID");
        return;
    }
    
    const scheduleData = localStorage.getItem(`schedule_${id}`);
    
    if (!scheduleData) {
        alert("No schedule found for this ID");
        return;
    }
    
    try {
        const parsed = JSON.parse(scheduleData);
        currentLanguage = parsed.lang || "ta";
        document.getElementById("userLanguage").value = currentLanguage;
        
        const container = document.getElementById("userSchedule");
        container.innerHTML = "";
        
        parsed.items.forEach((item, index) => {
            const div = document.createElement("div");
            div.className = "schedule-item";
            div.innerHTML = `
                <span class="schedule-order">${index + 1}</span>
                <img src="${item.img}" alt="${item.text}">
                <div style="flex: 1;">
                    <div class="schedule-text">${translations[item.text]?.[currentLanguage] || item.text}</div>
                    ${item.time ? `<div class="schedule-time">⏰ ${item.time}</div>` : ''}
                </div>
            `;
            div.onclick = () => speak(item.text);
            container.appendChild(div);
        });
        
        document.getElementById("playScheduleBtn").classList.remove("hidden");
        window.currentUserSchedule = parsed.items;
    } catch (e) {
        alert("Error loading schedule. Invalid ID or corrupted data.");
    }
}

function loadUserWorksheet() {
    const id = document.getElementById("userIdInput").value.trim();
    if (!id) {
        alert("Please enter your patient ID");
        return;
    }
    
    const worksheetData = localStorage.getItem(`worksheet_${id}`);
    
    if (!worksheetData) {
        document.getElementById("worksheetContainer").innerHTML = `
            <p style="text-align: center; color: var(--text-secondary);">No worksheet assigned yet. Please contact your therapist.</p>
        `;
        return;
    }
    
    try {
        const results = JSON.parse(worksheetData);
        
        let html = `
            <h3>📊 Your Worksheet Results</h3>
            <div style="display: grid; gap: 12px;">
        `;
        
        results.forEach((result, idx) => {
            const isCured = result.score >= 85;
            html += `
                <div class="question-card">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <strong>Attempt ${idx + 1}</strong> - ${result.date}
                        </div>
                        <span class="status-badge ${isCured ? 'cured' : 'progress'}">
                            ${result.score}%
                        </span>
                    </div>
                    <p style="margin: 8px 0; color: var(--text-secondary);">
                        Score: ${result.correctCount}/${result.totalQuestions} | Rating: ${'⭐'.repeat(result.rating)}
                    </p>
                    <p style="margin: 8px 0; font-style: italic; color: var(--text-secondary);">
                        "${result.feedback}"
                    </p>
                </div>
            `;
        });
        
        html += `</div>`;
        document.getElementById("worksheetContainer").innerHTML = html;
        
    } catch (e) {
        document.getElementById("worksheetContainer").innerHTML = `
            <p style="color: var(--text-secondary);">Error loading worksheet results</p>
        `;
    }
}

function changeUserLanguage() {
    currentLanguage = document.getElementById("userLanguage").value;
    
    const userCards = document.querySelectorAll("#userCards .image-card");
    userCards.forEach(card => {
        const text = card.querySelector("img").alt;
        card.querySelector("p").innerText = translations[text]?.[currentLanguage] || text;
    });
    
    const scheduleCards = document.querySelectorAll("#userSchedule .schedule-item");
    scheduleCards.forEach(card => {
        const textEl = card.querySelector(".schedule-text");
        if (textEl) {
            const text = textEl.innerText;
            textEl.innerText = translations[text]?.[currentLanguage] || text;
        }
    });
}

function speak(englishText) {
    const translated = translations[englishText]?.[currentLanguage] || englishText;
    const utterance = new SpeechSynthesisUtterance(translated);
    
    const langMap = {
        ta: "ta-IN",
        hi: "hi-IN",
        te: "te-IN",
        en: "en-US"
    };
    
    utterance.lang = langMap[currentLanguage];
    speechSynthesis.speak(utterance);
}

async function playSchedule() {
    if (!window.currentUserSchedule || window.currentUserSchedule.length === 0) {
        alert("No schedule loaded");
        return;
    }
    
    const playBtn = document.getElementById("playScheduleBtn");
    playBtn.disabled = true;
    playBtn.innerText = "▶️ Playing...";
    
    for (const item of window.currentUserSchedule) {
        speak(item.text);
        await new Promise(resolve => setTimeout(resolve, 2500));
        
        if (item.time) {
            const timeUtterance = new SpeechSynthesisUtterance(`at ${item.time}`);
            const langMap = { ta: "ta-IN", hi: "hi-IN", te: "te-IN", en: "en-US" };
            timeUtterance.lang = langMap[currentLanguage];
            speechSynthesis.speak(timeUtterance);
            
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
        
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    playBtn.disabled = false;
    playBtn.innerText = "▶️ Play Schedule";
}