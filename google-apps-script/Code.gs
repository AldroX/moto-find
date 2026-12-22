/**
 * Google Apps Script — Endpoint JSON de solo lectura para CatalogoMotos.
 *
 * Pasos de despliegue:
 * 1. Abre el Google Sheet "CatalogoMotos" con pestañas "Motos" y "Fotos".
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Pega este contenido en Code.gs y guarda.
 * 4. Clic en "Implementar" -> "Nueva implementación".
 * 5. Tipo: "Aplicación web".
 *    - Ejecutar como: "Yo".
 *    - Quién tiene acceso: "Cualquier usuario".
 * 6. Copia la URL terminada en /exec y configúrala en VITE_APPS_SCRIPT_URL.
 */

function doGet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var motosSheet = ss.getSheetByName('Motos');
  var fotosSheet = ss.getSheetByName('Fotos');

  var payload = {
    motos: sheetToObjects(motosSheet),
    fotos: sheetToObjects(fotosSheet),
  };

  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function sheetToObjects(sheet) {
  if (!sheet) return [];
  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  var headers = values[0].map(function (header) {
    return String(header).trim().toLowerCase();
  });

  return values
    .slice(1)
    .filter(function (row) {
      return row.some(function (cell) {
        return cell !== '' && cell !== null;
      });
    })
    .map(function (row) {
      var obj = {};
      headers.forEach(function (header, idx) {
        var val = row[idx];
        obj[header] = val instanceof Date ? val.toISOString().slice(0, 10) : val;
      });
      return obj;
    });
}
