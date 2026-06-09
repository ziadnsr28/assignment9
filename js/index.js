// المحدّدات (Selectors)
var btnNav = document.querySelector(".nav-button");
var formContainer = document.querySelector(".backgrund-derk");
var xmark = document.querySelector(".xmarkx");
var form = document.querySelector("form");
var SearchContectByName = document.querySelector(".search-input");

// مدخلات النموذج (Form Inputs)
var iamgecontect = form.querySelector("#photoUpload");
var fullName = form.querySelector(".Full-Name");
var phoneNamber = form.querySelector(".Phone-Number");
var emailAddress = form.querySelector(".Email-Address");
var address = form.querySelector(".Address");
var groupSelect = form.querySelector(".Group");
var notesArea = form.querySelector(".Notes");
var favoriteCheck = form.querySelector(".Favorite");
var emergencyCheck = form.querySelector(".Emergency");
var btnSave = form.querySelector(".btn-save");
var btnCancel = form.querySelector(".btn-cancel");
var contactsContainer = document.querySelector(".cards-container");
var emptyState = document.querySelector(".empty-state");

// عدادات الإحصائيات العلوية الثلاثة
var totlength = document.querySelector(".stat-number"); // الأول (Total)
var allStatCards = document.querySelectorAll(".stat-card h2.stat-number"); 
var favlength = allStatCards[1];  // الثاني (Favorites)
var emerglength = allStatCards[2]; // الثالث (Emergency)

var contectlist = [];
var isUpdate = false;

// localStorage 
if (localStorage.getItem("contactList") !== null) {
    contectlist = JSON.parse(localStorage.getItem("contactList"));
    displayContect(contectlist);
} else {
    // لتحديث القائمة الجانبية والعدادات حتى لو كانت خالية عند أول زيارة
    displayFavoritesSidebar();
    displayEmergencySidebar();
    updateTopCounters();
}

// الأحداث (Event Listeners)
btnNav.addEventListener("click", function () {
    formContainer.classList.remove("d-none");
});

xmark.addEventListener("click", function () {
    clearValidationErrors();
    formContainer.classList.add("d-none");
    form.reset();
    isUpdate = false;
});

btnCancel.addEventListener("click", function () {
    clearValidationErrors();
    formContainer.classList.add("d-none");
    form.reset();
    isUpdate = false;
});

btnSave.addEventListener("click", function (e) {
    e.preventDefault();

    if (validateForm()) {
        if (isUpdate) {
            updateproduct();
            isUpdate = false;
        } else {
            addContect();
        }
        formContainer.classList.add("d-none");
    } else {
        console.log("البيانات غير صالحة، برجاء مراجعة الأخطاء.");
    }
});

// ==================== دالة الفاليديشن (Validation Function) ====================
function validateForm() {
    var isValid = true;
    clearValidationErrors(); 

    var nameRegex = /^[a-zA-Zأ-ي\s]{3,30}$/;
    if (!nameRegex.test(fullName.value.trim())) {
        showError(fullName, "الاسم يجب أن يكون بين 3 إلى 30 حرفاً ولا يحتوي على أرقام.");
        isValid = false;
    }

    var phoneRegex = /^01[0125][0-9]{8}$/;
    if (!phoneRegex.test(phoneNamber.value.trim())) {
        showError(phoneNamber, "رقم الهاتف غير صحيح (يجب أن يكون رقم مصري مكون من 11 رقم).");
        isValid = false;
    }

    var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (emailAddress.value.trim() !== "" && !emailRegex.test(emailAddress.value.trim())) {
        showError(emailAddress, "صيغة البريد الإلكتروني غير صحيحة.");
        isValid = false;
    }

    if (address.value.trim() !== "" && address.value.trim().length < 5) {
        showError(address, "العنوان يجب أن لا يقل عن 5 أحرف.");
        isValid = false;
    }

    if (groupSelect.value === "" || groupSelect.value === "Select a group") { 
        showError(groupSelect, "برجاء اختيار مجموعة لجهة الاتصال.");
        isValid = false;
    }

    return isValid;
}

