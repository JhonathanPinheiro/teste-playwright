import { useState } from 'react';
import { Button } from '../components/Button';
import { Select } from '../components/Select';

const fruits = [
  { value: 'apple', label: 'Maçã' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Laranja' },
  { value: 'grape', label: 'Uva' },
];

export default function ComponentsPage() {
  const [selectedFruit, setSelectedFruit] = useState('');

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Galeria de Componentes</h1>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Button</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="primary" isLoading>
            Loading
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>

        <h3 className="mb-2 mt-6 text-sm font-medium text-gray-500">Tamanhos</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Select</h2>

        <div className="max-w-xs space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Escolha uma fruta
            </label>
            <Select
              options={fruits}
              placeholder="Selecione..."
              value={selectedFruit}
              onChange={(e) => setSelectedFruit(e.target.value)}
              data-testid="select-fruit"
            />
            {selectedFruit && (
              <p className="mt-2 text-sm text-gray-600" data-testid="fruit-selected">
                Você escolheu: {fruits.find((f) => f.value === selectedFruit)?.label}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Com estado de erro
            </label>
            <Select
              options={fruits}
              placeholder="Selecione..."
              error="Campo obrigatório."
              data-testid="select-error"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
