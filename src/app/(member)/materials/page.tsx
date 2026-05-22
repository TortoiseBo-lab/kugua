import { prisma } from "@/lib/prisma";
import MaterialCard from "@/components/materials/material-card";

export default async function MaterialsPage() {
  const materials = await prisma.material.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="kugua-container kugua-section">
      <h1 className="text-2xl font-bold mb-8">资料</h1>
      {materials.length === 0 ? (
        <p className="text-muted-foreground">暂无资料</p>
      ) : (
        <div className="space-y-4">
          {materials.map((material) => (
            <MaterialCard key={material.id} {...material} />
          ))}
        </div>
      )}
    </div>
  );
}
