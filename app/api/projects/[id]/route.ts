import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { uploadImage, deleteImage } from "@/lib/cloudinary";
import Project from "@/models/Project";

function normalizeUrl(url: string): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const formData = await req.formData();
    const existing = await Project.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    let imageUrl = existing.image;
    const imageFile = formData.get("image") as File | null;
    if (imageFile && imageFile.size > 0) {
      if (existing.image) {
        await deleteImage(existing.image).catch(() => {});
      }
      imageUrl = await uploadImage(imageFile);
    }

    const tagsRaw = formData.get("tags") as string | null;
    const title = formData.get("title");
    const description = formData.get("description");
    const category = formData.get("category");
    const liveUrl = formData.get("liveUrl");
    const githubUrl = formData.get("githubUrl");
    const status = formData.get("status");
    const orderRaw = formData.get("order");

    const updated = await Project.findByIdAndUpdate(
      id,
      {
        title: typeof title === "string" && title.length > 0 ? title : existing.title,
        description:
          typeof description === "string" ? description : existing.description,
        category:
          typeof category === "string" && category.length > 0
            ? category
            : existing.category,
        tags: tagsRaw ? JSON.parse(tagsRaw) : existing.tags,
        liveUrl:
          typeof liveUrl === "string"
            ? normalizeUrl(liveUrl)
            : existing.liveUrl,
        githubUrl:
          typeof githubUrl === "string"
            ? normalizeUrl(githubUrl)
            : existing.githubUrl,
        image: imageUrl,
        status:
          typeof status === "string" && status.length > 0
            ? status
            : existing.status,
        order:
          typeof orderRaw === "string" && orderRaw.length > 0
            ? Number(orderRaw)
            : existing.order,
      },
      { new: true }
    );

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;

    const project = await Project.findById(id);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    if (project.image) {
      await deleteImage(project.image).catch(() => {});
    }

    await Project.findByIdAndDelete(id);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/projects error:", error);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
