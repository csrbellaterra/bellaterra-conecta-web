/**
 * Bellaterra Conecta · Registro provisional de solicitudes (Google Sheets).
 *
 * Flujo: formulario Next.js → /api/forms/submit (servidor) → este script
 * (aplicación web) → hoja «Leads» → aviso por correo.
 *
 * Propiedades del script (Configuración del proyecto → Propiedades del script):
 *   WEBHOOK_SECRET  mismo valor que GOOGLE_SHEETS_WEBHOOK_SECRET en Vercel/.env.local
 *   NOTIFY_EMAILS   destinatarios del aviso, separados por comas
 *
 * Nada de secretos en este archivo. Ejecuta `setup` una vez para crear la hoja.
 */

var SHEET_NAME = 'Leads';
var LOG_SHEET_NAME = 'Registro';
var MAX_AGE_MS = 5 * 60 * 1000;
var DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

// Datos de entrada: los escribe el script. No editarlos a mano.
var INPUT_COLUMNS = [
  ['id', 'ID'],
  ['createdAt', 'Recibido'],
  ['experience', 'Experiencia'],
  ['intent', 'Intención'],
  ['name', 'Nombre'],
  ['company', 'Empresa'],
  ['email', 'Email'],
  ['phone', 'Teléfono'],
  ['meetingType', 'Tipo de encuentro'],
  ['approxDate', 'Fecha aproximada'],
  ['people', 'Personas'],
  ['duration', 'Duración'],
  ['modality', 'Modalidad'],
  ['budget', 'Presupuesto aproximado'],
  ['services', 'Servicios de interés'],
  ['visitPreference', 'Preferencia de visita'],
  ['message', 'Comentarios'],
  ['privacyAccepted', 'Acepta privacidad'],
  ['marketingAccepted', 'Acepta novedades'],
  ['pageSource', 'Página del formulario'],
  ['sourceUrl', 'URL de origen'],
  ['utmSource', 'utm_source'],
  ['utmMedium', 'utm_medium'],
  ['utmCampaign', 'utm_campaign'],
  ['formSlug', 'Formulario'],
  ['answersJson', 'Respuestas completas (JSON)'],
  ['duplicateOf', 'Posible duplicado'],
  ['notifyStatus', 'Aviso por correo'],
];

// Seguimiento comercial: lo actualiza el equipo.
var TEAM_COLUMNS = [
  'Responsable',
  'Estado',
  'Primer intento de contacto',
  'Resultado de la llamada',
  'Próxima acción',
  'Fecha próxima acción',
  'Presupuesto enviado',
  'Importe presupuesto (€)',
  'Visita concertada (fecha y hora)',
  'Visita realizada',
  'Reserva confirmada',
  'Importe reserva (€)',
  'Motivo de pérdida',
  'Notas',
];

var STATES = ['Nuevo', 'Contactando', 'Contactado', 'Presupuesto enviado', 'Visita concertada', 'Visita realizada', 'Reserva confirmada', 'Perdido', 'Descartado / spam'];
var CALL_RESULTS = ['Sin respuesta', 'Mensaje dejado', 'Contactado: interesado', 'Contactado: no encaja', 'Teléfono incorrecto'];
var LOSS_REASONS = ['Precio', 'Fecha no disponible', 'Capacidad', 'Ubicación', 'Eligió otro espacio', 'Sin respuesta', 'Otro'];

