import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          Automação & Testes E2E
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Aplicação criada para praticar automação de testes com Playwright.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Link
          to="/form"
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          <h2 className="text-xl font-semibold">Formulário</h2>
          <p className="mt-2 text-gray-600">
            Preencha campos, valide erros, submeta dados — cenários clássicos de
            testes E2E.
          </p>
        </Link>

        <Link
          to="/components"
          className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
        >
          <h2 className="text-xl font-semibold">Componentes</h2>
          <p className="mt-2 text-gray-600">
            Botões, selects e outros componentes em diferentes estados e
            variantes.
          </p>
        </Link>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">O que testar</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700">
          <li>Navegação entre páginas</li>
          <li>Preenchimento e validação de formulários</li>
          <li>Interação com selects e botões</li>
          <li>Estados de loading, erro e disabled</li>
          <li>Responsividade e acessibilidade</li>
        </ul>
      </section>
    </div>
  );
}
