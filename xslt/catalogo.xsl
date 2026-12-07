
<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet version="1.0"
xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

    <xsl:output method="html" encoding="UTF-8" indent="yes"/>

    <xsl:template match="/lugares">

        <div class="catalogo-grid">

            <xsl:for-each select="lugar">

                <article class="tarjeta-lugar">

                    <div class="numero-lugar">
                        <xsl:value-of select="position()"/>
                    </div>

                    <h3>
                        <xsl:value-of select="nombre"/>
                    </h3>

                    <p>
                        <strong>Ubicación:</strong>
                        <xsl:value-of select="ubicacion"/>
                    </p>

                    <p>
                        <strong>Tipo:</strong>
                        <xsl:value-of select="tipo"/>
                    </p>

                    <p class="descripcion">
                        <xsl:value-of select="descripcion"/>
                    </p>

                </article>

            </xsl:for-each>

        </div>

    </xsl:template>

</xsl:stylesheet>
