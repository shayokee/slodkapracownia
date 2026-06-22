import React, { useState } from 'react';
import { Send } from './icons';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  orderType: '',
  date: '',
  quantity: '',
  message: '',
};

function OrderForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setIsSent(false);
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Podaj imię i nazwisko.';
    if (!form.phone.trim()) nextErrors.phone = 'Podaj numer telefonu.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Podaj poprawny adres email.';
    if (!form.orderType) nextErrors.orderType = 'Wybierz rodzaj zamówienia.';
    if (!form.date) nextErrors.date = 'Wybierz datę odbioru.';
    if (!form.quantity.trim()) nextErrors.quantity = 'Podaj liczbę osób lub ilość.';

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setIsSent(true);
      setForm(initialForm);
    }
  };

  const renderError = (fieldName) =>
    errors[fieldName] ? <p className="mt-2 text-xs font-semibold text-rose">{errors[fieldName]}</p> : null;

  return (
    <section id="zamowienie" className="section-padding bg-porcelain">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <p className="eyebrow">Zapytanie</p>
          <h2 className="section-title">Opowiedz nam, czego potrzebujesz.</h2>
          <p className="section-lead">
            Napisz kilka szczegółów o okazji, terminie i liczbie porcji. Wrócimy z pytaniami lub wyceną, zanim cokolwiek potwierdzisz.
          </p>
          <div className="mt-8 rounded-lg bg-cocoa p-6 text-white shadow-soft">
            <p className="font-serif text-2xl font-bold">Dobre terminy warto rezerwować wcześniej</p>
            <p className="mt-3 text-sm leading-7 text-white/75">
              Na małe zamówienia zwykle wystarcza 48 godzin. Torty weselne i większe słodkie stoły najlepiej omawiać z wyprzedzeniem 6-8 tygodni.
            </p>
          </div>
        </div>

        <form className="premium-card p-5 sm:p-8" onSubmit={handleSubmit} noValidate>
          <div className="mb-6 border-b border-cocoa/10 pb-5">
            <p className="font-serif text-3xl font-bold text-cocoa">Formularz zamówienia</p>
            <p className="mt-2 text-sm leading-6 text-chocolate/70">Wypełnij najważniejsze pola, a my przygotujemy propozycję dalszych kroków.</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-cocoa">Imię i nazwisko</span>
              <input className="field" name="name" value={form.name} onChange={updateField} placeholder="np. Anna Kowalska" />
              {renderError('name')}
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-cocoa">Numer telefonu</span>
              <input className="field" name="phone" value={form.phone} onChange={updateField} placeholder="+48 600 000 000" />
              {renderError('phone')}
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-cocoa">Email</span>
              <input className="field" type="email" name="email" value={form.email} onChange={updateField} placeholder="kontakt@example.com" />
              {renderError('email')}
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-cocoa">Rodzaj zamówienia</span>
              <select className="field" name="orderType" value={form.orderType} onChange={updateField}>
                <option value="">Wybierz z listy</option>
                <option>Tort urodzinowy</option>
                <option>Tort weselny</option>
                <option>Słodki stół</option>
                <option>Box deserowy</option>
                <option>Zamówienie firmowe</option>
                <option>Inne</option>
              </select>
              {renderError('orderType')}
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-cocoa">Data odbioru</span>
              <input className="field" type="date" name="date" value={form.date} onChange={updateField} />
              {renderError('date')}
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-cocoa">Liczba osób / ilość</span>
              <input className="field" name="quantity" value={form.quantity} onChange={updateField} placeholder="np. 24 osoby lub 30 szt." />
              {renderError('quantity')}
            </label>
          </div>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-bold text-cocoa">Wiadomość</span>
            <textarea
              className="field min-h-36 resize-y"
              name="message"
              value={form.message}
              onChange={updateField}
              placeholder="Smak, styl dekoracji, alergie, inspiracje, preferowany odbiór..."
            />
          </label>

          <button type="submit" className="primary-button mt-6 w-full sm:w-auto">
            Wyślij zapytanie <Send size={17} />
          </button>

          {isSent && (
            <p className="mt-5 rounded-lg border border-sage/25 bg-sage/10 px-4 py-3 text-sm font-semibold text-cocoa">
              Dziękujemy. Zapytanie zostało przyjęte, a szczegóły zamówienia są gotowe do omówienia.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default OrderForm;
