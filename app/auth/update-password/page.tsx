import AuthShell from '../AuthShell';
import { UpdatePasswordForm } from '../forms';

export const metadata = {
  title: 'Choose a New Password',
  description: 'Update your ASCI Academy account password.',
};

export default function UpdatePasswordPage() {
  return (
    <AuthShell
      title="Set a new password"
      subtitle="Choose a strong password with at least 8 characters to secure your ASCI Academy workspace."
      panelBadge="Password security"
      panelTitle="Update your account credentials."
    >
      <UpdatePasswordForm />
    </AuthShell>
  );
}
