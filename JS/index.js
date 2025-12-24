var fullNameInput = document.getElementById("fullName");
var numberInput = document.getElementById("number");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var noteInput = document.getElementById("note");
var fav = document.getElementById("fav");
var emergency = document.getElementById("emergency");
var total = document.getElementById("total");
var search = document.getElementById("search");

var contactList;


//localStorage
if (localStorage.getItem("contacts") == null) {
    contactList = [];
} else {
    contactList = JSON.parse(localStorage.getItem("contacts"));
    displayContact();
}

var getContactForm = document.getElementById("getContactForm");
var navbar = document.getElementById("navbar");
function getContact() {
    getContactForm.classList.remove("d-none");
    if (navbar) {
        navbar.classList.remove("navbar-show");
        navbar.classList.add("navbar-hide");
    }
}
function closeContact() {

    getContactForm.classList.add("d-none");
    clearForm();
    if (navbar) {
        navbar.classList.remove("navbar-hide");
        navbar.classList.add("navbar-show");
    }
}


//Add Function
function addContact() {
    var notdoublicated = true;
    var db;
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].number == number.value) {
            notdoublicated = false;
            db = i;
            break;
        }
    }

    if (fullName.classList.contains("valid") &&
        number.classList.contains("valid") &&
        notdoublicated) {

        var statusTypes = [];

        if (fav.checked) {
            statusTypes.push("Favorite");
        }

        if (emergency.checked) {
            statusTypes.push("Emergency");
        }

        var contact = {
            name: fullNameInput.value,
            number: numberInput.value,
            email: emailInput.value,
            address: addressInput.value,
            note: noteInput.value,
            group: groupInput.value,
            type: statusTypes,
        };
        contactList.push(contact);
        localStorage.setItem('contacts', JSON.stringify(contactList));
        displayContact();

        getContactForm.classList.add("d-none");
        if (navbar) {
            navbar.classList.remove("navbar-hide");
            navbar.classList.add("navbar-show");
        }
        Swal.fire({
            position: "center",
            icon: "success",
            html: "<h4> Added</h4><p>Contact has been added successfully</p>",
            showConfirmButton: false,
            timer: 1500,
        });
        clearForm();
    }
    else {
        if (fullNameInput.value.trim() === "") {
            Swal.fire({
                icon: "error",
                title: "Missing Name",
                text: "Please enter a name for the contact!",
            });
        } else if (fullNameInput.value.trim().length < 2) {
            Swal.fire({
                icon: "error",
                title: "Invalid Name",
                text: "Name should contain only letters and spaces (2-50 characters)",
            });
        } else if (!notdoublicated) {
            Swal.fire({
                icon: "error",
                title: "Duplicate Phone Number",
                text: `A contact with this phone number already exists: ${contactList[db].name}`,
            });
        } else if (number.value === "") {
            Swal.fire({
                icon: "error",
                title: "Missing Phone",
                text: "Please enter a phone number!",
            });
        } else if (!number.classList.contains("valid")) {
            Swal.fire({
                icon: "error",
                title: "Invalid Phone",
                text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
            });
        }
    }
}

//Delete Function
function Delete(index) {
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
    }).then((result) => {
        if (result.isConfirmed) {
            contactList.splice(index, 1);
            localStorage.setItem("contacts", JSON.stringify(contactList));

            Swal.fire({
                title: "Deleted!",
                text: "Your contact has been deleted.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                displayContact();
            });
        }
    });
}

//Edit Function 
var myindex;
function edit(index) {
    myindex = index;
    getContactForm.classList.remove("d-none");

    var addBtn = document.getElementById("addContact");
    addBtn.innerHTML = '<i class="fas fa-check"></i> Update Contact';
    addBtn.onclick = update;

    fullNameInput.value = contactList[index].name;
    numberInput.value = contactList[index].number;
    emailInput.value = contactList[index].email;
    addressInput.value = contactList[index].address;
    groupInput.value = contactList[index].group;
    noteInput.value = contactList[index].note;

    fav.checked = contactList[index].type.includes("Favorite");
    emergency.checked = contactList[index].type.includes("Emergency");

    fullName.classList.add("valid");
    number.classList.add("valid");
}

