"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { reservarAction, type ReservaState } from "./actions";

const initialState: ReservaState = { status: "idle" };

const fieldClasses =
  "w-full border border-line bg-transparent px-4 py-3 text-body text-cream placeholder:text-grey-dim focus:border-gamma outline-none transition-colors duration-(--dur-fast)";

export function ReservaForm() {
  const [state, formAction, pending] = useActionState(
    reservarAction,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="border border-gamma p-8">
        <p className="font-display text-h2 uppercase text-gamma">
          Reserva registrada.
        </p>
        <p className="mt-2 text-body text-grey">
          Sem confirmação por email educada. Se o SURTO sair do papel, você
          sabe primeiro.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex max-w-md flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-label uppercase tracking-[1px] text-grey-dim">
          Nome
        </label>
        <input id="name" name="name" className={fieldClasses} autoComplete="name" />
        {state.fieldErrors?.name && (
          <span className="text-body-sm text-magenta">{state.fieldErrors.name[0]}</span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-label uppercase tracking-[1px] text-grey-dim">
          Email
        </label>
        <input id="email" name="email" type="email" className={fieldClasses} autoComplete="email" />
        {state.fieldErrors?.email && (
          <span className="text-body-sm text-magenta">{state.fieldErrors.email[0]}</span>
        )}
      </div>

      <div className="grid grid-cols-[1fr_80px] gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="city" className="text-label uppercase tracking-[1px] text-grey-dim">
            Cidade
          </label>
          <input id="city" name="city" className={fieldClasses} autoComplete="address-level2" />
          {state.fieldErrors?.city && (
            <span className="text-body-sm text-magenta">{state.fieldErrors.city[0]}</span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="state" className="text-label uppercase tracking-[1px] text-grey-dim">
            UF
          </label>
          <input id="state" name="state" maxLength={2} className={fieldClasses} autoComplete="address-level1" />
          {state.fieldErrors?.state && (
            <span className="text-body-sm text-magenta">{state.fieldErrors.state[0]}</span>
          )}
        </div>
      </div>

      {state.status === "error" && state.message && (
        <p className="text-body-sm text-magenta">{state.message}</p>
      )}

      <Button type="submit" variant="primary" disabled={pending}>
        {pending ? "Enviando..." : "Reservar"}
      </Button>
    </form>
  );
}
