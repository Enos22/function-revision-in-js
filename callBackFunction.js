function doTask(task, callback){
    console.log("doing:", task);
    callback();
}
function sayDone(){
    console.log("Task done succesfully!");

}
doTask("Help reach out to Thomas on matters of restocking!", sayDone);