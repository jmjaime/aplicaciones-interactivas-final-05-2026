// TODO: Definir la entidad Book con TypeORM
// Atributos:
//   id              — clave primaria generada automáticamente
//   isbn            — string, único, no nulo
//   title           — string, no nulo
//   author          — string, no nulo
//   genre           — enum: FICTION | NON_FICTION | SCIENCE | HISTORY | TECHNOLOGY | CHILDREN
//   totalCopies     — number (>0), no nulo
//   availableCopies — number (>=0, <= totalCopies), no nulo
//   status          — enum: AVAILABLE | WITHDRAWN, default AVAILABLE
