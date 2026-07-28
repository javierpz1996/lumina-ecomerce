export function validateAddress(input: {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
}): Record<string, string | undefined> {
  const errors: Record<string, string | undefined> = {};

  if (!input.fullName.trim()) {
    errors.fullName = 'Ingresá el nombre completo';
  }
  if (!input.phone.trim() || input.phone.trim().length < 8) {
    errors.phone = 'Teléfono inválido';
  }
  if (!input.street.trim()) {
    errors.street = 'Ingresá la dirección';
  }
  if (!input.city.trim()) {
    errors.city = 'Ingresá la ciudad';
  }
  if (!input.state.trim()) {
    errors.state = 'Ingresá la provincia/estado';
  }
  if (!input.zipCode.trim()) {
    errors.zipCode = 'Ingresá el código postal';
  }

  return errors;
}
