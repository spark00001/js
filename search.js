var sysoutput = "";
function searchdb(){
var search = document.getElementById("usrsearch").value;
switch(search.toLowerCase().trim()){
case "amaran":
sysoutput = jailerjs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "anbil avan":
sysoutput = anbilavanjs();
document.getElementById("export").innerHTML=sysoutput;
break;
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
case "jailer":
sysoutput = jailerjs();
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
case "chernobyl":
sysoutput = chernobyljs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "written and directed by god":
sysoutput = writtenanddirectedbygodjs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "blast":
sysoutput = blastjs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "genz":
sysoutput = genzjs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "when life gives you tangerines":
sysoutput = whenlifegivesyoutangerinesjs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "hachiko":
sysoutput = hachikojs();
document.getElementById("export").innerHTML=sysoutput;
break;
case "xo kitty":
case "xo kitty season 1":
case "xo kitty season 2":
case "xo kitty season 3":
case "xo kitty 1":
case "xo kitty 2":
case "xo kitty 3":
case "xokitty1":
case "xokitty2":
case "xokitty3":
sysoutput = xokittyjs();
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
