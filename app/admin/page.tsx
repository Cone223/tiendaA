"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Save, X, Package, Tag, DollarSign, Hash, Star, Eye, EyeOff, LogOut, ShieldCheck } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
interface Product {
  id: string;
  name: string;
  price: number;
  discount: number;
  description: string;
  category: string;
  stock: number;
  status: "new" | "hot" | "sale" | "";
  isFeatured: boolean;
  imageUrl: string;
}

const CATEGORIES = ["Decoración", "Cocina", "Textiles", "Juguetes", "Accesorios", "Importados", "Hogar", "Otros"];
const STATUSES = [
  { value: "", label: "Sin estado" },
  { value: "new", label: "Nuevo" },
  { value: "hot", label: "Hot 🔥" },
  { value: "sale", label: "Oferta" },
];

const ADMIN_PASSWORD = "jym2024";

const INITIAL_PRODUCTS: Product[] = [
  { id: "1", name: "Juego de Tazas Importadas (6u)", price: 4500, discount: 10, description: "Set de 6 tazas de cerámica importadas, diseño moderno.", category: "Cocina", stock: 15, status: "new", isFeatured: true, imageUrl: "" },
  { id: "2", name: "Cuadro Decorativo con Marco", price: 3200, discount: 0, description: "Cuadro decorativo con marco de madera, ideal para cualquier ambiente.", category: "Decoración", stock: 8, status: "hot", isFeatured: true, imageUrl: "" },
  { id: "3", name: "Mantel Bordado Importado", price: 2800, discount: 15, description: "Mantel con bordado floral importado, alta calidad.", category: "Textiles", stock: 20, status: "sale", isFeatured: false, imageUrl: "" },
  { id: "4", name: "Set de Especieros (3 piezas)", price: 1900, discount: 0, description: "Especieros de vidrio con tapa hermética, diseño minimalista.", category: "Cocina", stock: 30, status: "", isFeatured: false, imageUrl: "" },
  { id: "5", name: "Portavelas Decorativo", price: 1500, discount: 5, description: "Portavelas metálico importado, ideal para centros de mesa.", category: "Decoración", stock: 12, status: "new", isFeatured: true, imageUrl: "" },
  { id: "6", name: "Juguete Didáctico Armable", price: 2200, discount: 0, description: "Juego didáctico armable para niños de 3 a 8 años, estimula la creatividad.", category: "Juguetes", stock: 10, status: "", isFeatured: false, imageUrl: "" },
];

// ─── Empty product template ──────────────────────────────────────────────────
const emptyProduct = (): Product => ({
  id: Date.now().toString(),
  name: "",
  price: 0,
  discount: 0,
  description: "",
  category: "Decoración",
  stock: 0,
  status: "",
  isFeatured: false,
  imageUrl: "",
});

