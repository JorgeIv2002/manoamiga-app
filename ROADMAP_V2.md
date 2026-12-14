# ROADMAP V2 — Evolución de ManoAmiga (Nuevo León)

Auditoría estratégica de producto, UX, conversión y arquitectura para llevar **ManoAmiga** (`https://manoamiga-app.vercel.app/`) al siguiente nivel sin romper producción.

---

## 1. Mejoras Rápidas (Quick Wins — < 1 hora c/u)
Cambios de alto impacto visual y de conversión que resuelven fricciones inmediatas:

- **Botón Directo a WhatsApp con Mensaje Prellenado:** En lugar de solo mostrar el número al contactar a un solucionador o postularse, abrir `https://wa.me/52...` con el servicio, folio de seguridad (`MA-XXXX`) y presupuesto ya redactados.
- **Carga Real de Foto de Perfil (Supabase Storage):** Reemplazar el selector de 4 avatares genéricos en el registro de Solucionadores por subida real de foto desde galería/cámara (comprimida en cliente) para multiplicar la confianza.
- **Estado Vacío con "Guía en 3 Pasos" Visual:** Como eliminamos los perfiles falsos, cuando un usuario nuevo entra y ve 0 solucionadores o 0 problemas, mostrar un bloque visual de *"Cómo funciona en 3 pasos"* + botón directo a WhatsApp de soporte para acompañarlo.
- **Selector de Idioma ES / EN:** Agregar un switch ligero en el navbar (útil para extranjeros / expats en San Pedro y Monterrey que buscan servicios del hogar o remotos).

---

## 2. Nuevas Funciones V2 (Alto Valor y Retención)
Funcionalidades que convierten a ManoAmiga de un directorio a un marketplace real:

- **Panel "Mi Cuenta" (Mis Solicitudes y Mi Credencial):** Permitir a usuarios logueados editar o eliminar sus propias solicitudes, pausar su disponibilidad ("Disponible hoy" ON/OFF) y ver quién se postuló a su problema.
- **Flujo Real de Postulaciones en Base de Datos (`postulaciones`):** Guardar en Supabase cada oferta ("Yo te ayudo") con tarifa, método de pago y mensaje, para que el cliente pueda comparar candidatos y elegir al ganador con 1 clic.
- **Verificación Real de Identidad (Badge Verificado):** Flujo donde el solucionador sube su INE/Cédula a un bucket privado en Supabase Storage y tú apruebas el sello azul/verde desde un panel admin simple (`/admin`).
- **Pagos Reales Integrados (Stripe / Mercado Pago):** Conectar el *Centro de Pago Seguro* a un checkout real (link de pago con comisión o retención tipo escrow) para monetizar servicios en línea y presenciales.
- **Mapa / Filtro por Municipio de Nuevo León:** Filtro rápido por zona (*Monterrey, San Pedro, San Nicolás, Guadalupe, Apodaca, Santa Catarina, Escobedo, 100% En Línea*).

---

## 3. Optimización Técnica, Seguridad y Rendimiento
Mejoras estructurales para escalar con seguridad:

- **Refactorización Modular de `src/app/page.tsx`:** Actualmente `page.tsx` supera las 4,300 líneas en un solo archivo cliente. Dividirlo en componentes limpios (`Navbar`, `HeroBento`, `SolucionadoresGrid`, `MuroVecinal`, `SafePaymentModal`, `AuthModal`, `HelpWizard`) mejora la velocidad de carga (LCP) y facilita futuras ediciones.
- **Columnas Nativas en Supabase:** Migrar los metadatos codificados en texto (`||META:` y `||PMETA:`) a columnas reales (`modality`, `payment_preference`, `id_verification_type`, `guarantee_offered`) para poder filtrar y ordenar directo en SQL.
- **Seguridad RLS Estricta en Supabase:** Restringir `UPDATE` y `DELETE` en `perfiles` y `solicitudes_ayuda` para que solo el `user_id` dueño del registro pueda cambiar el estado de su solicitud o editar su perfil, y ocultar el `phone` público hasta que el usuario inicie sesión.
- **PWA Instalable (`manifest.json`):** Agregar ícono y manifest para que en celular aparezca *"Agregar ManoAmiga a pantalla de inicio"* y se sienta como app nativa.
