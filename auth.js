function login(){
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  firebase.auth().signInWithEmailAndPassword(email, password)
    .then(() => {
      alert("Muvaffaqiyatli kirdi!");
      window.location.href = "student.html";
    })
    .catch((error) => {
      alert(error.message);
    });
}