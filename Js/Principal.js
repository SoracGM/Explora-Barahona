
document.addEventListener("DOMContentLoaded", cargarCatalogo);

async function cargarCatalogo() {
    const contenedor = document.getElementById("contenedor-catalogo");

    try {
        const respuestaXML = await fetch("xml/datos.xml");
        const respuestaXSL = await fetch("xslt/catalogo.xsl");

        if (!respuestaXML.ok || !respuestaXSL.ok) {
            throw new Error("No se pudieron cargar los archivos.");
        }

        const textoXML = await respuestaXML.text();
        const textoXSL = await respuestaXSL.text();

        const parser = new DOMParser();

        const xml = parser.parseFromString(textoXML, "application/xml");
        const xsl = parser.parseFromString(textoXSL, "application/xml");

        if (xml.querySelector("parsererror") || xsl.querySelector("parsererror")) {
            throw new Error("Hay un error en XML o XSLT.");
        }

        const transformador = new XSLTProcessor();
        transformador.importStylesheet(xsl);

        const resultado = transformador.transformToFragment(xml, document);

        contenedor.innerHTML = "";
        contenedor.appendChild(resultado);

    } catch (error) {
        contenedor.innerHTML = "<p>No se pudo cargar el catálogo. Revisa los archivos XML y XSLT.</p>";
        console.error(error);
    }
}


const formulario = document.getElementById("formulario-contacto");

if (formulario) {
    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const respuesta = document.getElementById("respuesta-formulario");

        respuesta.textContent = "¡Gracias, " + nombre +
            "! Tu mensaje fue registrado correctamente.";

        formulario.reset();
    });
}
