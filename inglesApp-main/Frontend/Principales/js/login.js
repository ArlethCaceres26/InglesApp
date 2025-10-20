document.addEventListener("DOMContentLoaded", (event) => {
  // Tu código de inicialización va aquí
  document
    .getElementById("loginForm")
    .addEventListener("submit", function (event) {
      event.preventDefault();
      iniciarSesion();
    });
});

let intentosFallidos = 0;
let bloquearBoton = false;

function mostrarMensajeError(mensaje) {
  alert(mensaje);
}

async function iniciarSesion() {
  if (bloquearBoton) {
    mostrarMensajeError(
      "Has excedido el número de intentos. Por favor, espera 30 segundos antes de volver a intentarlo."
    );
    return;
  }
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    // Asegúrate de que la variable response se define aquí dentro del try block
    const response = await fetch("http://localhost:8800/api/auth/auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        correo: email,
        contrasena: password,
      }),
    });

    if (!response.ok) {
      // Manejo de respuesta no exitosa
      throw new Error("Error en la solicitud de inicio de sesión");
    }

    // Si la respuesta es exitosa, procesar el JSON
    const data = await response.json();

    // console.log("Respuesta del servidor:", data);

    // Utiliza data.id en lugar de data.usuarioId
    if (!data.id) {
      console.error("El ID del usuario está indefinido:", data.id);
      mostrarMensajeError("Error al obtener el ID del usuario.");
      return; // Detener la ejecución si no hay un 'id'
    }

    // Ahora usa data.id para la redirección
    if (data.rol === "Admin") {
      window.location.href = `../../UsuarioRol/Admin/html/modulos.html?usuarioId=${data.id}`;
    } else if (data.rol === "Profesor") {
      window.location.href = `../../UsuarioRol/Docente/html/index.html?usuarioId=${data.id}`;
    } else if (data.rol === "Alumno") {
      window.location.href = `../../UsuarioRol/Estudiante/html/indexEstudiante.html?usuarioId=${data.id}`;
    }
  } catch (error) {
    // Manejo de cualquier error que ocurra durante la solicitud fetch
    console.error("Error en la solicitud:", error);
    mostrarMensajeError("Error al procesar la solicitud de inicio de sesión.");
  }
}
