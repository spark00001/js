var sysoutput = "";
function searchdb(){
var search = document.getElementById("usrsearch").value;
switch(search.toLowerCase().trim()){
case "im game":
sysoutput = imgamejs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "irumudi":
sysoutput = irumudijs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "lenin pandiyan":
sysoutput = leninpandiyanjs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "jailer 2":
sysoutput = jailerjs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "ikk tu hoven mutiyare":
sysoutput = ikktuhovenmutiyarejs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "janata bar":
sysoutput = janatabarjs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "baththa":
sysoutput = baththajs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "adam project":
sysoutput = adamprojectjs();
document.getElementById("export").innerHTML=sysoutput;
break;
default:
sysoutput = livetvview();
document.getElementById("export").innerHTML=sysoutput;
break;
}
}
