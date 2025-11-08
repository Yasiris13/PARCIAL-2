// Funciones especiales solicitadas en el proyecto

// 1. Suma de tres valores
document.getElementById('sumBtn').addEventListener('click', function() {
    // Obtener los valores de los inputs
    const num1 = parseFloat(document.getElementById('num1').value) || 0;
    const num2 = parseFloat(document.getElementById('num2').value) || 0;
    const num3 = parseFloat(document.getElementById('num3').value) || 0;
    
    // Calcular la suma
    const suma = num1 + num2 + num3;
    
    // Mostrar el resultado
    document.getElementById('sumResult').textContent = 
        `La suma de los valores constantes son: ${suma}`;
});

// 2. Cuadrado de un número
document.getElementById('squareBtn').addEventListener('click', function() {
    // Obtener el valor del input
    const num = parseFloat(document.getElementById('squareNum').value);
    
    // Verificar si se ingresó un número válido
    if (isNaN(num)) {
        document.getElementById('squareResult').textContent = 
            'Por favor, ingrese un número válido';
        return;
    }
    
    // Calcular el cuadrado
    const cuadrado = num * num;
    
    // Mostrar el resultado
    document.getElementById('squareResult').textContent = 
        `El cuadrado de ${num} es: ${cuadrado}`;
});

// 3. Promedio de calificaciones
document.getElementById('averageBtn').addEventListener('click', function() {
    // Obtener los valores de los inputs
    const nombre = document.getElementById('studentName').value.trim();
    const grade1 = parseFloat(document.getElementById('grade1').value);
    const grade2 = parseFloat(document.getElementById('grade2').value);
    const grade3 = parseFloat(document.getElementById('grade3').value);
    
    // Verificar si se ingresaron datos válidos
    if (!nombre) {
        document.getElementById('averageResult').textContent = 
            'Por favor, ingrese el nombre del estudiante';
        return;
    }
    
    if (isNaN(grade1) || isNaN(grade2) || isNaN(grade3)) {
        document.getElementById('averageResult').textContent = 
            'Por favor, ingrese calificaciones válidas';
        return;
    }
    
    // Calcular el promedio
    const promedio = (grade1 + grade2 + grade3) / 3;
    
    // Mostrar el resultado con dos decimales
    document.getElementById('averageResult').textContent = 
        `El promedio de ${nombre} es: ${promedio.toFixed(2)} puntos`;
});

// 4. Conversión de unidades (metros)
document.getElementById('convertBtn').addEventListener('click', function() {
    // Obtener el valor del input
    const metros = parseFloat(document.getElementById('meters').value);
    
    // Verificar si se ingresó un número válido
    if (isNaN(metros)) {
        document.getElementById('convertResult').textContent = 
            'Por favor, ingrese un valor válido en metros';
        return;
    }
    
    // Realizar las conversiones
    const centimetros = metros * 100;
    const kilometros = metros / 1000;
    
    // Formatear números con separadores de miles
    const formatNumber = (num) => {
        return num.toLocaleString('es-ES', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 3
        });
    };
    
    // Mostrar el resultado
    document.getElementById('convertResult').textContent = 
        `${formatNumber(metros)} metros equivalen a ${formatNumber(centimetros)} centímetros y ${formatNumber(kilometros)} kilómetros.`;
});

// 5. Comparación de dos valores
document.getElementById('compareBtn').addEventListener('click', function() {
    // Obtener los valores de los inputs
    const num1 = parseFloat(document.getElementById('compareNum1').value);
    const num2 = parseFloat(document.getElementById('compareNum2').value);
    
    // Verificar si se ingresaron números válidos
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById('compareResult').textContent = 
            'Por favor, ingrese dos números válidos';
        return;
    }
    
    // Verificar si los números son iguales
    if (num1 === num2) {
        document.getElementById('compareResult').textContent = 
            'Los números son iguales. Por favor, ingrese números diferentes.';
        return;
    }
    
    // Determinar cuál es mayor y cuál es menor
    const mayor = Math.max(num1, num2);
    const menor = Math.min(num1, num2);
    const diferencia = mayor - menor;
    
    // Mostrar el resultado
    document.getElementById('compareResult').textContent = 
        `El número mayor es ${mayor}, el menor es ${menor}, y su diferencia es ${diferencia}.`;
});

// Función para agregar controles de incremento/decremento a los inputs numéricos
function addNumberInputControls() {
    const numberInputs = document.querySelectorAll('input[type="number"]');
    
    numberInputs.forEach(input => {
        // Crear contenedor para los botones
        const container = document.createElement('div');
        container.className = 'number-input-container';
        
        // Mover el input al contenedor
        input.parentNode.insertBefore(container, input);
        container.appendChild(input);
        
        // Crear botones de incremento y decremento
        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'number-input-buttons';
        
        const incrementButton = document.createElement('button');
        incrementButton.type = 'button';
        incrementButton.className = 'number-input-button';
        incrementButton.innerHTML = '▲';
        incrementButton.addEventListener('click', () => {
            const step = parseFloat(input.step) || 1;
            input.value = (parseFloat(input.value) || 0) + step;
            // Disparar evento de cambio para actualizar cualquier dependencia
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });
        
        const decrementButton = document.createElement('button');
        decrementButton.type = 'button';
        decrementButton.className = 'number-input-button';
        decrementButton.innerHTML = '▼';
        decrementButton.addEventListener('click', () => {
            const step = parseFloat(input.step) || 1;
            input.value = (parseFloat(input.value) || 0) - step;
            // Disparar evento de cambio para actualizar cualquier dependencia
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });
        
        buttonsContainer.appendChild(incrementButton);
        buttonsContainer.appendChild(decrementButton);
        container.appendChild(buttonsContainer);
    });
}

// Inicializar los controles de número cuando se carga la página
document.addEventListener('DOMContentLoaded', addNumberInputControls);