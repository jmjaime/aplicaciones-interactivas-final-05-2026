// TODO: Definir la entidad Loan con TypeORM
// Atributos:
//   id         — clave primaria generada automáticamente
//   loanDate   — Date, se asigna automáticamente al crear (default: now)
//   dueDate    — Date, calculado como loanDate + 14 días (no lo envía el cliente)
//   returnDate — Date | null, null hasta que se registre la devolución
//   status     — enum: ACTIVE | RETURNED | OVERDUE, default ACTIVE
// Relaciones:
//   book   — ManyToOne → Book  (un préstamo pertenece a un libro)
//   member — ManyToOne → Member (un préstamo pertenece a un socio)