//Update Function 
function update() {
    var notdoublicated = true;
    var db;
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].number == number.value) {
            if (i !== myindex) {
                notdoublicated = false;
                db = i;
                break;
            }
        }
    }

    if (
        fullName.classList.contains("valid") &&
        number.classList.contains("valid") &&
        notdoublicated
    ) {
        contactList[myindex].name = fullNameInput.value;
        contactList[myindex].number = numberInput.value;
        contactList[myindex].email = emailInput.value;
        contactList[myindex].address = addressInput.value;
        contactList[myindex].group = groupInput.value;
        contactList[myindex].note = noteInput.value;
        contactList[myindex].type = [];
        if (fav.checked) {
            contactList[myindex].type.push("Favorite");
        }

        if (emergency.checked) {
            contactList[myindex].type.push("Emergency");
        }
        localStorage.setItem("contacts", JSON.stringify(contactList));
        getContactForm.classList.add("d-none");
        displayContact();
        document.getElementById("addContact").onclick = addContact;
        document.getElementById("addContact").innerHTML = '<i class="fas fa-check"></i> Save Contact';
        Swal.fire({
            position: "center",
            icon: "success",
            html: "<h4> Updated</h4><p>Contact has been updated successfully</p>",
            showConfirmButton: false,
            timer: 1500,
        });
        clearForm();
    }
    else {
        if (fullNameInput.value.trim() === "") {
            Swal.fire({
                icon: "error",
                title: "Missing Name",
                text: "Please enter a name for the contact!",
            });
        } else if (fullNameInput.value.trim().length < 2) {
            Swal.fire({
                icon: "error",
                title: "Invalid Name",
                text: "Name should contain only letters and spaces (2-50 characters)",
            });
        } else if (!notdoublicated) {
            Swal.fire({
                icon: "error",
                title: "Duplicate Phone Number",
                text: `A contact with this phone number already exists: ${contactList[db].name}`,
            });
        } else if (number.value === "") {
            Swal.fire({
                icon: "error",
                title: "Missing Phone",
                text: "Please enter a phone number!",
            });
        } else if (!number.classList.contains("valid")) {
            Swal.fire({
                icon: "error",
                title: "Invalid Phone",
                text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
            });
        }
    }
}


