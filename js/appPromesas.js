/*
====================================
LOADER DE PUNTOS SALTANDO
====================================
*/
const mostrarLoader = (contenedor) => {
    const loader = document.createElement("div");
    loader.classList.add("loader-dots");
    loader.id = "loaderTemp";
    loader.innerHTML = `
        <div></div>
        <div></div>
        <div></div>
    `;
    contenedor.appendChild(loader);
};

const ocultarLoader = () => {
    const loader = document.getElementById("loaderTemp");
    if (loader) loader.remove();
};

/*
===========================================
EJERCICIO 1 - Mostrar texto usando una PROMESA
===========================================
*/
const mostrarTextoConPromesa = () => {
    const input = document.getElementById("inputTexto");
    const texto = input.value.trim();

    mostrarLoader(document.body);

    new Promise((resolve, reject) => {
        if (texto === "") {
            reject("Debe ingresar un texto");
        } else {
            setTimeout(() => resolve(texto), 1500);
        }
    })
    .then(msg => alert(`Mensaje recibido: ${msg}`))
    .catch(err => alert(err))
    .finally(() => {
        ocultarLoader();
        input.value = "";
    });
};

/*
===========================================
EJERCICIO 2 - Agregar texto a lista con PROMESA
===========================================
*/
const formLista = document.getElementById("form");
const lista = document.getElementById("lista");

if (formLista && lista) {
    formLista.addEventListener("submit", e => {
    e.preventDefault();

    const texto = document.getElementById("texto").value.trim();

    mostrarLoader(lista);

    const agregarItem = new Promise((resolve, reject) => {
        if (texto === "") {
            reject("El texto no puede estar vacío");
        } else {
            setTimeout(() => resolve(texto), 1200);
        }
    });

    agregarItem
        .then(txt => {
            const li = document.createElement("li");
            li.textContent = txt;
            lista.appendChild(li);
        })
        .catch(err => alert(err))
        .finally(() => {
            ocultarLoader();
            formLista.reset();
        });
    });
}

/*
====================================
EJERCICIO 3 - Suma con PROMESA
====================================
*/
const form2 = document.getElementById("form2");

if (form2) {
    form2.addEventListener("submit", e => {
    e.preventDefault();

    mostrarLoader(form2);

    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const resultado = document.getElementById("resultado");

    const sumarPromesa = new Promise((resolve, reject) => {
        if (isNaN(num1) || isNaN(num2)) {
            reject("Debe ingresar números válidos");
        } else {
            setTimeout(() => resolve(num1 + num2), 1500);
        }
    });

    sumarPromesa
        .then(suma => resultado.textContent = `Resultado: ${suma}`)
        .catch(err => alert(err))
        .finally(() => {
            ocultarLoader();
            form2.reset();
        });
    });
}

/*
====================================
EJERCICIO 5 - Contar Vocales con PROMESA
====================================
*/
const formVocales = document.getElementById("formVocales");
const resultadoVocales = document.getElementById("resultadoVocales");

if (formVocales && resultadoVocales) {
    formVocales.addEventListener("submit", e => {
        e.preventDefault();

        const texto = document.getElementById("textoVocales").value.trim();

        mostrarLoader(formVocales);

        const contarVocalesPromesa = new Promise((resolve, reject) => {
            if (texto === "") {
                reject("Debe ingresar un texto");
            } else {
                setTimeout(() => {
                    const vocales = (texto.match(/[aeiouáéíóú]/gi) || []).length;
                    resolve(vocales);
                }, 1500);
            }
        });

        contarVocalesPromesa
            .then(cantidad => resultadoVocales.textContent = `Número de vocales: ${cantidad}`)
            .catch(err => alert(err))
            .finally(() => {
                ocultarLoader();
                formVocales.reset();
            });
    });
}

/*
=================================================
EJERCICIO 4 - Formulario de registro con PROMESAS
=================================================
*/
const formRegistro = document.getElementById("formRegistro");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const password = document.getElementById("password");

const errorNombre = document.getElementById("errorNombre");
const errorEmail = document.getElementById("errorEmail");
const errorPassword = document.getElementById("errorPassword");

const contenedorUsuarios = document.getElementById("usuarios");

if (formRegistro && nombre && email && password) {

    // ---- PROMESAS DE VALIDACIÓN ----

    const validarNombreP = () => {
        return new Promise((resolve, reject) => {
            if (nombre.value.trim().length < 3) {
                reject("El nombre debe tener al menos 3 caracteres");
            } else {
                resolve();
            }
        });
    };

    const validarEmailP = () => {
        return new Promise((resolve, reject) => {
            const regex = /^\S+@\S+\.\S+/;
            if (!regex.test(email.value.trim())) {
                reject("El email no es válido");
            } else {
                resolve();
            }
        });
    };

    const validarPasswordP = () => {
        return new Promise((resolve, reject) => {
            if (password.value.length < 6) {
                reject("La contraseña debe tener al menos 6 caracteres");
            } else {
                resolve();
            }
        });
    };

    // ---- MANEJADOR DEL FORMULARIO ----

    formRegistro.addEventListener("submit", e => {
        e.preventDefault();

        mostrarLoader(formRegistro);

        Promise.all([validarNombreP(), validarEmailP(), validarPasswordP()])
            .then(() => {
                const usuario = {
                    nombre: nombre.value.trim(),
                    email: email.value.trim()
                };

                const card = document.createElement('div');
                card.className = 'user-card';
                card.innerHTML = `
                    <strong>${usuario.nombre}</strong><br>
                    ${usuario.email}
                `;
                contenedorUsuarios.appendChild(card);

                formRegistro.reset();
                if (errorNombre) errorNombre.textContent = "";
                if (errorEmail) errorEmail.textContent = "";
                if (errorPassword) errorPassword.textContent = "";

                alert("Usuario registrado correctamente");
            })
            .catch(err => {
                if (err === "El nombre debe tener al menos 3 caracteres") {
                    if (errorNombre) errorNombre.textContent = err;
                } else if (err === "El email no es válido") {
                    if (errorEmail) errorEmail.textContent = err;
                } else if (err === "La contraseña debe tener al menos 6 caracteres") {
                    if (errorPassword) errorPassword.textContent = err;
                }
                alert(err);
            })
            .finally(() => {
                ocultarLoader();
            });
    });
}