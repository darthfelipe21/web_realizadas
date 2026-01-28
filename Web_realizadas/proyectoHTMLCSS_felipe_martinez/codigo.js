const form = document.getElementById('logueo');

function validarCuenta(evento) {
    evento.preventDefault(); // Evita que se recargue la página al enviar

    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;

    // Verificar si el usuario y la contraseña coinciden con el JSON
    fetch('user_pass.json')
        .then(response => response.json())
        .then(data => {
            const usuarios = data.usuarios;

            // Verificar si el usuario y la contraseña coinciden con el JSON
            const usuarioEncontrado = usuarios.find(user => user.usuario === usuario && user.contraseña === contrasena);

            if (usuarioEncontrado) {
                sessionStorage.setItem('auth', true);
                location.href = "./index.html";
            } else {
                alert("Usuario o contraseña incorrecta");
            }
        })
        .catch(error => {
            console.error('Error al cargar el archivo JSON:', error);
        });
}

form.addEventListener("submit", validarCuenta);

// Logout

        // Función para realizar el logout
        function logout() {
            // Limpiar el localStorage
            localStorage.clear();

            // Redireccionar a la página de login
            window.location.href = "./login.html";
        }

        // Evento click para el botón de logout
        document.getElementById('logout-button').addEventListener('click', function(event) {
            // Evitar el comportamiento predeterminado del enlace
            event.preventDefault();

            // Realizar el logout
            logout();
        });