//Search Function 
function searchContact() {
    var word = search.value;
    var blackbox = "";
    for (var i = 0; i < contactList.length; i++) {
        if (
            contactList[i].name.toLowerCase().includes(word.toLowerCase()) ||
            contactList[i].email.toLowerCase().includes(word.toLowerCase()) ||
            contactList[i].number.toLowerCase().includes(word.toLowerCase())
        ) {
            blackbox += `<div class="col-lg-6 col-sm-12">
                                <div class="bg-white rounded-4 shadow-sm">
                                    <div class="p-3">
                                        <div class="d-flex align-items-center gap-3 mb-2">
                                            <div class="pt-1">
                                                <h3 class="m-0 fs-6 fw-bolder ">${contactList[i].name}</h3>
                                                <div class="d-flex align-items-center gap-1 mt-1">
                                                    <span
                                                        class="d-flex justify-content-center align-items-center rounded-1 text-primary fs-7 bg-lightblue p-1">
                                                        <i class="fas fa-phone "></i>
                                                    </span>
                                                    <span class="fs-6 text-secondary">${contactList[i].number}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="d-flex align-items-center mb-2">
                                            <span class="d-flex justify-content-center align-items-center rounded-2 text-purple fs-7 bg-lightpurple p-2 me-2">
                                                <i class="fa-solid fa-envelope"></i>
                                            </span> <span class="text-secondary">${contactList[i].email}</span>
                                        </div>

                                        <div class="d-flex align-items-center mb-2">
                                            <span class="d-flex justify-content-center align-items-center rounded-2 text-success fs-7 bg-success-subtle p-2 me-2">
                                                <i class="fa-solid fa-location-dot"></i>
                                            </span> <span class="text-secondary">${contactList[i].address}</span></div>
                                        <div class="d-flex">
                                            <span class="py-1 px-2 purple fs-ss fw-medium">${contactList[i].group}</span>
                                            <span class="bg-lightred text-danger p-1 rounded-2 fw-bold fs-7"><i class="fa-solid fa-heart-pulse"></i>${contactList[i].emergency}</span>
                                        </div>
                                    </div>

                                    <!--Start of contact-footer -->
                                    <div
                                        class="card-footer bg-light-subtle border-top border-light-subtle mt-2 d-flex p-3 rounded-bottom-4">
                                        <div class="d-flex w-25">
                                            <a href="tel:${contactList[i].number}"> 
                                                <button class="border-0 d-flex justify-content-center align-items-center rounded-2 text-success fs-7 bg-success-subtle p-2 me-2 ">
                                                    <i class="fas fa-phone"></i>
                                                </button>
                                            </a>

                                            <a href="mailto:${contactList[i].email}">  <button class="border-0 d-flex justify-content-center align-items-center rounded-2 text-purple fs-7 bg-lightpurple p-2 me-2 ">
                                            <i class="fas fa-envelope"></i></button></a>
                                        </div>


                                        <div class="d-flex w-75 justify-content-end">
                                            <button  onclick="togglefav(${i})" class="border-0 rounded-2 text-warning fs-7 bg-warning-subtle p-2 me-2"><i class="fa-solid fa-star "></i></button> <button  onclick="togglefav(${i})" class="border-0 rounded-2 text-danger fs-7 bg-lightred p-2 me-2"><i class="fa-regular fa-star text-secondary"></i></button>
                                            <button onclick="toggleEmr(${i})" class=" red  border-0 con embtn rounded-3"><i class="fas fa-heart-pulse text-danger"></i> </button><button onclick="toggleEmr(${i})" class="border-0 con embtn rounded-3"><i class="fa-regular fa-heart text-secondary"></i> </button>

                                            <span
                                                class="d-flex justify-content-center align-items-center rounded-2 text-secondary fs-7 bg-secondary-subtle p-2 me-2">
                                                <i class="fa-solid fa-pen"></i>
                                            </span>
                                            <button id="editBtn" onclick="edit(${i})" class="border-0 rounded-2 text-secondary fs-7 bg-secondary-subtle p-2 me-2"><i class="fas fa-pen text-secondary "></i></button>
                                            <button  onclick="Delete(${i})" class="border-0 rounded-2 text-secondary fs-7 bg-secondary-subtle p-2 me-2"><i class="fas fa-trash "></i></button>
                                        </div>
                                    </div>
                                    <!--End of contact-footer -->
                                </div>
                            </div>`;
        }
    }
    if (blackbox == "") {
        var noPerson = document.getElementById("noperson");
        noPerson.classList.remove("d-none");
    } else {
        var noPerson = document.getElementById("noperson");
        noPerson.classList.add("d-none");
    }

    document.getElementById("contactList").innerHTML = blackbox;
}

// Validation
function validateFormInputs(inp) {
    var regex = {
        fullName: /^[a-zA-Z ]{2,50}$/,
        number: /^(\+20|0|20)(10|11|12|15)[0-9]{8}$/,
    }

    if (regex[inp.id].test(inp.value)) {
        inp.nextElementSibling.classList.add("d-none");
        inp.classList.add("valid");
        inp.classList.remove("invalid");
    } else {
        inp.nextElementSibling.classList.remove("d-none");
        inp.classList.add("invalid");
        inp.classList.remove("valid");
    }
}

// Clear Form
function clearForm() {
    fullNameInput.value = "";
    numberInput.value = "";
    emailInput.value = "";
    addressInput.value = "";
    groupInput.value = "";
    noteInput.value = "";
}

