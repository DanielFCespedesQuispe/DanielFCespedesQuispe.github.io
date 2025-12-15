// --- CONFIGURACIÓN DE LOGIN ---
const STORAGE_KEY = 'dashboard_users';
const SESSION_KEY = 'dashboard_session_active';

/**
 * Función que inicializa los listeners del formulario (se ejecuta en todas las páginas)
 */
document.addEventListener('DOMContentLoaded', () => {
    // Listener para la página de Registro
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            registrarUsuario();
        });
    }

    // Listener para la página de Login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            iniciarSesion();
        });
    }
});


/**
 * REGISTRO DE USUARIOS (Usando LocalStorage)
 */
function registrarUsuario() {
    const regUsuario = document.getElementById('regUsuario').value;
    const regPassword = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const regError = document.getElementById('regError');
    const regSuccess = document.getElementById('regSuccess');
    
    regError.style.display = 'none';
    regSuccess.style.display = 'none';

    if (regPassword !== confirmPassword) {
        regError.textContent = 'Las contraseñas no coinciden.';
        regError.style.display = 'block';
        return;
    }

    // Cargar usuarios existentes o inicializar array vacío
    let users = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

    // Verificar si el usuario ya existe
    if (users.some(user => user.username === regUsuario)) {
        regError.textContent = 'El nombre de usuario ya está en uso.';
        regError.style.display = 'block';
        return;
    }

    // Agregar nuevo usuario
    users.push({ 
        username: regUsuario, 
        password: regPassword // NOTA: En la vida real, NUNCA guardes contraseñas sin cifrar (hashing). 
    });

    // Guardar array actualizado en LocalStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

    // Mostrar éxito y redirigir
    regSuccess.textContent = '¡Registro exitoso!';
    regSuccess.style.display = 'block';
    setTimeout(() => {
        window.location.href = 'index.html'; // Redirigir al login
    }, 1500);
}


/**
 * INICIO DE SESIÓN
 */
function iniciarSesion() {
    const usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMsg');

    errorMsg.style.display = 'none';

    // Cargar usuarios
    let users = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

    // Buscar y validar credenciales
    const foundUser = users.find(user => 
        user.username === usuario && user.password === password
    );

    if (foundUser) {
        // Credenciales correctas: Marcar sesión como activa
        localStorage.setItem(SESSION_KEY, 'true');
        
        // Redirigir al contenido principal
        window.location.href = 'inicio.html';
    } else {
        // Credenciales incorrectas
        errorMsg.textContent = 'Usuario o contraseña incorrectos.';
        errorMsg.style.display = 'block';
    }
}


/**
 * PROTECCIÓN DE PÁGINA (Se llama desde el <body> de inicio.html)
 */
function protegerPagina() {
    const sessionActive = localStorage.getItem(SESSION_KEY);
    
    // Si no hay sesión activa, redirigir al login
    if (sessionActive !== 'true') {
        window.location.href = 'index.html';
    }
    // Si la sesión es activa, la página carga normalmente.
}


/**
 * CERRAR SESIÓN
 */
function cerrarSesion() {
    // Eliminar la marca de sesión activa
    localStorage.removeItem(SESSION_KEY);
    
    // Redirigir al login
    window.location.href = 'index.html';
}