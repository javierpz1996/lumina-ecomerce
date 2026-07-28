export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export type LoginErrors = {
  email?: string;
  password?: string;
};

export type RegisterErrors = {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
};

export function validateLogin(email: string, password: string): LoginErrors {
  const errors: LoginErrors = {};

  if (!email.trim()) {
    errors.email = 'Ingresá tu email';
  } else if (!isValidEmail(email)) {
    errors.email = 'Email inválido';
  }

  if (!password) {
    errors.password = 'Ingresá tu contraseña';
  }

  return errors;
}

export function validateRegister(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}): RegisterErrors {
  const errors: RegisterErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Ingresá tu nombre';
  } else if (input.name.trim().length < 2) {
    errors.name = 'El nombre es demasiado corto';
  }

  if (!input.email.trim()) {
    errors.email = 'Ingresá tu email';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'Email inválido';
  }

  if (input.phone.trim() && input.phone.trim().length < 8) {
    errors.phone = 'Teléfono inválido';
  }

  if (!input.password) {
    errors.password = 'Ingresá una contraseña';
  } else if (input.password.length < 6) {
    errors.password = 'Mínimo 6 caracteres';
  }

  if (!input.confirmPassword) {
    errors.confirmPassword = 'Confirmá tu contraseña';
  } else if (input.password !== input.confirmPassword) {
    errors.confirmPassword = 'Las contraseñas no coinciden';
  }

  return errors;
}

export function hasErrors(errors: Record<string, string | undefined>): boolean {
  return Object.values(errors).some(Boolean);
}
