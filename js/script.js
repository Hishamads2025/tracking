// خريطة أسماء الصفوف
const classMap = {
    "0125": "الصف الأول",
    "0225": "الصف الثاني",
    "0325": "الصف الثالث",
    "0430": "الصف الرابع",
    "0530": "الصف الخامس",
    "0630": "الصف السادس"
};

// بيانات الصفوف التي لها دروس (من ملف Lessons.xlsx)
const classesWithLessons = ["0125", "0430", "0530"];

// تحديث قائمة الصفوف
function updateClasses() {
    const classSelect = document.getElementById("classSelect");
    if (!classSelect) return;

    classSelect.innerHTML = '<option value="">اختر الصف</option>';
    
    classesWithLessons.forEach(classCode => {
        const option = document.createElement("option");
        option.value = classCode;
        option.innerText = classMap[classCode];
        classSelect.appendChild(option);
    });
}

// تحديث قائمة الفصول حسب الصف
function updateSections() {
    const classCode = document.getElementById("classSelect")?.value;
    const sectionSelect = document.getElementById("sectionSelect");
    if (!sectionSelect) return;

    sectionSelect.innerHTML = '<option value="">اختر الفصل</option>';
    if (!classCode) return;

    let sections = [];
    if (classCode === "0630") {
        sections = [1, 2, 3];
    } else {
        sections = [1, 2, 3, 4, 5];
    }

    sections.forEach(sec => {
        const option = document.createElement("option");
        option.value = sec;
        option.innerText = sec;
        sectionSelect.appendChild(option);
    });
}

// جلب الدروس حسب الصف
function loadLessons() {
    const classCode = document.getElementById("classSelect")?.value;
    if (!classCode) return;

    // بيانات الدروس من ملف Lessons.xlsx
    const lessonsByClass = {
        "0125": [
            "الألوان ممتعة",
            "مجموعة الألوان",
            "الإنسان والرسم",
            "مدرستي الجميلة",
            "أزخرف بالمربع والمستطيل",
            "الزخرفة بالدائرة والمثلث",
            "أطبع أشكالاً من الطبيعة",
            "أطبع أشكالاً بألواني",
            "التشكيل بالطين",
            "أحفورتي الصغيرة",
            "أسماكي المخططة"
        ],
        "0430": [
            "مبادئ التكوين الفني",
            "الضوء والظل والثمار",
            "رسم أوراق الشجر",
            "الزخرفة الهندسية",
            "الأقطار في الزخرفة الهندسية",
            "الطباعة بقوالب مختلفة الخامات",
            "الطباعة بقوالب الشكل والأرضية",
            "تشكيل أواني بطريقة الحبال",
            "تشكيلات مبتكرة بطريقة الحبال"
        ],
        "0530": [
            "الخامات المختلفة والمنظور والنسب المختلفة",
            "المآذن والقبب في العمارة الإسلامية",
            "الحرف الشعبية",
            "تجريد وحدة زخرفية نباتية",
            "التوريق في الزخارف الإسلامية",
            "مطبوعات بالتفريغ",
            "طباعة زخرفية بالتفريغ",
            "زخارف بارزة على المسطحات الطينية",
            "تشكيل المجسم بطريقة الشرائح الطينية"
        ],
        "0225": [],
        "0325": [],
        "0630": []
    };

    const select = document.getElementById("lessonSelect");
    if (!select) return;

    select.innerHTML = '<option value="">اختر الدرس</option>';
    const lessons = lessonsByClass[classCode] || [];
    
    if (lessons.length === 0) {
        const option = document.createElement("option");
        option.value = "";
        option.innerText = "لا توجد دروس لهذا الصف";
        option.disabled = true;
        select.appendChild(option);
    } else {
        lessons.forEach(lesson => {
            const option = document.createElement("option");
            option.value = lesson;
            option.innerText = lesson;
            select.appendChild(option);
        });
    }
}

// جلب الطلاب حسب الصف والفصل
function loadStudents() {
    const classCode = document.getElementById("classSelect")?.value;
    const section = document.getElementById("sectionSelect")?.value;

    if (!classCode || !section) {
        alert("يرجى اختيار الصف والفصل أولاً!");
        return;
    }

    // بيانات الطلاب من ملف StudentGuidance (3).xlsx
    const students = [
        {"اسم الطالب": "أدم هاني حجي المهيني", "رقم الطالب": "1192549366"},
        {"اسم الطالب": "أمير عيد حربي العنزي", "رقم الطالب": "1190828275"},
        {"اسم الطالب": "بدر سلمان بن عوفان الشمري", "رقم الطالب": "1191704103"},
        {"اسم الطالب": "تركي نايف سعيد الزهراني", "رقم الطالب": "1193126198"},
        {"اسم الطالب": "جاسر صالح علي اليامي", "رقم الطالب": "1194756555"},
        {"اسم الطالب": "حاتم بسام جمال بن مير", "رقم الطالب": "1176123022"},
        {"اسم الطالب": "حسان بن خالد بن حسين العصيمي", "رقم الطالب": "1176454567"},
        {"اسم الطالب": "حسين وليد حسين ال قوصع", "رقم الطالب": "1190619286"},
        {"اسم الطالب": "حمد ياسر حمد العنزي", "رقم الطالب": "1189652041"},
        {"اسم الطالب": "خلف خالد خلف الشمري", "رقم الطالب": "1191286903"}
    ];

    renderStudentsTable(students);
}

