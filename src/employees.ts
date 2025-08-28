interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
};

//findEmployeeByName
function getAllEmployees(employees: Employee[]): Employee[] {
    return employees;
}

console.log(getAllEmployees([
    { id: 1, name: "John Doe", position: "Software Engineer", salary: 60000 },
    { id: 2, name: "Jane Smith", position: "Project Manager", salary: 80000 },
    { id: 3, name: "Alice Johnson", position: "UX Designer", salary: 70000 }
]));
