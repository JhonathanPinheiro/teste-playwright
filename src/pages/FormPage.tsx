import { useState, FormEvent } from 'react';
import { Button } from '../components/Button';
import { Select } from '../components/Select';

interface FormData {
  name: string;
  email: string;
  country: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  country?: string;
}

const countries = [
  { value: 'br', label: 'Brasil' },
  { value: 'us', label: 'Estados Unidos' },
  { value: 'pt', label: 'Portugal' },
  { value: 'es', label: 'Espanha' },
  { value: 'fr', label: 'França' },
];

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) {
    errors.name = 'Nome é obrigatório.';
  }
  if (!data.email.trim()) {
    errors.email = 'E-mail é obrigatório.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'E-mail inválido.';
  }
  if (!data.country) {
    errors.country = 'Selecione um país.';
  }
  return errors;
}

export default function FormPage() {
  const [data, setData] = useState<FormData>({
    name: '',
    email: '',
    country: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  function handleChange(field: keyof FormData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validate(data);
    setErrors(validation);

    if (Object.keys(validation).length > 0) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
      setData({ name: '', email: '', country: '' });
    }, 1500);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg text-center">
        <div className="rounded-xl bg-green-50 p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-green-800" data-testid="success-title">
            Dados enviados com sucesso!
          </h1>
          <p className="mt-2 text-green-700">
          </p>
          <Button
            variant="primary"
            className="mt-6"
            onClick={() => setSubmitted(false)}
            data-testid="new-submission"
          >
            Novo cadastro
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-2xl font-bold">Formulário de cadastro</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
        noValidate
        data-testid="registration-form"
      >
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium">
            Nome
          </label>
          <input
            id="name"
            type="text"
            value={data.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className={`block w-full rounded-lg border bg-white px-4 py-2 text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              errors.name
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-blue-500'
            }`}
            data-testid="input-name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600" role="alert" data-testid="error-name">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={`block w-full rounded-lg border bg-white px-4 py-2 text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              errors.email
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-blue-500'
            }`}
            data-testid="input-email"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600" role="alert" data-testid="error-email">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="country" className="mb-1 block text-sm font-medium">
            País
          </label>
          <Select
            id="country"
            options={countries}
            placeholder="Selecione um país"
            value={data.country}
            onChange={(e) => handleChange('country', e.target.value)}
            error={errors.country}
            data-testid="select-country"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isLoading}
          className="w-full"
          data-testid="btn-submit"
        >
          {isLoading ? 'Enviando...' : 'Cadastrar'}
        </Button>
      </form>
    </div>
  );
}
