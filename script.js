function abrirEditor(){

document.getElementById("home").style.display = "none"
document.getElementById("editor").style.display = "block"

}

function executar(){

let html = document.getElementById("html").value
let css = document.getElementById("css").value
let js = document.getElementById("js").value

let resultado = document.getElementById("resultado")

resultado.srcdoc = `
<html>
<style>${css}</style>
<body>
${html}
<script>${js}<\/script>
</body>
</html>
`

}

function maximizar(){

let frame = document.getElementById("resultado")

frame.classList.add("full")

document.getElementById("minBtn").style.display = "block"

}

function minimizar(){

let frame = document.getElementById("resultado")

frame.classList.remove("full")

document.getElementById("minBtn").style.display = "none"

}