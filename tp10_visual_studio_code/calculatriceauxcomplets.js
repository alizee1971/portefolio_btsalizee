function somme()
{
    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    var c = Number(a) + Number(b);
    document.getElementById("t3").value = c;

    
}
function soustraction()
{
    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    var c = Number(a) - Number(b);
    document.getElementById("t3").value = c;

    
}
function division()
{
    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    var c = Number(a) / Number(b);
    document.getElementById("t3").value = c;
    document.getElementById("t3").value = c;
    if (x ==0){
        value = 0;
    }
    else{
        document.getElementById("t3").value = c;
    }

    
}
function multiplication()
{
    var a = document.getElementById("t1").value;
    var b = document.getElementById("t2").value;
    var c = Number(a) * Number(b);
    document.getElementById("t3").value = c;

    
}
function pair()
{
	var x = document.getElementById("t1").value
	if (x % 2 ==0){
    	document.getElementById("pair").value = " Paire "
	}
	else{
    	document.getElementById("pair").value = " Impaire "
	}
}
function permuter()
{
    var x = document.getElementById("t1").value;
    var a = document.getElementById("t2").value;
    var b = document.getElementById("t1").value;
}
function reinitialiser()
{

}