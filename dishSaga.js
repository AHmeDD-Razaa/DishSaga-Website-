// function myFunction(){
//     var menu = document.getElementById("divId")
// }


function openNav() {
    document.getElementById("divId").classList.add("on");
}

function closeNav() {
    document.getElementById("divId").classList.remove("on");
}
// Modal
function openModal(){
    var openModal = document.getElementById("modal")
openModal.classList.add("active")
}
function closeModal(){
    var closeModal = document.getElementById("modal")
    closeModal.classList.remove("active")
}