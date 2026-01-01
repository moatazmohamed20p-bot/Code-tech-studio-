import { db } from "./firebase.js";
import { collection, getDocs } from
"https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const projectsDiv = document.getElementById("projects");

const snapshot = await getDocs(collection(db, "projects"));

snapshot.forEach(doc => {
  const data = doc.data();
  projectsDiv.innerHTML += `
    <div class="project">
      <img src="${data.image}">
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
    </div>
  `;
});