const { obtenerClientes, insertarCliente, actualizarClientes, eliminarClientes } = require('./clientes'); // Importamos las funciones del archivo clientes.js

const btnGuardar = document.getElementById('btnGuardar');
const btnLimpiar = document.getElementById('btnLimpiar');
const tablaClientes = document.getElementById('tablaClientes');

const nombre = document.getElementById('nombre');
const apellido = document.getElementById('apellido');
const telefono = document.getElementById('telefono');
const correo = document.getElementById('correo');
const ciudad = document.getElementById('ciudad');
let idEditar = null;

btnGuardar.addEventListener('click', function() {
  if (!nombre.value || !apellido.value || !telefono.value || !correo.value || !ciudad.value) {
    alert('Por favor, completa todos los campos antes de guardar.');
    return;
  }

  if (idEditar === null) {
    insertarCliente(nombre.value, apellido.value, telefono.value, correo.value, ciudad.value, function(error, resultados) {
      if (error) {
        console.error('Error al insertar cliente:', error);
        alert('Error al guardar el cliente. Revisa la consola de DevTools.');
        return;
      }
      alert('Cliente guardado exitosamente.');
      limpiarCampos();
      cargarClientes();
    });
  } else {
    actualizarClientes(idEditar, nombre.value, apellido.value, telefono.value, correo.value, ciudad.value, function(error, resultados) {
      if (error) {
        console.error('Error al actualizar cliente:', error);
        alert('Error: ' + error.message);
        return;
      }
      alert('Cliente actualizado exitosamente.');
      limpiarCampos();
      idEditar = null;
      btnGuardar.textContent = 'Guardar';
      btnGuardar.classList.remove('btn-warning');
      btnGuardar.classList.add('btn-success');
      cargarClientes();
    });
  }
});

btnLimpiar.addEventListener('click', function() {
  limpiarCampos();
  idEditar = null;
  btnGuardar.textContent = 'Guardar';
  btnGuardar.classList.remove('btn-warning');
  btnGuardar.classList.add('btn-success');
});

function limpiarCampos() {
  nombre.value = '';
  apellido.value = '';
  telefono.value = '';
  correo.value = '';
  ciudad.value = '';
}

function cargarClientes() {
  obtenerClientes(function(error, resultados) {
    if (error) {
      console.error('Error al obtener clientes:', error);
      alert('Error al cargar los datos: ' + (error.message || error));
      return;
    }

    tablaClientes.innerHTML = '';

    resultados.forEach(function(cliente) {
      let fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${cliente.id}</td>
        <td>${cliente.nombre}</td>
        <td>${cliente.apellido}</td>
        <td>${cliente.telefono}</td>
        <td>${cliente.correo}</td>
        <td>${cliente.ciudad}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editarCliente(${cliente.id}, '${cliente.nombre}', '${cliente.apellido}', '${cliente.telefono}', '${cliente.correo}', '${cliente.ciudad}')">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="eliminarCliente(${cliente.id})">Eliminar</button>
        </td>
      `;
      tablaClientes.appendChild(fila);
    });

    console.log('Clientes cargados:', resultados.length);
  });
}

function editarCliente(id, nombreValue, apellidoValue, telefonoValue, correoValue, ciudadValue) {
  idEditar = id;
  nombre.value = nombreValue;
  apellido.value = apellidoValue;
  telefono.value = telefonoValue;
  correo.value = correoValue;
  ciudad.value = ciudadValue;

  btnGuardar.textContent = 'Actualizar';
  btnGuardar.classList.remove('btn-success');
  btnGuardar.classList.add('btn-warning');
}

function eliminarCliente(id) {
  let confirmacion = confirm('¿Estás seguro de que deseas eliminar este cliente?');
  if (!confirmacion) {
    return;
  }

  eliminarClientes(id, function(error, resultados) {
    if (error) {
      console.error('Error al eliminar cliente:', error);
      alert('Error: ' + error.message);
      return;
    }
    alert('Cliente eliminado exitosamente.');
    cargarClientes();
  });
}

cargarClientes();

