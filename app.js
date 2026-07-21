$(document).ready(function () {
    $('#btnCargar').click(function () {
        let endpoint = $('#selectorDatos').val();
        
        if (!endpoint) {
            alert("Por favor, seleccione un tipo de dato en el menú.");
            return;
        }
        
        cargarDatosAPI(endpoint);
    });

    function cargarDatosAPI(endpoint) {
        let url = `https://jsonplaceholder.typicode.com/${endpoint}`;

        $.ajax({
            url: url,
            type: 'GET',
            success: function (data) {
                renderizarTabla(data, endpoint);
            },
            error: function () {
                alert("Ocurrió un error al cargar los datos desde la API.");
            }
        });
    }

    function renderizarTabla(data, endpoint) {
        if ($.fn.DataTable.isDataTable('#tablaDatos')) {
            $('#tablaDatos').DataTable().destroy();
            $('#tablaDatos').empty(); 
        }

        let columnasConfig = [];
        
        if (endpoint === 'users') {
            columnasConfig = [
                { title: "ID", data: "id" },
                { title: "Nombre", data: "name" },
                { title: "Usuario", data: "username" },
                { title: "Email", data: "email" },
                { title: "Sitio Web", data: "website" }
            ];
        } else if (endpoint === 'posts') {
            columnasConfig = [
                { title: "ID", data: "id" },
                { title: "Título", data: "title" },
                { title: "Cuerpo", data: "body" }
            ];
        } else if (endpoint === 'comments') {
            columnasConfig = [
                { title: "ID", data: "id" },
                { title: "Nombre", data: "name" },
                { title: "Email", data: "email" }
            ];
        }

        $('#tablaDatos').DataTable({
            data: data,
            columns: columnasConfig,
            language: {
                url: '//cdn.datatables.net/plug-ins/1.13.6/i18n/es-ES.json'
            }
        });
    }

    $('#btnCancelar').click(function () {
        limpiarFormulario();
    });

    $('#btnGuardar').click(function (e) {
        e.preventDefault(); 

        if (validarFormulario()) {
            let nuevoUsuario = {
                nombre: $('#nombre').val(),
                usuario: $('#usuario').val(),
                fecha: $('#fecha').val(),
                email: $('#email').val(),
                sitioWeb: $('#sitioWeb').val()
            };
            
            console.log("Objeto creado:", nuevoUsuario);
            alert("¡Envío de datos correcto! (Simulación)");
            limpiarFormulario();
            window.location.href = 'index.html';
        }
    });

    function limpiarFormulario() {
        $('#formUsuario')[0].reset();
        $('.form-control').removeClass('is-invalid');
    }

    function validarFormulario() {
        let esValido = true;
        
        $('.form-control').removeClass('is-invalid');

        if ($('#nombre').val().trim() === "") {
            $('#nombre').addClass('is-invalid');
            esValido = false;
        }

        if ($('#usuario').val().trim() === "") {
            $('#usuario').addClass('is-invalid');
            esValido = false;
        }

        if ($('#fecha').val() === "") {
            $('#fecha').addClass('is-invalid');
            esValido = false;
        }

        let email = $('#email').val().trim();
        let regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
        if (email === "" || !regexEmail.test(email)) {
            $('#email').addClass('is-invalid');
            esValido = false;
        }
        
        return esValido;
    }

});