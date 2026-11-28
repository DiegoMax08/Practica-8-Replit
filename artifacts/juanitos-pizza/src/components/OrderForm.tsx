import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface OrderFormData {
  nombre: string;
  telefono: string;
  especialidad: string;
  tamano: string;
  entrega: "domicilio" | "sucursal";
  direccion: string;
  notas: string;
}

interface OrderFormProps {
  whatsappPhone?: string; 
}

export function OrderForm({ whatsappPhone = "523340406696" }: OrderFormProps) {
  const [formData, setFormData] = useState<OrderFormData>({
    nombre: "",
    telefono: "",
    especialidad: "Pepperoni Clásica",
    tamano: "Grande (8 rebanadas)",
    entrega: "domicilio",
    direccion: "",
    notas: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof OrderFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderFolio, setOrderFolio] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof OrderFormData, string>> = {};

    if (!formData.nombre.trim() || formData.nombre.trim().length < 3) {
      newErrors.nombre = "Ingresa tu nombre completo (mínimo 3 caracteres).";
    }
    if (!/^\d{10}$/.test(formData.telefono.replace(/\s+/g, ""))) {
      newErrors.telefono = "Ingresa un número válido a 10 dígitos.";
    }
    if (formData.entrega === "domicilio" && !formData.direccion.trim()) {
      newErrors.direccion = "La dirección es obligatoria para envío a domicilio.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 700));

      const generatedFolio = `JP-${Math.floor(1000 + Math.random() * 9000)}`;
      setOrderFolio(generatedFolio);
    } catch (error) {
      console.error(error);
      alert("Hubo un problema al registrar tu pedido. Intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildWhatsAppUrl = () => {
    const text = [
      `Hola Juanito's Pizza, hice el pedido *${orderFolio}*:`,
      `• *Cliente:* ${formData.nombre}`,
      `• *Tel:* ${formData.telefono}`,
      `• *Pizza:* ${formData.especialidad} (${formData.tamano})`,
      `• *Entrega:* ${formData.entrega === "domicilio" ? `Domicilio - ${formData.direccion}` : "Recoger en sucursal"}`,
      formData.notas ? `• *Notas:* ${formData.notas}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(text)}`;
  };

  if (orderFolio) {
    return (
      <Card className="max-w-xl mx-auto border-green-600/30 shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-green-700">¡Pedido registrado! ({orderFolio})</CardTitle>
          <CardDescription>
            Gracias, <strong>{formData.nombre}</strong>. Recibimos los detalles de tu orden.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-muted p-4 text-sm space-y-1">
            <p><strong>Pizza:</strong> {formData.especialidad} — {formData.tamano}</p>
            <p><strong>Modalidad:</strong> {formData.entrega === "domicilio" ? formData.direccion : "Recoger en sucursal"}</p>
            <p><strong>Teléfono de contacto:</strong> {formData.telefono}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild className="flex-1 bg-green-600 hover:bg-green-700 text-white">
              <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                Confirmar por WhatsApp
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setOrderFolio(null);
                setFormData({ ...formData, notas: "" });
              }}
            >
              Hacer otro pedido
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl">Haz tu pedido en línea</CardTitle>
        <CardDescription>
          Completa tus datos para preparar tu orden al momento.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="nombre">Nombre completo *</Label>
              <Input
                id="nombre"
                placeholder="Ej. Carlos Mendoza"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              />
              {errors.nombre && <p className="text-xs text-red-600">{errors.nombre}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="telefono">Teléfono (10 dígitos) *</Label>
              <Input
                id="telefono"
                type="tel"
                placeholder="3312345678"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
              />
              {errors.telefono && <p className="text-xs text-red-600">{errors.telefono}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="especialidad">Especialidad</Label>
              <select
                id="especialidad"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={formData.especialidad}
                onChange={(e) => setFormData({ ...formData, especialidad: e.target.value })}
              >
                <option value="Pepperoni Clásica">Pepperoni Clásica</option>
                <option value="Hawaiana Especial">Hawaiana Especial</option>
                <option value="Mexicana">Mexicana</option>
                <option value="Cuatro Quesos">Cuatro Quesos</option>
                <option value="Carnes Frías">Carnes Frías</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="tamano">Tamaño</Label>
              <select
                id="tamano"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={formData.tamano}
                onChange={(e) => setFormData({ ...formData, tamano: e.target.value })}
              >
                <option value="Mediana (6 rebanadas)">Mediana (6 rebanadas)</option>
                <option value="Grande (8 rebanadas)">Grande (8 rebanadas)</option>
                <option value="Familiar (12 rebanadas)">Familiar (12 rebanadas)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tipo de entrega</Label>
            <div className="flex gap-4 pt-1">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="entrega"
                  checked={formData.entrega === "domicilio"}
                  onChange={() => setFormData({ ...formData, entrega: "domicilio" })}
                />
                Envío a domicilio
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="radio"
                  name="entrega"
                  checked={formData.entrega === "sucursal"}
                  onChange={() => setFormData({ ...formData, entrega: "sucursal" })}
                />
                Recoger en sucursal
              </label>
            </div>
          </div>

          {formData.entrega === "domicilio" && (
            <div className="space-y-1.5">
              <Label htmlFor="direccion">Dirección de entrega *</Label>
              <Input
                id="direccion"
                placeholder="Calle, número, colonia y referencias"
                value={formData.direccion}
                onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
              />
              {errors.direccion && <p className="text-xs text-red-600">{errors.direccion}</p>}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="notas">Instrucciones adicionales (opcional)</Label>
            <Textarea
              id="notas"
              rows={3}
              placeholder="Ej. Sin cebolla, orilla rellena de queso, timbre descompuesto..."
              value={formData.notas}
              onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Procesando pedido..." : "Confirmar pedido"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}