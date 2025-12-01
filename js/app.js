// ==============================
// Evento DOMContentLoaded
// ==============================
window.addEventListener('DOMContentLoaded', () => {
    alert('Bienvenido a la página de Funciones Flecha en JavaScript');
});


// ==============================
// Ejercicio 1: Mostrar texto
// ==============================
const mostrarTexto = () => {
    const input = document.getElementById('inputTexto');
    const texto = input ? input.value.trim() : '';

    if (!texto) return alert('Por favor, ingrese un texto');

    alert(`Texto ingresado: ${texto}`);
    if (input) input.value = '';
};

// ==============================
// Ejercicio 2: Agregar texto a la lista
// ==============================
const formLista = document.getElementById('form');
const lista = document.getElementById('lista');

if (formLista && lista) {
    formLista.addEventListener('submit', (e) => {
        e.preventDefault();

        const textoInput = document.getElementById('texto');
        const texto = textoInput ? textoInput.value.trim() : '';
        if (!texto) return alert('Por favor, ingrese un texto');

        const li = document.createElement('li');
        li.textContent = texto;
        lista.appendChild(li);

        formLista.reset();
    });
}

// ==============================
// Ejercicio 5b: Invertir texto (opcional si existe el formulario)
// ==============================
const formInvertir = document.getElementById('formInvertir');
const resultadoInvertir = document.getElementById('resultadoInvertir');

if (formInvertir && resultadoInvertir) {
    formInvertir.addEventListener('submit', (e) => {
        e.preventDefault();

        const textoEl = document.getElementById('textoInvertir');
        const texto = textoEl ? textoEl.value.trim() : '';

        if (!texto) {
            resultadoInvertir.textContent = 'Debe ingresar un texto';
            return;
        }

        const invertirTexto = (t) => t.split('').reverse().join('');

        resultadoInvertir.textContent = `Texto invertido: ${invertirTexto(texto)}`;
        formInvertir.reset();
    });
}

// ==============================
// Ejercicio 3: Sumar con función flecha
// ==============================
const form2 = document.getElementById('form2');

if (form2) {
    form2.addEventListener('submit', (e) => {
        e.preventDefault();

        const num1 = parseFloat(document.getElementById('num1').value);
        const num2 = parseFloat(document.getElementById('num2').value);
        const resultado = document.getElementById('resultado');

        if (isNaN(num1) || isNaN(num2)) {
            return alert('Por favor, ingrese números válidos');
        }

        const sumar = (a, b) => a + b;

        if (resultado) resultado.textContent = `Resultado: ${sumar(num1, num2)}`;
        form2.reset();
    });
}

// ==============================
// Ejercicio 5: Contar vocales
// ==============================
const formVocales = document.getElementById('formVocales');
const resultadoVocales = document.getElementById('resultadoVocales');

if (formVocales) {
    formVocales.addEventListener('submit', (e) => {
        e.preventDefault();

        const texto = document.getElementById('textoVocales').value.trim();

        if (!texto) {
            resultadoVocales.textContent = 'Debe ingresar un texto';
            return;
        }

        const contarVocales = (t) =>
            (t.match(/[aeiouáéíóú]/gi) || []).length;

        resultadoVocales.textContent = `Número de vocales: ${contarVocales(texto)}`;

        formVocales.reset();
    });
}


// Ejercicio 4: Formulario con validaciones
const formRegistro = document.getElementById('formRegistro');

if (formRegistro) {
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    const errorNombre = document.getElementById('errorNombre');
    const errorEmail = document.getElementById('errorEmail');
    const errorPassword = document.getElementById('errorPassword');

    const contenedorUsuarios = document.getElementById('usuarios');

    const validarNombre = () => {
        if (!nombre) return true;
        if (nombre.value.trim().length < 3) {
            if (errorNombre) errorNombre.textContent = 'El nombre debe tener al menos 3 caracteres';
            return false;
        }
        if (errorNombre) errorNombre.textContent = '';
        return true;
    };

    const validarEmail = () => {
        if (!email) return true;
        const regex = /^\S+@\S+\.\S+/;
        if (!regex.test(email.value.trim())) {
            if (errorEmail) errorEmail.textContent = 'Ingrese un email válido';
            return false;
        }
        if (errorEmail) errorEmail.textContent = '';
        return true;
    };

    const validarPassword = () => {
        if (!password) return true;
        if (password.value.length < 6) {
            if (errorPassword) errorPassword.textContent = 'La contraseña debe tener al menos 6 caracteres';
            return false;
        }
        if (errorPassword) errorPassword.textContent = '';
        return true;
    };

    // Validación en tiempo real
    if (nombre) nombre.addEventListener('input', validarNombre);
    if (email) email.addEventListener('input', validarEmail);
    if (password) password.addEventListener('input', validarPassword);

    const agregarUsuario = (usuario) => {
        if (!contenedorUsuarios) return;
        const card = document.createElement('div');
        card.className = 'user-card';
        card.innerHTML = `
            <strong>${usuario.nombre}</strong><br>
            ${usuario.email}
        `;
        contenedorUsuarios.appendChild(card);
    };

    formRegistro.addEventListener('submit', (e) => {
        e.preventDefault();

        const validNombre = validarNombre();
        const validEmail = validarEmail();
        const validPassword = validarPassword();

        if (!validNombre || !validEmail || !validPassword) return;

        const usuario = {
            nombre: nombre ? nombre.value.trim() : '',
            email: email ? email.value.trim() : ''
        };

        agregarUsuario(usuario);
        formRegistro.reset();
    });
}
