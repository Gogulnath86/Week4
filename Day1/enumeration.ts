enum Environment{
    LOCAL,
    DEVELOPMENT,
    STAGING,
    PRODUCTION
}

function runTests(env : Environment):void
{
    if(env === 0)
    {  
         console.log("The environment is LOCAL");
    }

    else if(env ===1)
    {
        console.log("The environment is DEVELOPMENT");
        
    }
    else if(env ===2)
    {
        console.log("The environment is STAGING");
        
    }
    else if(env ===3)
    {
        console.log("The environment is PRODUCTION");
        
    }
    else
    {
        console.log("There is no environment");
        
    }

   
}

runTests(Environment.LOCAL);
runTests(Environment.DEVELOPMENT);
runTests(Environment.STAGING);
runTests(Environment.PRODUCTION);
