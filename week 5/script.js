// ==========================================
// FIREBASE SETUP
// ==========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";

import {
    getDatabase,
    ref,
    set,
    get,
    remove
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyAvyCnaLVabORj8zxvlXkfA7ISCf5n7n7c",
    authDomain: "shrawan-s-project-f9d07.firebaseapp.com",
    projectId: "shrawan-s-project-f9d07",
    storageBucket: "shrawan-s-project-f9d07.firebasestorage.app",
    messagingSenderId: "655401440705",
    appId: "1:655401440705:web:d0e95d1d07d8e1b2a14b40"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

console.log("Firebase Connected:", db);

// =====================
// SUBMIT USER
// =====================

function handleSubmitForm() {

    const data = {
        userId: document.getElementById("form-id").value,
        username: document.getElementById("form-username").value,
        email: document.getElementById("form-email").value,
        contact: document.getElementById("form-contact").value,
        address: document.getElementById("form-address").value,
        gender: document.getElementById("form-gender").value,
        age: document.getElementById("form-age").value,
        nationality: document.getElementById("form-nationality").value,
        role: document.getElementById("form-role").value,
        status: document.getElementById("form-status").value
    };

    if(data.userId === ""){
        alert("Enter User ID");
        return;
    }

    set(ref(db, "users/" + data.userId), data)

    .then(() => {

        alert("Form Submitted Successfully");

        clearFormInputs();

        readAllUsers();

    })

    .catch(error => {

        console.error(error);

        alert("Submission Failed");

    });

}
// =====================
// READ ALL USERS
// =====================

function readAllUsers(){

    get(ref(db,"users"))
    .then(snapshot=>{

        if(!snapshot.exists()){

            console.log("No Users Found");
            return;
        }

        console.clear();

        console.log(
            "========= ALL USERS ========="
        );

        snapshot.forEach(child=>{

            console.group(
                "Child Node : " + child.key
            );

            console.table(child.val());

            console.groupEnd();

        });

    });

}

// =====================
// VIEW USER
// =====================

function viewUser(){

    const id =
    document.getElementById("search-id").value;

    get(ref(db,"users/"+id))
    .then(snapshot=>{

        const display =
        document.getElementById(
            "display-result"
        );

        if(snapshot.exists()){

            display.innerText =
            JSON.stringify(
                snapshot.val(),
                null,
                2
            );

        }else{

            display.innerText =
            "User Not Found";

        }

    });

}

// =====================
// DELETE USER
// =====================

function deleteUser(){

    const id =
    document.getElementById("remove-id").value;

    remove(ref(db,"users/"+id))
    .then(()=>{

        alert(
            "User Deleted Successfully"
        );

    })
    .catch(error=>{

        console.error(error);

    });

}

// =====================
// CREATE 10 USERS
// =====================

function createTenUsers(){

    for(let i=1;i<=10;i++){

        set(ref(db,"users/"+i),{

            userId:i,
            username:"Student "+i,
            email:"student"+i+"@gmail.com",
            contact:"98000000"+i,
            address:"Kathmandu",
            gender:i%2===0 ? "Female":"Male",
            age:18+i,
            nationality:"Nepali",
            role:"Student",
            status:"Active"

        });

    }

    alert("10 Users Created");

    readAllUsers();
}

// =====================
// GLOBAL FUNCTIONS
// =====================

window.handleSubmitForm =
handleSubmitForm;

window.readAllUsers =
readAllUsers;

window.viewUser =
viewUser;

window.deleteUser =
deleteUser;

window.createTenUsers =
createTenUsers;