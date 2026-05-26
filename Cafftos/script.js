const botonesPedido = document.querySelectorAll(".pedido");

const saborCatppuccino = document.querySelector("#saborcappu");

botonesPedido.forEach((boton, index) => {

    boton.addEventListener("click", () => {

        if(index === 0 && saborCatppuccino.value === ""){

            alert("Elegí un michi sabor");

        }
        else{

            alert("Tu michi-pedido ha sido ingresado correctamente, aguarde a ser llamado");

        }

    });

});