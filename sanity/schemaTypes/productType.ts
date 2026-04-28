import { TrolleyIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const productType = defineType({
  name: "product",
  title: "Productos",
  type: "document",
  icon: TrolleyIcon,
  fields: [
    defineField({
      name: "name",
      title: "Nombre del Producto",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (URL)",
      type: "slug",
      options: {
        source: "name",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "images",
      title: "Imágenes del Producto",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "price",
      title: "Precio (ARS)",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "discount",
      title: "Descuento (%)",
      type: "number",
      validation: (Rule) => Rule.required().min(0).max(100),
      initialValue: 0,
    }),
    defineField({
      name: "categories",
      title: "Categorías",
      type: "array",
      of: [{ type: "reference", to: { type: "category" } }],
    }),
    defineField({
      name: "stock",
      title: "Stock disponible",
      type: "number",
      validation: (Rule) => Rule.min(0),
      initialValue: 0,
    }),
    defineField({
      name: "brand",
      title: "Marca / Origen",
      type: "reference",
      to: { type: "brand" },
    }),
    defineField({
      name: "status",
      title: "Estado del Producto",
      type: "string",
      options: {
        list: [
          { title: "Nuevo Ingreso", value: "new" },
          { title: "Hot / Tendencia", value: "hot" },
          { title: "En Oferta", value: "sale" },
        ],
      },
    }),
    defineField({
      name: "variant",
      title: "Tipo de Artículo",
      type: "string",
      options: {
        list: [
          { title: "Decoración", value: "decoracion" },
          { title: "Cocina", value: "cocina" },
          { title: "Textiles", value: "textiles" },
          { title: "Juguetes", value: "juguetes" },
          { title: "Accesorios", value: "accesorios" },
          { title: "Importados", value: "importados" },
          { title: "Hogar", value: "hogar" },
          { title: "Otros", value: "otros" },
        ],
      },
    }),
    defineField({
      name: "isFeatured",
      title: "Producto Destacado",
      type: "boolean",
      description: "Activar para mostrar en la sección de destacados del inicio",
      initialValue: false,
    }),
    defineField({
      name: "importedFrom",
      title: "Importado desde",
      type: "string",
      description: "País o región de origen del artículo",
      options: {
        list: [
          { title: "China", value: "china" },
          { title: "Brasil", value: "brasil" },
          { title: "Europa", value: "europa" },
          { title: "USA", value: "usa" },
          { title: "Otro", value: "otro" },
        ],
      },
    }),
  ],
  preview: {
    select: {
      title: "name",
      media: "images",
      subtitle: "price",
    },
    prepare(selection) {
      const { title, subtitle, media } = selection;
      const image = media && media[0];
      return {
        title: title,
        subtitle: `$${subtitle?.toLocaleString("es-AR")}`,
        media: image,
      };
    },
  },
});
