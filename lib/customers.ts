export const customers = [
  {
    id: "CUST-1",
    name: "Amina Rahman",
    email: "amina.rahman@example.com",
    phone: "+880 1712-345678",
    address: "12 Lake Road, Dhaka",
  },
  {
    id: "CUST-2",
    name: "Oliver Bennett",
    email: "oliver.bennett@example.com",
    phone: "+44 7700 900123",
    address: "221B Baker Street, London",
  },
  {
    id: "CUST-3",
    name: "Sophia Chen",
    email: "sophia.chen@example.com",
    phone: "+1 415-555-0182",
    address: "455 Market Street, San Francisco",
  },
  {
    id: "CUST-4",
    name: "Marcus Johnson",
    email: "marcus.johnson@example.com",
    phone: "+1 212-555-0139",
    address: "87 Madison Avenue, New York",
  },
  {
    id: "CUST-5",
    name: "Nadia Hassan",
    email: "nadia.hassan@example.com",
    phone: "+971 50 123 4567",
    address: "24 Palm Avenue, Dubai",
  },
  {
    id: "CUST-6",
    name: "Lucas Silva",
    email: "lucas.silva@example.com",
    phone: "+55 11 95555-0104",
    address: "150 Paulista Avenue, Sao Paulo",
  },
  {
    id: "CUST-7",
    name: "Emma Wilson",
    email: "emma.wilson@example.com",
    phone: "+61 400 123 456",
    address: "18 Collins Street, Melbourne",
  },
  {
    id: "CUST-8",
    name: "Arjun Mehta",
    email: "arjun.mehta@example.com",
    phone: "+91 98765 43210",
    address: "32 MG Road, Bengaluru",
  },
  {
    id: "CUST-9",
    name: "Isabella Rossi",
    email: "isabella.rossi@example.com",
    phone: "+39 333 123 4567",
    address: "9 Via Roma, Milan",
  },
  {
    id: "CUST-10",
    name: "Daniel Kim",
    email: "daniel.kim@example.com",
    phone: "+82 10-1234-5678",
    address: "45 Gangnam-daero, Seoul",
  },
];

export function findCustomer(customerId: string) {
  return customers.find((customer) => customer.id === customerId);
}