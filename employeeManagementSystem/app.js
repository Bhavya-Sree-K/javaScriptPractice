import readline from "node:readline";

const r1=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
const employees=[];

function addEmployee(){
    r1.question("enter employee id:",function(id){
   r1.question( "enter employee name:",function(name){
       r1.question( "enter employee age:",function(age){
           r1.question( "enter employee salary:",function(salary){
const employee={
    id:Number(id),
    name:name,
    age:Number(age),
    salary:Number(salary)
            };
employees.push(employee);

console.log("Employee added successfully");
console.log(employees);   
showMenu();     
 })
 })    
})
})
}
function listEmployee(){
    if(employees.length===0){
        console.log("No employees found");
    }
    else{
        console.log("Employee list:");
        for(const employee of employees){
            console.log(employee);
        }
    }
    showMenu()
}
function searchEmployee(){
    r1.question("enter the employee id:",function(id){
        const employee=employees.find(emp=>emp.id===Number(id));
        if(employee){
            console.log("Employee found:",employee);
        }
        else{
            console.log("Employee not found");
        }
        showMenu();
    });
}
function updateEmployee(){
    r1.question("Enter the employee id:",function(id){
    const employee=employees.find(emp=>emp.id===Number(id));
    if(employee){
        r1.question("Enter the new salrary : ",function(salary){
            employee.salary=Number(salary);
            console.log("Updated salary successfully");
            console.log(employee);
            showMenu();
        });
    }
    else{
        console.log("Employee not found");
        showMenu();
    }
    
    });
}
function deleteEmployee(){
    r1.question("Enter the employee id:",function(id){
        const index=employees.findIndex(emp=>emp.id===Number(id));
        if(index!==-1){
            employees.splice(index,1);
            console.log("Deleted successfully");
            showMenu();
        }
        else{
            console.log("Employee not found");
            showMenu();
        }
    });
}
function showMenu() {
    console.log("\n===== EMPLOYEE MANAGEMENT SYSTEM =====");
    console.log("1. Add Employee");
    console.log("2. Update Employee");
    console.log("3. Delete Employee");
    console.log("4. Search Employee");
    console.log("5. List Employees");
    console.log("6. Exit");
    r1.question("Enter your choice:",function(choice){

    switch(Number(choice)){
        case 1:
            addEmployee();
            break;
        case 2:
            updateEmployee();
            break;
        case 3:
            deleteEmployee();
            break;
        case 4:
            searchEmployee();
            break;
        case 5:
            listEmployee();
            break;
        case 6:
            console.log("Exiting...");
            r1.close();
            break; 
        default:
            console.log("Invalid chioce");
            showMenu();
            break;   
    }
})
}
showMenu();
