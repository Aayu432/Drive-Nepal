import Card from "../components/ui/Card";
import Container from "../components/ui/Container";
import { demoCustomer } from "../features/account/data";

/**
 * Account profile. The reservations list links here from the account
 * navigation, so the page exists to complete that navigation; the details shown
 * come from the same demo customer the header chip uses.
 */
export default function ProfilePage() {
  const rows = [
    { label: "Full Name", value: demoCustomer.name },
    { label: "Email Address", value: demoCustomer.email },
    { label: "Phone Number", value: demoCustomer.phone },
  ];

  return (
    <Container className="py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
      <div className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-xl-mobile text-on-surface md:text-headline-xl">
          Profile
        </h1>
        <p className="max-w-2xl text-body-lg text-on-surface-variant">
          The details DriveNP holds for your account.
        </p>
      </div>

      <Card className="flex max-w-2xl flex-col gap-gutter-md p-gutter-lg">
        <dl className="flex flex-col gap-gutter-md">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col gap-gutter-xs">
              <dt className="text-label-md text-on-surface-variant">{row.label}</dt>
              <dd className="text-body-lg text-on-surface">{row.value}</dd>
            </div>
          ))}
        </dl>

        <p className="border-t border-border pt-gutter-md text-body-sm text-on-surface-variant">
          Editing your profile, licence verification and session management are handled by the
          DriveNP account service, which is not connected in this build.
        </p>
      </Card>
    </Container>
  );
}
