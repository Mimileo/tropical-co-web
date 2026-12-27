import {
  pgTable,
  uuid,
  varchar,
  decimal,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

//import { customers } from "./customers";
//import { users } from "./users";

/*
// normalized since customerId is a foreign key
// this ensures that customer information is stored in the customers table and referenced here, reducing data duplication
export const invoices = pgTable(
  "invoices",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    customerId: uuid("customer_id")
      .notNull()
      .references(() => customers.id), // foreign key to customers table

    createdBy: uuid("created_by") // user who created the invoice
      .notNull()
      .references(() => users.id), // foreign key to users table

    amount: decimal("amount", { 
      precision: 10,
      scale: 2,
    }).notNull(),

    status: varchar("status", { length: 30 }) //
      .default("Pending")
      .notNull(),

    invoiceDate: timestamp("invoice_date") // date of the invoice
      .defaultNow()
      .notNull(),

    createdAt: timestamp("created_at")
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("invoice_customer_idx").on(table.customerId),
    index("invoice_date_idx").on(table.invoiceDate),
    index("invoice_status_idx").on(table.status),
  ]
);

*/