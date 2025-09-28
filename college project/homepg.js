function myfunction(x) {
    let i;
    let j;
     for (i=x; i<=x; i++)
     {
        document.getElementById("subdiv"+i+"").style.display="inline-block";
        document.getElementById("div"+i+"").style.backgroundColor="rgb(8, 8, 75)";
        document.getElementById("div"+i+"").style.color="white";

        for (j=1; j < 9; j++)
        {
            if(j!==i)
            {
                document.getElementById("subdiv"+j+"").style.display="none";
                document.getElementById("div"+j+"").style.backgroundColor="#ccc";
                document.getElementById("div"+j+"").style.color="black";
            }  
        }
     }
}
