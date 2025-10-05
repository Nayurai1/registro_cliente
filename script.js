// Obtener elementos del formulario
const formulario = document.getElementById('formularioCliente');
const nombres = document.getElementById('nombres');
const apellidos = document.getElementById('apellidos');
const cedula = document.getElementById('cedula');
const celular = document.getElementById('celular');
const correo = document.getElementById('correo');
const direccion = document.getElementById('direccion');
const mensajeExito = document.getElementById('mensajeExito');

// Función para validar solo letras
function validarSoloLetras(texto) {
    const patron = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return patron.test(texto);
}

// Función para validar solo números
function validarSoloNumeros(texto) {
    const patron = /^[0-9]+$/;
    return patron.test(texto);
}

// Función para validar correo
function validarCorreo(texto) {
    return texto.includes('@');
}

// Función para mostrar error
function mostrarError(campo, mensaje) {
    const errorElemento = document.getElementById('error' + campo.charAt(0).toUpperCase() + campo.slice(1));
    errorElemento.textContent = mensaje;
    document.getElementById(campo).classList.add('error');
    document.getElementById(campo).classList.remove('valido');
}

// Función para limpiar error
function limpiarError(campo) {
    const errorElemento = document.getElementById('error' + campo.charAt(0).toUpperCase() + campo.slice(1));
    errorElemento.textContent = '';
    document.getElementById(campo).classList.remove('error');
    document.getElementById(campo).classList.add('valido');
}

// Función para limpiar todos los errores
function limpiarTodosLosErrores() {
    limpiarError('nombres');
    limpiarError('apellidos');
    limpiarError('cedula');
    limpiarError('celular');
    limpiarError('correo');
    limpiarError('direccion');
}

// Envío del formulario
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();
    
    // Limpiar errores anteriores
    limpiarTodosLosErrores();
    
    let formularioValido = true;
    
    // Validar nombres
    if (nombres.value === '') {
        mostrarError('nombres', 'Este campo es obligatorio');
        formularioValido = false;
    } else if (!validarSoloLetras(nombres.value)) {
        mostrarError('nombres', 'Solo se permiten letras');
        formularioValido = false;
    }
    
    // Validar apellidos
    if (apellidos.value === '') {
        mostrarError('apellidos', 'Este campo es obligatorio');
        formularioValido = false;
    } else if (!validarSoloLetras(apellidos.value)) {
        mostrarError('apellidos', 'Solo se permiten letras');
        formularioValido = false;
    }
    
    // Validar cédula
    if (cedula.value === '') {
        mostrarError('cedula', 'Este campo es obligatorio');
        formularioValido = false;
    } else if (!validarSoloNumeros(cedula.value)) {
        mostrarError('cedula', 'Solo se permiten números');
        formularioValido = false;
    } else if (cedula.value.length !== 10) {
        mostrarError('cedula', 'Debe tener exactamente 10 dígitos');
        formularioValido = false;
    }
    
    // Validar celular
    if (celular.value === '') {
        mostrarError('celular', 'Este campo es obligatorio');
        formularioValido = false;
    } else if (!validarSoloNumeros(celular.value)) {
        mostrarError('celular', 'Solo se permiten números');
        formularioValido = false;
    } else if (celular.value.length !== 10) {
        mostrarError('celular', 'Debe tener exactamente 10 dígitos');
        formularioValido = false;
    }
    
    // Validar correo
    if (correo.value === '') {
        mostrarError('correo', 'Este campo es obligatorio');
        formularioValido = false;
    } else if (!validarCorreo(correo.value)) {
        mostrarError('correo', 'El correo debe contener @');
        formularioValido = false;
    }
    
    // Validar dirección
    if (direccion.value === '') {
        mostrarError('direccion', 'Este campo es obligatorio');
        formularioValido = false;
    }
    
    // Solo registrar si todo es válido
    if (formularioValido) {
        mensajeExito.classList.remove('oculto');
        formulario.reset();
        
        // Limpiar todas las clases de validación
        document.querySelectorAll('input, textarea').forEach(function(elemento) {
            elemento.classList.remove('valido', 'error');
        });
        
        // Ocultar mensaje después de 3 segundos
        setTimeout(function() {
            mensajeExito.classList.add('oculto');
        }, 3000);
    }
});