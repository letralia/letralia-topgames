# Letralia TOPGAMES

El videojuego, obra cultural del siglo XXI. Juegos, sagas, compañías, personas, plataformas y países medidos en tres fuentes que nunca se suman (atención social en Wikipedia, crítica en prensa e interés gamer en IGDB).

Web estática, sin dependencias: abre `index.html` o sirve la carpeta.

- **Corpus**: videojuegos de Wikidata con año de salida y artículo en 5 o más Wikipedias.
- **La cima**: percentil 90 o más en su periodo en al menos una fuente.
- **Transversalidad**: en cuántas de las tres lo está.
- **Género**: el que declara Wikidata, nunca deducido del nombre. Las protagonistas salen de categorías de Wikipedia e incluyen las que se eligen o comparten papel.

Los datos están en `datos/juegos.csv`. Fuentes: Wikidata (CC0), vistas de Wikipedia (CC0, Wikimedia), tablas de reseñas de Wikipedia en inglés (CC BY-SA 4.0), IGDB (solo percentiles; no están en el CSV), API pública de la tienda de Steam (informa, no decide), Natural Earth (dominio público). Los logos y fotos se cargan desde Wikimedia Commons, cada uno con su licencia; las portadas, desde Steam o Wikipedia, y sus derechos son de sus titulares. No incluye votos ni notas de IMDb.

Investigador responsable: Wenceslao Arroyo-Machado, INGENIO (CSIC-Universitat Politècnica de València). Con Daniel Torres-Salinas y Ana Gallego Cuiñas. Proyecto LETRAL-IA (PID2023-152400OB-I00), Universidad de Granada.