function showError(inputElement, message) {
    inputElement.classList.add("is-invalid"); 
    var errorDiv = document.createElement("div");
    errorDiv.className = "invalid-feedback text-danger d-block mt-1 font-sm"; 
    errorDiv.innerText = message;
    inputElement.parentNode.appendChild(errorDiv);
}

function clearValidationErrors() {
    var errorMessages = form.querySelectorAll(".invalid-feedback");
    errorMessages.forEach(function (msg) { msg.remove(); });

    var invalidInputs = form.querySelectorAll(".is-invalid");
    invalidInputs.forEach(function (input) { input.classList.remove("is-invalid"); });
}

// ==================== الدوال الأساسية للمشروع ====================

function addContect() {
    var imgPath = "../image/images.png"; 
    
    if (iamgecontect.files && iamgecontect.files.length > 0) {
        imgPath = URL.createObjectURL(iamgecontect.files[0]);
    }
    
    var contect = {
        img: imgPath,
        name: fullName.value.trim(),
        phone: phoneNamber.value.trim(),
        email: emailAddress.value.trim(),
        address: address.value.trim(),
        group: groupSelect.value,
        notes: notesArea.value.trim(),
        favorite: favoriteCheck.checked,
        emergency: emergencyCheck.checked,
    };
    
    contectlist.push(contect);
    localStorage.setItem("contactList", JSON.stringify(contectlist));
    form.reset();
    displayContect(contectlist);
}