// ─── Admin Page ──────────────────────────────────────────────────────────────
export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [editing, setEditing] = useState<Product | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("Todas");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setPasswordError("");
    } else {
      setPasswordError("Contraseña incorrecta. Intentá de nuevo.");
    }
  };

  const startEdit = (product: Product) => {
    setEditing({ ...product });
    setIsNew(false);
  };

  const startNew = () => {
    setEditing(emptyProduct());
    setIsNew(true);
  };

  const cancelEdit = () => {
    setEditing(null);
    setIsNew(false);
  };

  const saveProduct = () => {
    if (!editing) return;
    if (!editing.name.trim()) return;
    if (isNew) {
      setProducts([...products, editing]);
    } else {
      setProducts(products.map((p) => (p.id === editing.id ? editing : p)));
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    cancelEdit();
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
    setDeleteConfirm(null);
  };

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "Todas" || p.category === filterCat;
    return matchSearch && matchCat;
  });

  const totalValue = products.reduce((acc, p) => acc + p.price * p.stock, 0);
  const lowStock = products.filter((p) => p.stock <= 5).length;
  const onSale = products.filter((p) => p.status === "sale").length;

  // ── Login Screen ──
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-darkRed/10 rounded-full mb-4">
              <ShieldCheck className="w-8 h-8 text-darkRed" />
            </div>
            <h1 className="text-2xl font-black tracking-widest uppercase text-darkColor">
              J<span className="text-darkRed">&</span>M
            </h1>
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-400 mt-1">Panel Administrador</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña de acceso"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-darkRed"
              >
                {showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {passwordError && (
              <p className="text-darkRed text-sm font-medium">{passwordError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-darkRed text-white py-3 rounded-xl font-bold hover:bg-darkColor transition-colors"
            >
              Ingresar al Panel
            </button>
          </form>
          <p className="text-center text-xs text-gray-400 mt-6">
            Solo acceso autorizado — J&M Importados Bazar
          </p>
        </div>
      </div>
    );
  }

  // ── Admin Dashboard ──
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black tracking-widest uppercase text-darkColor">
              J<span className="text-darkRed">&</span>M — Panel Admin
            </h1>
            <p className="text-xs text-gray-400 font-medium">Gestión de productos del bazar</p>
          </div>
          <button
            onClick={() => setAuthenticated(false)}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-darkRed transition-colors"
          >
            <LogOut className="w-4 h-4" /> Cerrar sesión
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Productos", value: products.length, icon: Package, color: "text-blue-600 bg-blue-50" },
            { label: "Valor de Stock", value: `$${totalValue.toLocaleString("es-AR")}`, icon: DollarSign, color: "text-green-600 bg-green-50" },
            { label: "Stock Bajo (≤5)", value: lowStock, icon: Hash, color: "text-orange-600 bg-orange-50" },
            { label: "En Oferta", value: onSale, icon: Tag, color: "text-darkRed bg-red-50" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-5 shadow-sm border">
              <div className={`inline-flex p-2 rounded-lg mb-3 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-black text-darkColor">{stat.value}</p>
              <p className="text-xs text-gray-500 font-medium mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors text-sm flex-1"
            />
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors text-sm"
            >
              <option value="Todas">Todas las categorías</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <button
            onClick={startNew}
            className="flex items-center gap-2 bg-darkRed text-white px-5 py-2.5 rounded-xl font-bold hover:bg-darkColor transition-colors text-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" /> Agregar Producto
          </button>
        </div>

        {/* Saved notification */}
        {saved && (
          <div className="fixed top-20 right-4 bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg font-semibold text-sm z-50 animate-bounce">
            ✓ Guardado correctamente
          </div>
        )}

        {/* Edit / Add Modal */}
        {editing && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-4">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-lg font-black text-darkColor uppercase tracking-wide">
                  {isNew ? "Agregar Producto" : "Editar Producto"}
                </h2>
                <button onClick={cancelEdit} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Nombre del Producto *</label>
                  <input
                    type="text"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    placeholder="Ej: Juego de tazas importadas (6u)"
                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Descripción</label>
                  <textarea
                    value={editing.description}
                    onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                    placeholder="Descripción del producto..."
                    rows={3}
                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors resize-none"
                  />
                </div>

                {/* Price + Discount */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Precio (ARS) *</label>
                    <input
                      type="number"
                      min={0}
                      value={editing.price}
                      onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Descuento (%)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={editing.discount}
                      onChange={(e) => setEditing({ ...editing, discount: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                    />
                  </div>
                </div>

                {/* Category + Stock */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Categoría</label>
                    <select
                      value={editing.category}
                      onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                    >
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Stock</label>
                    <input
                      type="number"
                      min={0}
                      value={editing.stock}
                      onChange={(e) => setEditing({ ...editing, stock: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                    />
                  </div>
                </div>

                {/* Status + Featured */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Estado</label>
                    <select
                      value={editing.status}
                      onChange={(e) => setEditing({ ...editing, status: e.target.value as Product["status"] })}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                    >
                      {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Destacado</label>
                    <div
                      onClick={() => setEditing({ ...editing, isFeatured: !editing.isFeatured })}
                      className={`flex items-center gap-3 px-4 py-2.5 border-2 rounded-xl cursor-pointer transition-all ${editing.isFeatured ? "border-darkRed bg-red-50" : "border-gray-200"}`}
                    >
                      <Star className={`w-5 h-5 ${editing.isFeatured ? "fill-darkRed text-darkRed" : "text-gray-300"}`} />
                      <span className={`text-sm font-semibold ${editing.isFeatured ? "text-darkRed" : "text-gray-400"}`}>
                        {editing.isFeatured ? "Sí, destacado" : "No destacado"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Image URL */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">URL de Imagen (opcional)</label>
                  <input
                    type="url"
                    value={editing.imageUrl}
                    onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })}
                    placeholder="https://ejemplo.com/imagen.jpg"
                    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-darkRed transition-colors"
                  />
                </div>

                {/* Preview price */}
                {editing.price > 0 && (
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Vista previa de precio</p>
                    <div className="flex items-center gap-3">
                      {editing.discount > 0 && (
                        <span className="text-gray-400 line-through text-sm">${editing.price.toLocaleString("es-AR")}</span>
                      )}
                      <span className="text-xl font-black text-darkRed">
                        ${Math.round(editing.price * (1 - editing.discount / 100)).toLocaleString("es-AR")}
                      </span>
                      {editing.discount > 0 && (
                        <span className="bg-darkRed text-white text-xs font-bold px-2 py-0.5 rounded-full">-{editing.discount}%</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 p-6 border-t">
                <button
                  onClick={cancelEdit}
                  className="flex-1 py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-600 hover:border-gray-400 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={saveProduct}
                  disabled={!editing.name.trim()}
                  className="flex-1 py-3 bg-darkRed text-white rounded-xl font-bold hover:bg-darkColor transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" /> Guardar Producto
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirm */}
        {deleteConfirm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-darkRed" />
              </div>
              <h3 className="text-lg font-bold text-darkColor mb-2">¿Eliminar producto?</h3>
              <p className="text-gray-500 text-sm mb-6">Esta acción no se puede deshacer.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 py-2.5 border-2 border-gray-200 rounded-xl font-bold text-gray-600 hover:border-gray-400 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => deleteProduct(deleteConfirm)}
                  className="flex-1 py-2.5 bg-darkRed text-white rounded-xl font-bold hover:bg-darkColor transition-colors"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="p-5 border-b flex items-center justify-between">
            <h2 className="font-black text-darkColor uppercase tracking-wide text-sm">
              Productos ({filtered.length})
            </h2>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 font-medium">No se encontraron productos</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wide">
                  <tr>
                    <th className="text-left px-5 py-3">Producto</th>
                    <th className="text-left px-5 py-3 hidden md:table-cell">Categoría</th>
                    <th className="text-right px-5 py-3">Precio</th>
                    <th className="text-center px-5 py-3 hidden sm:table-cell">Stock</th>
                    <th className="text-center px-5 py-3 hidden lg:table-cell">Estado</th>
                    <th className="text-center px-5 py-3 hidden lg:table-cell">Destacado</th>
                    <th className="text-center px-5 py-3">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4">
                        <div>
                          <p className="font-semibold text-darkColor text-sm line-clamp-1">{product.name}</p>
                          <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">{product.description}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full font-medium">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="flex flex-col items-end">
                          <span className="font-black text-darkColor text-sm">
                            ${Math.round(product.price * (1 - product.discount / 100)).toLocaleString("es-AR")}
                          </span>
                          {product.discount > 0 && (
                            <span className="text-xs text-gray-400 line-through">${product.price.toLocaleString("es-AR")}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-center hidden sm:table-cell">
                        <span className={`text-sm font-bold ${product.stock <= 5 ? "text-orange-500" : "text-green-600"}`}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center hidden lg:table-cell">
                        {product.status ? (
                          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            product.status === "sale" ? "bg-red-100 text-darkRed" :
                            product.status === "hot" ? "bg-orange-100 text-orange-600" :
                            "bg-blue-100 text-blue-600"
                          }`}>
                            {STATUSES.find(s => s.value === product.status)?.label}
                          </span>
                        ) : (
                          <span className="text-xs text-gray-300">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-center hidden lg:table-cell">
                        {product.isFeatured ? (
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mx-auto" />
                        ) : (
                          <Star className="w-5 h-5 text-gray-200 mx-auto" />
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => startEdit(product)}
                            className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                            title="Editar"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(product.id)}
                            className="p-2 rounded-lg bg-red-50 text-darkRed hover:bg-red-100 transition-colors"
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick tip */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
          <strong>💡 Tip:</strong> Los cambios en este panel son locales (en esta sesión). Para integración completa con la base de datos, conectá con Sanity Studio en <code className="bg-amber-100 px-1 rounded">/studio</code>.
        </div>

      </div>
    </div>
  );
}
