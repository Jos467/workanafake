import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const categories = [
    { name: "Desarrollo Web", slug: "desarrollo-web" },
    { name: "Diseño Gráfico", slug: "diseno-grafico" },
    { name: "Apps Móviles", slug: "apps-moviles" },
    { name: "Marketing Digital", slug: "marketing-digital" },
    { name: "Redacción", slug: "redaccion" },
    { name: "Video y Animación", slug: "video-animacion" },
  ];
  for (const cat of categories) {
    await prisma.category.upsert({ where: { slug: cat.slug }, update: {}, create: cat });
  }
  console.log("Categorías creadas ✅");
}
main().finally(() => prisma.$disconnect());