function renderStudentsTable(students) {
    const tbody = document.getElementById("studentsTable");
    if (!tbody) return;

    tbody.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");

        // اسم الطالب
        const nameCell = document.createElement("td");
        nameCell.className = "text-center";
        nameCell.innerText = student['اسم الطالب'];
        row.appendChild(nameCell);

        // الملاحظات الإيجابية
        const posCell = document.createElement("td");
        posCell.className = "text-center";
        const positiveNotes = ["مشاركة فعالة", "سلوك ممتاز", "أداء متميز", "تعاون مع الزملاء", "احترام المعلم", "أخرى"];
        const posDiv = document.createElement("div");
        posDiv.className = "d-grid gap-1";
        
        positiveNotes.forEach(opt => {
            const div = document.createElement("div");
            div.className = "form-check form-check-inline";
            const input = document.createElement("input");
            input.type = "checkbox";
            input.className = "form-check-input";
            input.value = opt;
            input.dataset.studentId = student['رقم الطالب'];
            input.dataset.type = "positive";
            const label = document.createElement("label");
            label.className = "form-check-label small";
            label.innerText = opt;
            label.setAttribute('for', `pos-${student['رقم الطالب']}-${opt}`);
            div.appendChild(input);
            div.appendChild(label);
            posDiv.appendChild(div);
        });
        posCell.appendChild(posDiv);
        row.appendChild(posCell);

        // الملاحظات السلبية
        const negCell = document.createElement("td");
        negCell.className = "text-center";
        const negativeNotes = ["لم يحضر كراس", "لم يحضر ألوان", "لم يحضر كراس وألوان", "غائب", "كثير الكلام", "كثير الحركة", "النوم داخل الحصة", "كثير الاستئذان", "مشاكل مع الزملاء", "عدم احترام المعلم", "أخرى"];
        const negDiv = document.createElement("div");
        negDiv.className = "d-grid gap-1";
        
        negativeNotes.forEach(opt => {
            const div = document.createElement("div");
            div.className = "form-check form-check-inline";
            const input = document.createElement("input");
            input.type = "checkbox";
            input.className = "form-check-input";
            input.value = opt;
            input.dataset.studentId = student['رقم الطالب'];
            input.dataset.type = "negative";
            const label = document.createElement("label");
            label.className = "form-check-label small";
            label.innerText = opt;
            label.setAttribute('for', `neg-${student['رقم الطالب']}-${opt}`);
            div.appendChild(input);
            div.appendChild(label);
            negDiv.appendChild(div);
        });
        negCell.appendChild(negDiv);
        row.appendChild(negCell);

        // ملاحظات أخرى
        const otherCell = document.createElement("td");
        otherCell.className = "text-center";
        const otherInput = document.createElement("input");
        otherInput.type = "text";
        otherInput.className = "form-control form-control-sm";
        otherInput.placeholder = "ملاحظات إضافية...";
        otherInput.dataset.studentId = student['رقم الطالب'];
        otherCell.appendChild(otherInput);
        row.appendChild(otherCell);

        tbody.appendChild(row);
    });
}

function saveAllNotes() {
    const classCode = document.getElementById("classSelect")?.value;
    const section = document.getElementById("sectionSelect")?.value;
    const lesson = document.getElementById("lessonSelect")?.value;
    const period = document.getElementById("periodSelect")?.value;
    const date = document.getElementById("dateSelect")?.value;

    if (!classCode || !section || !lesson || !period || !date) {
        alert("يرجى تعبئة جميع حقول التصفية أولاً!");
        return;
    }

    const notes = [];
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const otherInputs = document.querySelectorAll('input[type="text"][data-student-id]');

    // جمع الملاحظات الإيجابية والسلبية
    checkboxes.forEach(cb => {
        notes.push({
            student_id: cb.dataset.studentId,
            date: date,
            lesson: lesson,
            period: period,
            type: cb.dataset.type,
            note: cb.value
        });
    });

    // جمع الملاحظات الأخرى
    otherInputs.forEach(input => {
        if (input.value.trim()) {
            notes.push({
                student_id: input.dataset.studentId,
                date: date,
                lesson: lesson,
                period: period,
                type: "other",
                note: input.value.trim()
            });
        }
    });

    if (notes.length === 0) {
        alert("لم يتم إدخال أي ملاحظات!");
        return;
    }

    // حفظ البيانات في localStorage
    const existingNotes = JSON.parse(localStorage.getItem('followup_notes') || '[]');
    existingNotes.push(...notes);
    localStorage.setItem('followup_notes', JSON.stringify(existingNotes));

    alert("تم الحفظ بنجاح في المتصفح!");
    window.location.href = 'followup_list.html';
}