//Display Contacts
function displayContact() {
    var blackbox = ``;
    document.getElementById("favNum").innerHTML = "";
    document.getElementById("emerNum").innerHTML = "";
    var favCounter = 0;
    var emerCounter = 0;


    document.getElementById("nofav").classList.remove("d-none");
    document.getElementById("noemer").classList.remove("d-none");


    var hasFav = contactList.some(contact => contact.type && contact.type.includes("Favorite"));
    var hasEmer = contactList.some(contact => contact.type && contact.type.includes("Emergency"));

    if (hasFav) document.getElementById("nofav").classList.add("d-none");
    if (hasEmer) document.getElementById("noemer").classList.add("d-none");

    for (var i = 0; i < contactList.length; i++) {
        var contact = contactList[i];
        var isFavorite = contact.type && contact.type.includes("Favorite");
        var isEmergency = contact.type && contact.type.includes("Emergency");

        if (isFavorite) {
            favCounter++;
            document.getElementById("favNum").innerHTML += ` 
                <div class="d-flex justify-content-between align-items-center p-3 bg-light-subtle m-3 rounded-2">
                    <div class="d-flex">
                        <div class="d-flex justify-content-center align-items-center text-white fw-bold my-bg-gradient-blue p-2 px-3 rounded-3 me-2">
                            ${contact.name ? contact.name[0] : ''}
                        </div>
                        <div class="pt-1">
                            <h3 class="m-0 fs-6 fw-bolder">${contact.name || ''}</h3>
                            <div class="d-flex align-items-center gap-1 mt-1">
                                <span class="fs-7 text-secondary">${contact.number || ''}</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <a href="tel:${contact.number || ''}">
                            <span class="d-flex justify-content-center align-items-center rounded-2 text-success fs-7 bg-success-subtle p-2">
                                <i class="fa-solid fa-phone"></i>
                            </span>
                        </a>
                    </div>
                </div>`;
        }

        if (isEmergency) {
            emerCounter++;
            document.getElementById("emerNum").innerHTML += `
                <div class="d-flex justify-content-between align-items-center p-3 bg-light-subtle m-3 rounded-2">
                    <div class="d-flex">
                        <div class="d-flex justify-content-center align-items-center text-white fw-bold my-bg-gradient-blue p-2 px-3 rounded-3 me-2">
                            ${contact.name ? contact.name[0] : ''}
                        </div>
                        <div class="pt-1">
                            <h3 class="m-0 fs-6 fw-bolder">${contact.name || ''}</h3>
                            <div class="d-flex align-items-center gap-1 mt-1">
                                <span class="fs-7 text-secondary">${contact.number || ''}</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <a href="tel:${contact.number || ''}">
                            <span class="d-flex justify-content-center align-items-center rounded-2 text-success fs-7 bg-success-subtle p-2">
                                <i class="fa-solid fa-phone"></i>
                            </span>
                        </a>
                    </div>
                </div>`;
        }

        blackbox += ` 
            <div class="col-lg-6 col-sm-12">
                <div class="bg-white rounded-4 shadow-sm">
                    <div class="p-3">
                        <div class="d-flex align-items-center gap-3 mb-2">
                            <div class="position-relative">
                                <div class="d-flex justify-content-center align-items-center text-white fw-bold my-bg-gradient-blue p-3 px-4 rounded-3">
                                    ${contact.name ? contact.name[0] : ''}
                                </div>
                                ${isFavorite ?
                `<div class="position-absolute star rounded-circle text-white fs-8 d-flex align-items-center justify-content-center"><i class="fas fa-star"></i></div>` : ''}
                                ${isEmergency ?
                `<div class="position-absolute heart rounded-circle d-flex align-items-center justify-content-center"><i class="fas fa-heart-pulse"></i></div>` : ''}
                            </div>
                            <div class="pt-1">
                                <h3 class="m-0 fs-6 fw-bolder">${contact.name || ''}</h3>
                                <div class="d-flex align-items-center gap-1 mt-1">
                                    <span class="d-flex justify-content-center align-items-center rounded-1 text-primary fs-7 bg-lightblue p-1">
                                        <i class="fas fa-phone"></i>
                                    </span>
                                    <span class="fs-6 text-secondary">${contact.number || ''}</span>
                                </div>
                            </div>
                        </div>

                        ${contact.email ? `
                        <div class="d-flex align-items-center mb-2">
                            <span class="d-flex justify-content-center align-items-center rounded-2 text-purple fs-7 bg-lightpurple p-2 me-2">
                                <i class="fa-solid fa-envelope"></i>
                            </span> 
                            <span class="text-secondary">${contact.email}</span>
                        </div>` : ""}

                        ${contact.address ? `
                        <div class="d-flex align-items-center mb-2">
                            <span class="d-flex justify-content-center align-items-center rounded-2 text-success fs-7 bg-success-subtle p-2 me-2">
                                <i class="fa-solid fa-location-dot"></i>
                            </span> 
                            <span class="text-secondary">${contact.address}</span>
                        </div>` : ""}

                        <div class="d-flex">
                            ${contact.group ? `<span class="py-1 px-2 bg-lightpurple text-purple fs-7 rounded-2 me-2 fs-ss fw-medium">${contact.group}</span>` : ""}
                            ${isEmergency ? `<span class="bg-lightred text-danger p-1 rounded-2 fw-bold fs-7"><i class="fa-solid fa-heart-pulse"></i> Emergency</span>` : ""}
                        </div>
                    </div>

                    <div class="card-footer bg-light-subtle border-top border-light-subtle mt-2 d-flex p-3 rounded-bottom-4">
                        <div class="d-flex w-25">
                            <a href="tel:${contact.number || ''}"> 
                                <button class="border-0 d-flex justify-content-center align-items-center rounded-2 text-success fs-7 bg-success-subtle p-2 me-2">
                                    <i class="fas fa-phone"></i>
                                </button>
                            </a>

                            ${contact.email ? `
                            <a href="mailto:${contact.email}">
                                <button class="border-0 d-flex justify-content-center align-items-center rounded-2 text-purple fs-7 bg-lightpurple p-2 me-2">
                                    <i class="fas fa-envelope"></i>
                                </button>
                            </a>` : ""}
                        </div>

                        <div class="d-flex w-75 justify-content-end">
                            ${isFavorite ?
                `<button onclick="togglefav(${i})" class="border-0 rounded-2 text-warning fs-7 bg-warning-subtle p-2 me-2"><i class="fa-solid fa-star"></i></button>` :
                `<button onclick="togglefav(${i})" class="border-0 rounded-2 text-secondary fs-7 bg-light p-2 me-2"><i class="fa-regular fa-star"></i></button>`}
                            
                            ${isEmergency ?
                `<button onclick="toggleEmr(${i})" class="border-0 rounded-2 text-danger fs-7 bg-lightred p-2 me-2"><i class="fas fa-heart-pulse"></i></button>` :
                `<button onclick="toggleEmr(${i})" class="border-0 rounded-2 text-secondary fs-7 bg-light p-2 me-2"><i class="fa-regular fa-heart"></i></button>`}

                            <button onclick="edit(${i})" class="border-0 rounded-2 text-secondary fs-7 bg-secondary-subtle p-2 me-2">
                                <i class="fas fa-pen"></i>
                            </button>
                            <button onclick="Delete(${i})" class="delete-btn border-0 rounded-2 text-secondary fs-7 bg-secondary-subtle p-2 me-2">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>`;
    }

    // Update UI
    var contactListElement = document.getElementById("contactList");
    var noPersonElement = document.getElementById("noperson");

    if (blackbox === "" || contactList.length === 0) {
        if (noPersonElement) noPersonElement.classList.remove("d-none");
        if (contactListElement) contactListElement.innerHTML = `
            <div class="col-12">
                <div class="d-flex flex-column justify-content-center align-items-center text-secondary">
                    <span class="bg-secondary-subtle p-4 fs-3 rounded-3"><i class="fa-solid fa-address-book"></i></span>
                    <span class="my-2">No contacts found</span>
                    <span>Click "Add Contact" to get started</span>
                </div>
            </div>`;
    } else {
        if (noPersonElement) noPersonElement.classList.add("d-none");
        if (contactListElement) contactListElement.innerHTML = blackbox;
    }

    if (document.getElementById("total")) {
        document.getElementById("total").textContent = contactList.length;
        document.getElementById("all").textContent = `Manage and organize your ${contactList.length} contacts`;
        document.getElementById("FAVOURITES").textContent = favCounter;
        document.getElementById("EMERGENCY").textContent = emerCounter;
    }
}

function togglefav(index) {
    var types = contactList[index].type;
    var x = types.indexOf("Favorite");
    if (x == -1) {
        contactList[index].type.push("Favorite");
    } else {
        contactList[index].type.splice(x, 1);
    }

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContact();
}
function toggleEmr(index) {
    var types = contactList[index].type;
    var x = types.indexOf("Emergency");
    if (x == -1) {
        contactList[index].type.push("Emergency");
    } else {
        contactList[index].type.splice(x, 1);
    }

    localStorage.setItem("contacts", JSON.stringify(contactList));

    displayContact();
}

document.addEventListener('click', function (event) {
    if (event.target === getContactForm) {
        closeContact();
    }
});
