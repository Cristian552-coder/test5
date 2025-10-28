"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

// Tipos
type Paso = { nombre: string; completado: boolean };
type Cliente = { id: number; nombre: string; progreso: number; pasos: Paso[] };
type Lead = {
  id: number;
  nombre: string;
  precio: number;
  estado: "Nuevo" | "Contactado" | "Reunión" | "Propuesta" | "Ganado" | "Perdido";
  notas: string[];
  documentos: string[];
};

// App
export default function App() {
  const [vista, setVista] = useState<"dashboard" | "clientes" | "leads">("dashboard");

  // Datos demo
  const [clientes, setClientes] = useState<Cliente[]>([
    {
      id: 1,
      nombre: "Grupo Andrés S.A.",
      progreso: 68,
      pasos: [
        { nombre: "Análisis de requisitos", completado: true },
        { nombre: "Implementación", completado: false },
        { nombre: "Entrega", completado: false },
      ],
    },
  ]);

  const [leads, setLeads] = useState<Lead[]>([
    { id: 1, nombre: "Logística Iberia", precio: 2500, estado: "Nuevo", notas: [], documentos: [] },
  ]);

  // Leads helpers
  const estados = ["Nuevo", "Contactado", "Reunión", "Propuesta", "Ganado", "Perdido"] as const;
  const cambiarEstadoLead = (id: number) =>
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, estado: estados[(estados.indexOf(l.estado) + 1) % estados.length] } : l
      )
    );
  const actualizarPrecio = (id: number, p: number) =>
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, precio: p } : l)));
  const agregarNota = (id: number, n: string) =>
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, notas: [...l.notas, n] } : l)));
  const eliminarNota = (id: number, i: number) =>
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, notas: l.notas.filter((_, idx) => idx !== i) } : l))
    );
  const agregarDoc = (id: number, d: string) =>
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, documentos: [...l.documentos, d] } : l)));
  const eliminarDoc = (id: number, i: number) =>
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, documentos: l.documentos.filter((_, idx) => idx !== i) } : l
      )
    );

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-800 text-white p-4 space-y-2">
        <div className="text-xl font-bold mb-4">Lead-Tennders</div>
        <Button variant={vista === "dashboard" ? "secondary" : "ghost"} onClick={() => setVista("dashboard")}>
          Dashboard
        </Button>
        <Button variant={vista === "clientes" ? "secondary" : "ghost"} onClick={() => setVista("clientes")}>
          Clientes
        </Button>
        <Button variant={vista === "leads" ? "secondary" : "ghost"} onClick={() => setVista("leads")}>
          Leads
        </Button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 overflow-y-auto">
        {vista === "dashboard" && (
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-4">Panel General</h2>
            <p className="text-gray-600">Resumen de clientes y leads en curso.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <Card className="p-4">
                <div className="text-sm text-gray-500">Clientes activos</div>
                <div className="text-4xl font-bold text-indigo-600">{clientes.length}</div>
              </Card>
              <Card className="p-4">
                <div className="text-sm text-gray-500">Leads</div>
                <div className="text-4xl font-bold text-green-600">{leads.length}</div>
              </Card>
            </div>
          </Card>
        )}

        {vista === "clientes" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Clientes</h2>
            {clientes.map((c) => (
              <Card key={c.id} className="p-6 mb-4">
                <div className="text-xl font-semibold">{c.nombre}</div>
                <div className="text-gray-500 mb-3">Progreso: {c.progreso}%</div>
                <div className="flex gap-4">
                  {c.pasos.map((p, i) => (
                    <label key={i} className="text-sm flex items-center gap-2">
                      <input type="checkbox" checked={p.completado} readOnly />
                      {p.nombre}
                    </label>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {vista === "leads" && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Leads</h2>
            {leads.map((l) => (
              <Card key={l.id} className="p-6 mb-4">
                <div className="flex items-center justify-between">
                  <input
                    className="text-lg font-semibold bg-transparent outline-none"
                    value={l.nombre}
                    onChange={(e) =>
                      setLeads((prev) => prev.map((x) => (x.id === l.id ? { ...x, nombre: e.target.value } : x)))
                    }
                  />
                  <Button onClick={() => cambiarEstadoLead(l.id)}>{l.estado}</Button>
                </div>

                <div className="mt-3">
                  <span className="text-sm text-gray-600">Precio (€)</span>
                  <input
                    type="number"
                    className="border rounded px-2 py-1 ml-2"
                    value={l.precio}
                    onChange={(e) => actualizarPrecio(l.id, parseFloat(e.target.value || "0"))}
                  />
                </div>

                <div className="mt-4">
                  <div className="font-semibold mb-1">Notas</div>
                  <ul className="mb-2">
                    {l.notas.map((n, i) => (
                      <li key={i} className="flex justify-between text-sm">
                        <span>{n}</span>
                        <button className="text-red-600" onClick={() => eliminarNota(l.id, i)}>
                          Eliminar
                        </button>
                      </li>
                    ))}
                  </ul>
                  <input
                    placeholder="Añade una nota y pulsa Enter"
                    className="border rounded px-2 py-1 w-full"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.currentTarget.value.trim()) {
                        agregarNota(l.id, e.currentTarget.value.trim());
                        e.currentTarget.value = "";
                      }
                    }}
                  />
                </div>

                <div className="mt-4">
                  <div className="font-semibold mb-1">Documentos</div>
                  <ul className="mb-2">
                    {l.documentos.map((d, i) => (
                      <li key={i} className="flex justify-between text-sm">
                        <span>{d}</span>
                        <button className="text-red-600" onClick={() => eliminarDoc(l.id, i)}>
                          Eliminar
                        </button>
                      </li>
                    ))}
                  </ul>
                  <input
                    placeholder="Añade un nombre/enlace y pulsa Enter"
                    className="border rounded px-2 py-1 w-full"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.currentTarget.value.trim()) {
                        agregarDoc(l.id, e.currentTarget.value.trim());
                        e.currentTarget.value = "";
                      }
                    }}
                  />
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
