let todo = [];

let req = prompt("Enter your request:");

while(true)
{
    if(req == "quit")
    {
        console.log("quiting app");
        break;
    }

    if(req == "list"){
        for(let i=0; i<todo.length; i++)
        {
            console.log(i,todo[i]);

        }
    }
    else if(req == "add")
    {
        let task = prompt("Enter the task that you wnat to add");
        todo.push(task);
        console.log("task added");
    }
    else if(req == "delete")
    {
        let idx = prompt("Enter the index that you want to delete");
        todo.splice(idx , 1);
    }
    req = prompt("Enter your request:");
}

    for(let i=0; i<todo.length; i++)
        {
            console.log(i,todo[i]);

        }