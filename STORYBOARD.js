function showTab(tab){

let tabs = document.getElementsByClassName("tabContent");

for(let i=0;i<tabs.length;i++){
tabs[i].style.display="none";
}

document.getElementById(tab).style.display="block";

}