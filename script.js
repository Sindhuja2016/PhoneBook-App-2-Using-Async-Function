
const STORAGE_KEY = "contacts";

// ✏️ Track Edit Mode
let editId = null;

// ==========================
// 📥 Get Contacts (Fake API)
// ==========================
async function getContacts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
      resolve(data);
    }, 300);
  });
}

// ==========================
// ➕ Add Contact
// ==========================
async function addContact(contact) {
  const contacts = await getContacts();

  contact.id = Date.now();
  contacts.push(contact);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

// ==========================
// ✏️ Update Contact
// ==========================
async function updateContact(id, updatedData) {
  const contacts = await getContacts();

  const updated = contacts.map(c =>
    c.id === id ? { ...c, ...updatedData } : c
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

// ==========================
// ❌ Delete Contact
// ==========================
async function deleteContact(id) {
  const contacts = await getContacts();

  const filtered = contacts.filter(c => c.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

// ==========================
// 📋 Display Contacts
// ==========================
async function displayContacts(data = null) {
  const contacts = data || await getContacts();

  const list = document.getElementById("contactList");
  list.innerHTML = "";
  if (!list) {
  console.error("❌ contactList not found");
  return;
}

  if (contacts.length === 0) {
    list.innerHTML = "<p>No contacts found</p>";
    return;
  }

  contacts.forEach(contact => {
    list.innerHTML += `
      <div class="contact">
        <span>${contact.name} - ${contact.phone}</span>
        <div>
          <button onclick="handleEdit(${contact.id})">✏️</button>
          <button onclick="handleDelete(${contact.id})">❌</button>
        </div>
      </div>
    `;
  });
}


// ➕ Handle Add / Update

async function handleAdd() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
    if (name.length < 4) {
    alert("Name must be at least 4 characters");
    return;
  }

  const phoneRegex = /^[0-9]{10}$/;

  if (!phoneRegex.test(phone)) {
    alert("Phone number must be exactly 10 digits");
    return;
  }

  if (!name || !phone) {
    alert("Name and Phone are required");
    return;
  }

  if (editId) {
    await updateContact(editId, { name, phone });
    editId = null;
    document.getElementById("addBtn").innerText = "Add";
  } else {
    await addContact({ name, phone });
  }

  clearInputs();

  await displayContacts();
}

// ✏️ Handle Edit
async function handleEdit(id) {
  const contacts = await getContacts();
  const contact = contacts.find(c => c.id === id);

  document.getElementById("name").value = contact.name;
  document.getElementById("phone").value = contact.phone;

  editId = id;
  document.getElementById("addBtn").innerText = "Update";
}

// ❌ Handle Delete

async function handleDelete(id) {
  const confirmDelete = confirm("Are you sure you want to delete?");
  if (!confirmDelete) return;

  await deleteContact(id);
  displayContacts();
}


// 🔍 Search Contact

async function searchContact() {
  const value = document.getElementById("search").value.toLowerCase();

  const contacts = await getContacts();

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(value) ||
    c.phone.includes(value)
  );

  displayContacts(filtered);
}


// 🧹 Clear Inputs

function clearInputs() {
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
}

window.handleEdit = handleEdit;
window.handleDelete = handleDelete;

// 🚀 Initial Load

window.onload = () => {
  displayContacts();
};