/** Ejecutar una vez desde el editor: crea o actualiza las cabeceras, formatos y validaciones. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  var headers = INPUT_COLUMNS.map(function (c) { return c[1]; }).concat(TEAM_COLUMNS);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold').setWrap(true).setVerticalAlignment('middle');
  sheet.getRange(1, 1, 1, INPUT_COLUMNS.length).setBackground('#e8e6df');
  sheet.getRange(1, INPUT_COLUMNS.length + 1, 1, TEAM_COLUMNS.length).setBackground('#c9d2a8');
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(5);
  sheet.setRowHeight(1, 42);

  if (sheet.getMaxRows() < 3000) sheet.insertRowsAfter(sheet.getMaxRows(), 3000 - sheet.getMaxRows());
  var rows = sheet.getMaxRows() - 1;
  var col = function (title) { return headers.indexOf(title) + 1; };
  var list = function (values) { return SpreadsheetApp.newDataValidation().requireValueInList(values, true).setAllowInvalid(false).build(); };
  sheet.getRange(2, col('Estado'), rows).setDataValidation(list(STATES));
  sheet.getRange(2, col('Resultado de la llamada'), rows).setDataValidation(list(CALL_RESULTS));
  sheet.getRange(2, col('Motivo de pérdida'), rows).setDataValidation(list(LOSS_REASONS));
  ['Presupuesto enviado', 'Visita realizada', 'Reserva confirmada'].forEach(function (title) {
    sheet.getRange(2, col(title), rows).insertCheckboxes();
  });
  sheet.getRange(2, col('Recibido'), rows).setNumberFormat('dd/mm/yyyy hh:mm');
  ['Primer intento de contacto', 'Visita concertada (fecha y hora)'].forEach(function (title) {
    sheet.getRange(2, col(title), rows).setNumberFormat('dd/mm/yyyy hh:mm');
  });
  sheet.getRange(2, col('Fecha próxima acción'), rows).setNumberFormat('dd/mm/yyyy');
  ['Importe presupuesto (€)', 'Importe reserva (€)'].forEach(function (title) {
    sheet.getRange(2, col(title), rows).setNumberFormat('#,##0.00 €');
  });

  // Aviso (no bloqueo) si alguien edita a mano los datos de entrada.
  sheet.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach(function (p) { if (p.getDescription() === 'Datos del formulario') p.remove(); });
  sheet.getRange(2, 1, rows, INPUT_COLUMNS.length).protect().setDescription('Datos del formulario').setWarningOnly(true);

  var log = ss.getSheetByName(LOG_SHEET_NAME) || ss.insertSheet(LOG_SHEET_NAME);
  log.getRange(1, 1, 1, 4).setValues([['Fecha', 'Tipo', 'ID', 'Detalle']]).setFontWeight('bold');
  log.setFrozenRows(1);
}

function doPost(e) {
  var id = '';
  try {
    var envelope = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (!verify_(envelope)) return json_({ ok: false, error: 'unauthorized' });
    var lead = JSON.parse(envelope.payload);
    id = String(lead.id || '');
    if (!id || !lead.email || !lead.privacyAccepted) return json_({ ok: false, error: 'invalid' });

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    var sheet, row, duplicateOf;
    try {
      sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
      if (!sheet) throw new Error('Falta la pestaña ' + SHEET_NAME + ': ejecuta setup().');

      // Reintento del mismo envío: no se crea otra fila.
      var existing = sheet.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext();
      if (existing) return json_({ ok: true, id: id, row: existing.getRow(), duplicate: true });

      duplicateOf = findRecentDuplicate_(sheet, lead);
      lead.duplicateOf = duplicateOf || '';
      lead.notifyStatus = 'Pendiente';
      row = lastLeadRow_(sheet) + 1;
      var values = INPUT_COLUMNS.map(function (c) { return cell_(c[0] === 'createdAt' ? new Date(lead.createdAt) : lead[c[0]]); });
      sheet.getRange(row, 1, 1, values.length).setValues([values]);
      sheet.getRange(row, INPUT_COLUMNS.length + 2).setValue('Nuevo'); // Estado inicial
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    // La fila ya está guardada: un fallo del correo no se oculta ni pierde la solicitud.
    var notified = true, notifyError = '';
    try {
      notify_(lead, sheet, row);
      setNotifyStatus_(sheet, row, 'Enviado ' + Utilities.formatDate(new Date(), 'Europe/Madrid', 'dd/MM HH:mm'));
    } catch (mailError) {
      notified = false;
      notifyError = String(mailError && mailError.message || mailError);
      setNotifyStatus_(sheet, row, 'ERROR: ' + notifyError);
      log_('Aviso por correo', id, notifyError);
    }
    return json_({ ok: true, id: id, row: row, duplicate: false, notified: notified, notifyError: notifyError || undefined });
  } catch (err) {
    log_('Error al registrar', id, String(err && err.stack || err));
    return json_({ ok: false, error: 'server' });
  }
}

function verify_(envelope) {
  var secret = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET');
  if (!secret || !envelope.payload || !envelope.ts || !envelope.sig) return false;
  if (Math.abs(Date.now() - Number(envelope.ts)) > MAX_AGE_MS) return false;
  var bytes = Utilities.computeHmacSha256Signature(envelope.ts + '.' + envelope.payload, secret, Utilities.Charset.UTF_8);
  var expected = bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
  if (expected.length !== String(envelope.sig).length) return false;
  var diff = 0;
  for (var i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ String(envelope.sig).charCodeAt(i);
  return diff === 0;
}

/** Misma persona (email o teléfono), misma experiencia e intención en las últimas 24 h: se registra igualmente y se marca. */
function findRecentDuplicate_(sheet, lead) {
  var last = lastLeadRow_(sheet);
  if (last < 2) return '';
  var from = Math.max(2, last - 200);
  var data = sheet.getRange(from, 1, last - from + 1, 8).getValues(); // ID … Teléfono
  var email = String(lead.email || '').toLowerCase().trim();
  var phone = String(lead.phone || '').replace(/\D/g, '');
  var now = new Date(lead.createdAt).getTime();
  for (var i = data.length - 1; i >= 0; i--) {
    var r = data[i];
    var when = r[1] instanceof Date ? r[1].getTime() : 0;
    if (now - when > DUPLICATE_WINDOW_MS) continue;
    var sameContact = (email && String(r[6]).toLowerCase().trim() === email) || (phone && String(r[7]).replace(/\D/g, '') === phone);
    if (sameContact && r[2] === lead.experience && r[3] === lead.intent) return String(r[0]);
  }
  return '';
}

