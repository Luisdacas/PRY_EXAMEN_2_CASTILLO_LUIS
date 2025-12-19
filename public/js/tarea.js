
var tarea = [
    {
        titulo: "Estudiar JS",
        estado: false,
        fn_estado: function () {
            if (this.estado) {
                return "COMPLETADO";
            } else {
                return "PENDIENTE";
            }
        }
    },
    {
        titulo: "Hacer Deber",
        estado: true,
        fn_estado: function () {
            if (this.estado) {
                return "COMPLETADO";
            } else {
                return "PENDIENTE";
            }
        }
    },
    {
        titulo: "Leer",
        estado: false,
        fn_estado: function () {
            if (this.estado) {
                return "COMPLETADO";
            } else {
                return "PENDIENTE";
            }
        }
    }
]
var btn_mostrar_tareas = document.getElementById('btn_mostrar_tareas');
var btn_contados = document.getElementById('btn_contados');

btn_mostrar_tareas.addEventListener('click', function (event) {
    mostrarTabla();
});

btn_contados.addEventListener('click', function(event){
    contarCompletadas();
    contarPendientes();
});

function mostrarTabla() {
    let tabla_mostrar = document.getElementById('tabla_mostrar');
    tarea.forEach(function (tarea) {
        let tr = document.createElement('tr');
        let td1 = document.createElement('td');
        td1.textContent = tarea.titulo;
        let td2 = document.createElement('td');
        td2.textContent = tarea.fn_estado();
        tabla_mostrar.appendChild(tr);
        tr.appendChild(td1);
        tr.appendChild(td2);
    })

}

function contarPendientes() {
    var txt_pendientes = document.getElementById('txt_pendientes');
    let pendiente = 0;
    tarea.forEach(function (tarea) {
        if(tarea.estado==false){
            pendiente++;
        }
    })
    txt_pendientes.innerHTML = pendiente;
    console.log("Pendiente"+pendiente);

}

function contarCompletadas() {
    var txt_completas = document.getElementById('txt_completas');
    let completa = 0;
    tarea.forEach(function (tarea) {
        if(tarea.estado==true){
            completa++;
        }
    })
    txt_completas.innerHTML = completa;
    console.log("Completo"+completa);
}