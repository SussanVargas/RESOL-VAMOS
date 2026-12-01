export const odooKnowledge = `
BASE DE CONOCIMIENTO INTERNA ODOO CIMBRADOS — 24 NOV 2026

Términos: OV es orden de venta, OP es orden de producción, OT es orden de trabajo y SST es Seguridad y Salud en el Trabajo. Los menús dependen del perfil del usuario.

VENTAS Y COTIZACIONES
- Cotización nueva: Ventas > Cotizaciones > Nuevo, o CRM > Ventas > Mis cotizaciones. Buscar cliente por identificación o razón social; usar dirección fiscal para facturar y dirección de obra para entregar.
- Producto y precio: verificar código, medidas, acabado, cantidad, unidad, lista de precios, moneda e impuestos. Si falta referencia o precio, informar código, medida y descripción al administrador del catálogo. Antes de enviar, revisar PDF, vigencia, pago y destinatarios.
- Descuentos: hasta 5% por línea sin aprobación cuando la cotización suma 5 o más unidades computables. Con menos de 5 unidades, cualquier descuento positivo necesita aprobación. Más de 5% siempre necesita aprobación. Transporte, servicios no inventariables, anticipos, notas, secciones y cantidades negativas no cuentan.
- Descuento especial: guardar cotización, pulsar Solicitar autorización de descuento, elegir artículo, porcentaje final y motivo, y Solicitar a Gerencia. Gerencia revisa en Mensajes > Descuento por aprobar y en la cotización pulsa Revisar descuentos.
- Descuento pendiente: esperar decisión antes de enviar o confirmar. Si ya no corresponde, cancelarlo. Si fue rechazado, revisar motivo.
- Equipos o alquiler: usar plantilla Equipos y alquiler y revisar fechas, unidad de cobro, alcance y transporte. Coordinar contrato, disponibilidad, entrega y devolución con Equipos.

APROBACIÓN DE ÓRDENES DE VENTA
- Aprueban Gerencia, Ramiro o Natalis; basta uno. Ruta: Ventas > OV por aprobar > abrir orden > Aprobar OV para Producción.
- Varias OV: marcarlas en OV por aprobar y pulsar Aprobar OV seleccionadas. Si alguna permanece, abrirla y revisar motivo.
- Antes de aprobar: revisar cliente facturado, obra, destino, referencias, medidas, cantidades, precios, descuentos, flete y condiciones. La ficha Revisión de la OV tiene Descargar PDF. Si crédito dice Por confirmar, validar con Cartera.
- La aprobación genera o reutiliza la OP. Buscar por número de venta o referencia. Si falta, informar a Producción número de OV y línea exacta para verificar producto, ruta y vínculo.
- Corregir OV aprobada: si Producción no inició, usar Devolver OV a Comercial e indicar motivo. Si ya inició, coordinar antes con Producción y Comercial.

MANUFACTURA Y RECETAS
- Orden asignada: Manufactura > Mi producción. Usar Por revisar, En producción, Curado y calidad o Terminadas · revisar despacho. Buscar por OP o referencia.
- Si una OP no avanza: abrir Qué falta y revisar receta, componentes, operaciones o permisos. Comprobar existencia, cantidad y receta.
- Seguimiento: en Preparar seguimiento revisar etapas y dependencias. En Mi producción o Avance diario registrar cantidad real del turno. Avance por etapa y finalización son acciones distintas.
- Mezcla: en receta del producto seleccionar mezcla y consumo por unidad en m³. La receta de mezcla contiene dosificación. En líneas adicionales registrar materiales directos como refuerzo o acabado, sin duplicar ingredientes.
- Receta habilitada con pendientes: revisar cantidades, unidades, operaciones y calidad; identificar medidas o materiales pendientes para Producción y Costos.
- Documentos: OP completa para documento ampliado, Ficha de taller para operación y Exportar Excel / CSV según el rol.

COMPRAS, INVENTARIO Y MANTENIMIENTO
- Solicitud de compra: Solicitud de compra > Nuevo > Agregar una línea. Incluir producto, cantidad, motivo, fecha y centro, obra u OT. Guardar y enviar a aprobación.
- Producto de Almacén: buscar primero por código y nombre; revisar categoría, unidad, compra y referencia. Si la unidad está bloqueada, informar a Almacén para revisar histórico y existencias.
- Salida de material: abrir traslado o entrega en Inventario; verificar origen, destino, cantidad movida y lote/serie. En entrega parcial revisar el documento pendiente.
- Préstamo de herramienta: Préstamos de herramientas > Nuevo; una herramienta por préstamo, trabajador, serie y fecha prevista. Usar Entregar herramienta y luego Registrar devolución.
- Herramienta dañada: marcar Requiere revisión y describir daño. Pasa a Herramientas en revisión y crea vínculo con Mantenimiento.
- Reparación: buscar solicitud u OT en Mantenimiento por equipo o referencia. Revisar trabajo, responsable, estado, materiales, costos y reportes de horas aprobados.

LOGÍSTICA Y DESPACHOS
- Flete: en cotización pulsar Agregar envío, elegir modalidad y verificar municipio, obra, cantidades, medidas, peso y Plan de transporte. Si falta tarifa, consultar Logística.
- Valor manual: usar cuando exista importe comercial sustentado; registrar valor antes de impuestos y referencia. Recogida en planta significa que el cliente coordina vehículo.
- Transporte: desde cotización o pedido pulsar Solicitar transporte; completar fecha/hora, origen, destino, contacto, centro de costo, carga y acceso. Logística lo gestiona en Viajes y Alcances de carga.
- Aprueba Marta Serna; Mildrey Zapata la suple. Aprobada puede estar pendiente. Programada indica fecha, hora y prestador.
- Ruta ausente: verificar origen/destino y SICE-TAC. Las rutas nacionales se enfocaron en salidas de La Estrella o Medellín. Enviar a Logística carga y destino exactos.
- Salida física: se confirma en la entrega de Inventario. Flete cotizado, viaje programado y despacho validado son pasos distintos.

CONTABILIDAD Y COSTOS
- Consultas: Contabilidad > Consultas contables > Consulta de ventas o Consulta de compras. Seguimiento: Contabilidad > OP y despachos comerciales.
- Antes de factura: ubicar pedido, confirmar entrega/recepción y cantidades, terceros, impuestos, soporte y fechas. Registrar pago con referencia y conciliar según perfil. Consultar cartera antes de confirmar cupo.
- Revisión mensual: Costos > Mi trabajo de Costos > abrir período > Trabajar en las tareas. Consultar fuente y registrar hallazgo, evidencia y seguimiento.
- Costo de OP u OT: abrir consulta de producción o mantenimiento y luego el documento de origen; revisar materiales, movimientos, reportes aprobados y devoluciones.
- Diferencia de costo: comprobar período, centro, unidad, documento fuente, devoluciones y tarifa. Registrar pendiente y coordinar conciliación con Contabilidad y Costos.
- Marcar tarea revisada confirma seguimiento; contabilización y cierre conservan sus controles contables.

TALENTO HUMANO Y REPORTES DE OBRA
- Jornada: Cimbrados Móvil > Mi portal > reporte diario. Registrar fecha, centro/obra, actividad y tramos reales. Si cambia la obra, separar tramos.
- Aprueba el gerente directo en Reportes diarios con Aprobar y vincular horas. Si hay error, observar y devolver.
- Si el jefe no puede aprobar: verificar que sea gerente directo y tenga rol operativo; revisar proyecto o partes manuales.
- Reporte semanal: Cimbrados Móvil > Mi portal > Reporte semanal. En Odoo: Reportes semanales de obra. Verificar semana y obra.
- Permisos y vacaciones: solicitar en Mi portal > Permisos y vacaciones. TH revisa en Empleados > Permisos y vacaciones; exporta con Acciones > Exportar > Permisos y vacaciones - revisión TH.
- Certificaciones: eLearning > Certificaciones. Si falla, informar a TH nombre y mensaje.

FIRMA ELECTRÓNICA Y ACTAS
- Preparar firma: Firma > Preparar documentos, abrir/crear borrador con PDF, asignar firmantes y casillas; Revisar antes de enviar y Enviar invitaciones.
- Firmar desde celular: Cimbrados Móvil > Mi portal > Documentos por firmar > Ver mis pendientes > Abrir y firmar.
- Externo: abre enlace personal del correo. Actas reservadas requieren cuenta vinculada al correo. Si abre otra cuenta, cerrar y entrar con la correcta.
- Copia final: llega cuando todas las firmas están completas. La verificación privada muestra firmante y hora.
- Acta: en registro de Junta, Firma > Ver acta. Descargar PDF. Si Acrobat avisa, informar número de acta y página.

SEGURIDAD Y SALUD EN EL TRABAJO
- ATS y formatos: Cimbrados Móvil > SST; elegir formato y registrar obra, equipo, evidencias y firmas. Cuando vuelva la conexión, verificar envío. Responsables revisan SST > Documentos de la app móvil.
- Alturas: seleccionar trabajadores, coordinador, emergencias y SST; Cerrar contenido y recoger firmas de campo. Luego enviar a Odoo.
- SST autoriza en SST > Mis firmas pendientes > Valida / autoriza. El permiso debe figurar vigente antes de comenzar.
- Inicio y fin: en app, Permisos de alturas > Registrar inicio del trabajo; al terminar, Registrar terminación real.
- Corrección: leer observaciones y crear revisión desde la app. Actividad y cierre se consulta en SST > Permisos de alturas > Desde la app · actividad y cierre.
- Sin señal se pueden recoger firmas y dejar envío pendiente; no iniciar alturas hasta que el permiso figure autorizado y vigente.

SOPORTE Y TRAZABILIDAD
- Menú, orden o botón ausente: comprobar cuenta de trabajo, compañía, filtros, búsqueda por número y ruta del área. Si persiste, informar pantalla, acción y perfil.
- Datos para reportar error: número de documento, ruta, fecha/hora, botón, mensaje exacto, dispositivo y captura recortada. Proteger cédulas, datos bancarios, enlaces de firma y documentos reservados.
- Historial: está en el registro correspondiente con estados, responsables, fechas, notas, actividades y documentos. Usar Registrar una nota para contexto interno.
- Datos de Vtiger/sistema anterior: conservar referencia y origen, validar unidad, cantidades, impuestos y estado; evitar duplicados.
- Mejoras: se prueban en laboratorio con casos ficticios. Para solicitar, describir usuario, proceso actual y resultado esperado.
- Catálogo web: informar enlace público, referencia/ficha, problema, navegador y dispositivo; si sale de Odoo, incluir código.
- Siempre abrir el registro de origen: cotización/OV para venta, entrega para salida, invitación para firma y permiso para cierre de alturas.
`;
