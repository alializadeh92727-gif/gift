const bznRosh = document.getElementById("bznrosh");
const modalBox = document.querySelector(".modal-box");

bznRosh.addEventListener("click", () => {
  modalBox.classList.add("hiden");
});

const mach = document.getElementById("mach");
const machOmad = document.querySelector(".mach-omad");
mach.addEventListener("click", () => {
  console.log("sdhjksa");
  machOmad.classList.add("visibale");
});

const halkardi = document.getElementById("halkardi");

halkardi.addEventListener("click", (event) => {
  alert("تاحالا ماچ به این گندگی دیده بودی؟😘😂");
  machOmad.classList.remove("visibale");
});
