function program(){
alert ("Hola vamos a ordenar números. Ingresa tres números.")
let num1 = parseFloat(prompt("Número 1: "));
let num2 = parseFloat(prompt("Número 2: "));
let num3 = parseFloat(prompt("Número 3: "));

while(num1==num2 || num1==num3 || num2==num3){
    alert("Los números no se puede repetir. Ingresa nuevamente tus números");
    num1 = parseFloat(prompt("Ingresa nuevamente Número 1: "));
    num2 = parseFloat(prompt("Ingresa nuevamente Número 2: "));
    num3 = parseFloat(prompt("Ingresa nuevamente Número 3: "));
}
    let numbers = [num1, num2, num3];
    let option = prompt("Selecciona la opción para ordenar los números: a.Ascendente b.Descendente");
    
    while(option !== "a" && option !== "b") {
    alert("Opción no válida. Elige a o b");
    option = prompt("Selecciona la opción para ordenar los números: a.Ascendente b.Descendente");
    }
        switch (option){
        case "a":
        numbers.sort((a,b) => a-b);
        alert("La forma ascendente es: " + numbers.join(" , ") );
        break;
        case "b":
        numbers.sort ((a,b) => b-a);
        alert("La forma descendente es: " + numbers.join(" , ") );
        break;
        
}
}
     










