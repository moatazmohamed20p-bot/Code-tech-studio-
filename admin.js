import { db } from "./firebase.js";
import { collection, addDoc } from
"https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

window.addProject = async function () {
  if (!title.value || !desc.value || !image.value) {
    alert("Fill all fields");
    return;
  }

  await addDoc(collection(db, "projects"), {
    title: title.value,
    desc: desc.value,
    image: image.value
  });

  alert("Project Added Successfully ✅");

  title.value = "";
  desc.value = "";
  image.value = "";
}