function addNewFollowup() {
    const classCode = document.getElementById("classSelect")?.value;
    const section = document.getElementById("sectionSelect")?.value;
    const lesson = document.getElementById("lessonSelect")?.value;
    const date = document.getElementById("dateFilter")?.value;

    if (!classCode || !section || !date) {
        alert("يرجى اختيار جميع المرشحات أولاً!");
        return;
    }

    // تحويل التاريخ إلى يوم
    const dayNames = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const day = dayNames[new Date().getDay()];

    const url = `followup_form.html?class=${classCode}&section=${section}&lesson=${lesson}&date=${date}&day=${day}`;
    window.location.href = url;
}

// تحميل السجلات ديناميكياً
function loadRecords() {
    const classCode = document.getElementById("classSelect")?.value;
    const section = document.getElementById("sectionSelect")?.value;

    // بيانات وهمية للعرض - في الواقع ستأخذ من OneDrive
    const records = [
        {
            class_code: "0430",
            section: 1,
            lesson: "مبادئ التكوين الفني",
            date: "2025-04-05",
            day: "السبت"
        },
        {
            class_code: "0430",
            section: 1,
            lesson: "الضوء والظل والثمار",
            date: "2025-04-06",
            day: "الأحد"
        },
        {
            class_code: "0125",
            section: 1,
            lesson: "الألوان ممتعة",
            date: "2025-04-07",
            day: "الاثنين"
        },
        {
            class_code: "0430",
            section: 2,
            lesson: "رسم أوراق الشجر",
            date: "2025-04-08",
            day: "الثلاثاء"
        }
    ];

    // تصفية السجلات حسب المرشحات
    let filteredRecords = records;
    if (classCode) {
        filteredRecords = filteredRecords.filter(record => record.class_code === classCode);
    }
    if (section) {
        filteredRecords = filteredRecords.filter(record => record.section === parseInt(section));
    }

    const tbody = document.getElementById("recordsTable");
    if (!tbody) return;

    tbody.innerHTML = "";

    if (filteredRecords.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 6;
        cell.className = "text-center py-4";
        cell.innerText = "لا توجد سجلات تطابق المرشحات المختارة";
        row.appendChild(cell);
        tbody.appendChild(row);
        return;
    }

    filteredRecords.forEach(record => {
        const row = document.createElement("tr");

        // الصف
        const classCell = document.createElement("td");
        classCell.className = "text-center";
        classCell.innerText = classMap[record.class_code] || record.class_code;
        row.appendChild(classCell);

        // الفصل
        const sectionCell = document.createElement("td");
        sectionCell.className = "text-center";
        sectionCell.innerText = record.section;
        row.appendChild(sectionCell);

        // اسم الدرس
        const lessonCell = document.createElement("td");
        lessonCell.className = "text-center";
        lessonCell.innerText = record.lesson;
        row.appendChild(lessonCell);

        // التاريخ
        const dateCell = document.createElement("td");
        dateCell.className = "text-center";
        dateCell.innerText = record.date;
        row.appendChild(dateCell);

        // اليوم
        const dayCell = document.createElement("td");
        dayCell.className = "text-center";
        dayCell.innerText = record.day;
        row.appendChild(dayCell);

        // الإجراءات
        const actionsCell = document.createElement("td");
        actionsCell.className = "text-center";
        
        // زر التعديل
        const editBtn = document.createElement("button");
        editBtn.className = "btn btn-sm btn-outline-primary me-1";
        editBtn.innerHTML = '<i class="bi bi-pencil"></i>';
        editBtn.title = "تعديل";
        editBtn.onclick = function() {
            const url = `followup_form.html?class=${record.class_code}&section=${record.section}&lesson=${record.lesson}&date=${record.date}&day=${record.day}`;
            window.location.href = url;
        };
        
        actionsCell.appendChild(editBtn);
        row.appendChild(actionsCell);

        tbody.appendChild(row);
    });
}

// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تحديث القوائم عند تحميل الصفحة
    updateClasses();
    
    // تصفية السجلات تلقائياً عند تحميل الصفحة
    loadRecords();
    
    // تعيين التاريخ الحالي
    const today = new Date().toISOString().split('T')[0];
    document.getElementById("dateSelect").value = today;
});