function displayContect(array) {
    var cartoona = "";
    for (var i = 0; i < array.length; i++) {
        
        var firstLetter = array[i].name ? array[i].name.trim().charAt(0).toUpperCase() : "?";
        var hasImage = array[i].img && !array[i].img.includes("images.png");

        var imageOrLetterHTML = "";
        if (hasImage) {
            imageOrLetterHTML = `<img src="${array[i].img}" class="profile-img" alt="profile">`;
        } else {
            imageOrLetterHTML = `<div class="profile-letter-badge d-flex align-items-center justify-content-center">${firstLetter}</div>`;
        }

        cartoona += `
        <div class="col-lg-6">
            <div class="contact-card">
                <div class="p-4">
                    <div class="d-flex">
                        <div class="position-relative">
                            ${imageOrLetterHTML}
                            ${array[i].favorite ? `
                                <span class="favorite-badge">
                                    <i class="fa-solid fa-star"></i>
                                </span>` : ""}
                        </div>
                        <div class="ms-3">
                            <h2 class="user-name mb-2">${array[i].name}</h2>
                            <div class="d-flex align-items-center mb-3">
                                <div class="info-box blue-box me-2">
                                    <i class="fa-solid fa-phone"></i>
                                </div>
                                <span>${array[i].phone}</span>
                            </div>
                        </div>
                    </div>
                    <div class="d-flex align-items-center mb-3">
                        <div class="info-box purple-box me-2">
                            <i class="fa-solid fa-envelope"></i>
                        </div>
                        <span>${array[i].email ? array[i].email : 'لا يوجد'}</span>
                    </div>
                    <div class="d-flex align-items-center mb-3">
                        <div class="info-box green-box me-2">
                            <i class="fa-solid fa-location-dot"></i>
                        </div>
                        <span>${array[i].address ? array[i].address : 'لا يوجد'}</span>
                    </div>
                    <span class="group-badge text-capitalize">${array[i].group || 'Other'}</span>
                    ${array[i].emergency ? `<span class="badge bg-danger-subtle text-danger ms-2 px-2 py-1"><i class="fa-solid fa-heart-pulse me-1"></i>Emergency</span>` : ""}
                </div>
                <div class="card-footer-custom p-3 d-flex justify-content-between align-items-center">
                    <div class="d-flex gap-2">
                        <a href="tel:${array[i].phone}" class="action-btn green-box d-flex align-items-center justify-content-center text-decoration-none">
                            <i class="fa-solid fa-phone"></i>
                        </a>
                        <a href="mailto:${array[i].email}" class="action-btn purple-box d-flex align-items-center justify-content-center text-decoration-none">
                            <i class="fa-solid fa-envelope"></i>
                        </a>
                    </div>
                    <div class="d-flex gap-3">
                        <button class="icon-btn" onclick="toggleFavorite(${i})">
                            <i class="${array[i].favorite ? 'fa-solid text-warning' : 'fa-regular'} fa-star"></i>
                        </button>
                        <button class="icon-btn" onclick="toggleEmergency(${i})">
                            <i class="${array[i].emergency ? 'fa-solid text-danger' : 'fa-regular'} fa-heart"></i>
                        </button>
                        <button class="icon-btn update-btn" onclick="gatproductstoupdate(${i})">
                            <i class="fa-solid fa-pen"></i>
                        </button>
                        <button class="icon-btn" onclick="deleteCard(${i})">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
    }
    contactsContainer.innerHTML = cartoona;
    emptyState.style.display = contectlist.length === 0 ? "block" : "none";
    
    if (totlength) {
        totlength.textContent = contectlist.length;
    }

    // استدعاء الدوال الجانبية والعدادات لتحديث الواجهة بالكامل فوراً
    displayFavoritesSidebar();
    displayEmergencySidebar();
    updateTopCounters();
}

SearchContectByName.addEventListener("input", SearchContect);
function SearchContect() {
    var searchCard = [];
    var searchValue = SearchContectByName.value.trim().toLowerCase();
    for (var i = 0; i < contectlist.length; ++i) {
        if (contectlist[i].name.toLowerCase().includes(searchValue)) {
            searchCard.push(contectlist[i]);
        }
    }
    displayContect(searchCard);
}

var upadetIndex;
function gatproductstoupdate(index) {
    clearValidationErrors(); 
    formContainer.classList.remove("d-none");
    isUpdate = true;
    upadetIndex = index;
    fullName.value = contectlist[index].name;
    phoneNamber.value = contectlist[index].phone;
    emailAddress.value = contectlist[index].email;
    address.value = contectlist[index].address;
    groupSelect.value = contectlist[index].group;
    notesArea.value = contectlist[index].notes;
    favoriteCheck.checked = contectlist[index].favorite;
    emergencyCheck.checked = contectlist[index].emergency;
}

function updateproduct() {
    window.scrollTo(0, 0);
    contectlist[upadetIndex].name = fullName.value.trim();
    contectlist[upadetIndex].phone = phoneNamber.value.trim();
    contectlist[upadetIndex].email = emailAddress.value.trim();
    contectlist[upadetIndex].address = address.value.trim();
    contectlist[upadetIndex].group = groupSelect.value;
    contectlist[upadetIndex].notes = notesArea.value.trim();
    contectlist[upadetIndex].favorite = favoriteCheck.checked;
    contectlist[upadetIndex].emergency = emergencyCheck.checked;
 
    if (iamgecontect.files && iamgecontect.files.length > 0) {
        contectlist[upadetIndex].img = URL.createObjectURL(iamgecontect.files[0]);
    }
    
    localStorage.setItem("contactList", JSON.stringify(contectlist));
    form.reset();
    displayContect(contectlist);
}

function deleteCard(index) {
    contectlist.splice(index, 1);
    localStorage.setItem("contactList", JSON.stringify(contectlist));
    displayContect(contectlist);
}

// ==================== دوال التحكم والربط الجانبي الجديد ====================

function toggleFavorite(index) {
    contectlist[index].favorite = !contectlist[index].favorite;
    localStorage.setItem("contactList", JSON.stringify(contectlist));
    displayContect(contectlist);
}

function toggleEmergency(index) {
    contectlist[index].emergency = !contectlist[index].emergency;
    localStorage.setItem("contactList", JSON.stringify(contectlist));
    displayContect(contectlist);
}

function displayFavoritesSidebar() {
    var favContainer = document.getElementById("favorites-sidebar-container");
    if (!favContainer) return;

    var favList = contectlist.filter(c => c.favorite);
    var cartoona = "";

    if (favList.length === 0) {
        favContainer.innerHTML = "No favorites yet";
        favContainer.classList.add("text-muted", "text-center", "py-3");
    } else {
        favContainer.classList.remove("text-muted", "text-center", "py-3");
        favList.forEach((contact) => {
            var firstLetter = contact.name ? contact.name.trim().charAt(0).toUpperCase() : "?";
            var hasImage = contact.img && !contact.img.includes("images.png");
            
            var avatarHTML = hasImage 
                ? `<img src="${contact.img}" class="rounded-circle" style="width:40px; height:40px; object-fit:cover;">`
                : `<div class="profile-letter-badge d-flex align-items-center justify-content-center bg-warning text-white fw-bold rounded-circle" style="width:40px; height:40px; font-size:16px; min-width:40px;">${firstLetter}</div>`;

            cartoona += `
            <div class="d-flex align-items-center justify-content-between p-2 mb-2 border-bottom bg-white rounded shadow-sm">
                <div class="d-flex align-items-center gap-2">
                    ${avatarHTML}
                    <div style="max-width: 130px; overflow: hidden;">
                        <h6 class="mb-0 fw-bold text-truncate" style="font-size: 14px;">${contact.name}</h6>
                        <small class="text-muted" style="font-size: 12px;">${contact.phone}</small>
                    </div>
                </div>
                <a href="tel:${contact.phone}" class="btn btn-sm btn-light text-success rounded-circle d-flex align-items-center justify-content-center" style="width:32px; height:32px;">
                    <i class="fa-solid fa-phone" style="font-size: 12px;"></i>
                </a>
            </div>`;
        });
        favContainer.innerHTML = cartoona;
    }
}

function displayEmergencySidebar() {
    var emergencyContainer = document.getElementById("emergency-sidebar-container");
    if (!emergencyContainer) return;

    var emergencyList = contectlist.filter(c => c.emergency);
    var cartoona = "";

    if (emergencyList.length === 0) {
        emergencyContainer.innerHTML = "No emergency contacts";
        emergencyContainer.classList.add("text-muted", "text-center", "py-3");
    } else {
        emergencyContainer.classList.remove("text-muted", "text-center", "py-3");
        emergencyList.forEach((contact) => {
            var firstLetter = contact.name ? contact.name.trim().charAt(0).toUpperCase() : "?";
            var hasImage = contact.img && !contact.img.includes("images.png");
            
            var avatarHTML = hasImage 
                ? `<img src="${contact.img}" class="rounded-circle" style="width:40px; height:40px; object-fit:cover;">`
                : `<div class="profile-letter-badge d-flex align-items-center justify-content-center bg-danger text-white fw-bold rounded-circle" style="width:40px; height:40px; font-size:16px; min-width:40px;">${firstLetter}</div>`;

            cartoona += `
            <div class="d-flex align-items-center justify-content-between p-2 mb-2 rounded shadow-xs border-start border-danger border-3" style="background-color: #fff5f5;">
                <div class="d-flex align-items-center gap-2">
                    ${avatarHTML}
                    <div style="max-width: 130px; overflow: hidden;">
                        <h6 class="mb-0 fw-bold text-truncate text-danger" style="font-size: 14px;">${contact.name}</h6>
                        <small class="text-muted" style="font-size: 12px;">${contact.phone}</small>
                    </div>
                </div>
                <a href="tel:${contact.phone}" class="btn btn-sm btn-danger rounded-circle text-white d-flex align-items-center justify-content-center" style="width:32px; height:32px;">
                    <i class="fa-solid fa-phone" style="font-size: 12px;"></i>
                </a>
            </div>`;
        });
        emergencyContainer.innerHTML = cartoona;
    }
}

function updateTopCounters() {
    if (favlength) {
        favlength.textContent = contectlist.filter(c => c.favorite).length;
    }
    if (emerglength) {
        emerglength.textContent = contectlist.filter(c => c.emergency).length;
    }
}