/** Última fila con ID (las casillas de verificación hacen que getLastRow() no sirva). */
function lastLeadRow_(sheet) {
  var ids = sheet.getRange(1, 1, sheet.getMaxRows(), 1).getValues();
  for (var i = ids.length - 1; i >= 0; i--) if (ids[i][0] !== '') return i + 1;
  return 1;
}

function notify_(lead, sheet, row) {
  var to = (PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAILS') || '').trim();
  if (!to) throw new Error('NOTIFY_EMAILS no está configurado');
  var url = sheet.getParent().getUrl() + '#gid=' + sheet.getSheetId() + '&range=A' + row;
  var subject = '[Solicitud] ' + lead.intent + ' · ' + lead.experience + ' · ' + (lead.name || 'Sin nombre') + (lead.duplicateOf ? ' (posible duplicado)' : '');
  var lines = [
    ['Nombre', lead.name], ['Teléfono', lead.phone], ['Email', lead.email], ['Empresa', lead.company],
    ['Experiencia', lead.experience], ['Intención', lead.intent], ['Fecha del encuentro', lead.approxDate],
    ['Personas', lead.people], ['Tipo de encuentro', lead.meetingType], ['Duración', lead.duration],
    ['Modalidad', lead.modality], ['Presupuesto aproximado', lead.budget], ['Servicios', lead.services],
    ['Preferencia de visita', lead.visitPreference], ['Comentarios', lead.message],
  ].filter(function (l) { return l[1]; });
  var esc = function (v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var html = '<p><strong>Nueva solicitud: llamar lo antes posible.</strong></p><table cellpadding="4">' +
    lines.map(function (l) {
      var value = l[0] === 'Teléfono' ? '<a href="tel:' + esc(String(l[1]).replace(/\s/g, '')) + '">' + esc(l[1]) + '</a>' : esc(l[1]);
      return '<tr><td style="color:#666">' + esc(l[0]) + '</td><td>' + value + '</td></tr>';
    }).join('') + '</table>' +
    (lead.duplicateOf ? '<p>Posible duplicado de ' + esc(lead.duplicateOf) + '.</p>' : '') +
    '<p><a href="' + url + '">Abrir el registro en la hoja</a></p>';
  var text = lines.map(function (l) { return l[0] + ': ' + l[1]; }).join('\n') + '\n\nRegistro: ' + url;
  MailApp.sendEmail({ to: to, subject: subject, body: text, htmlBody: html, replyTo: lead.email, name: 'Bellaterra Conecta · Web' });
}

function setNotifyStatus_(sheet, row, status) {
  sheet.getRange(row, INPUT_COLUMNS.length).setValue(status); // última columna de entrada
}

function log_(type, id, detail) {
  try {
    var log = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(LOG_SHEET_NAME);
    if (log) log.appendRow([new Date(), type, id, String(detail).slice(0, 2000)]);
  } catch (ignored) {}
}

/** Evita que un texto del formulario se interprete como fórmula. */
function cell_(value) {
  if (value === undefined || value === null) return '';
  if (typeof value === 'boolean') return value ? 'Sí' : 'No';
  if (value instanceof Date) return value;
  var text = String(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Prueba manual del aviso desde el editor (no escribe en la hoja). */
function testNotification() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  notify_({ name: 'PRUEBA', phone: '600 000 000', email: Session.getActiveUser().getEmail(), experience: 'Eventos y celebraciones', intent: 'Visita a la finca', approxDate: 'Prueba', message: 'Aviso de prueba' }, sheet, 1);
}
