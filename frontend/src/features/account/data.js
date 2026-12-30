/**
 * The signed-in customer shown across the account and booking screens.
 *
 * DriveNP identifies the customer from the session token the backend issues on
 * login, so this stands in for that profile until authentication is wired up.
 * The licence fields are the ones the pickup hub verifies at handover.
 */
export const demoCustomer = {
  name: "Aarav Shrestha",
  email: "aarav.shrestha@mail.np",
  phone: "+977 9841234567",
  city: "Kathmandu",
  country: "Nepal",
  accountType: "Customer",
  licenceNumber: "04-06-00984211",
  licenceExpiry: "2029-08-15",
  licenceVerified: true,
};
