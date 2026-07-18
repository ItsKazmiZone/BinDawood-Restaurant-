import { supabase } from "@/integrations/supabase/client";

// Loosely-typed accessor — generated types may lag behind migrations.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const sb = supabase as any;

/** Compress an image file client-side before upload. Returns a Blob. */
export async function compressImage(file: File, maxDim = 1600, quality = 0.82): Promise<Blob> {
  if (!file.type.startsWith("image/") || file.type === "image/gif" || file.type === "image/svg+xml") {
    return file;
  }
  const dataUrl = await new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result as string);
    r.onerror = rej;
    r.readAsDataURL(file);
  });
  const img = await new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = dataUrl;
  });
  let { width, height } = img;
  if (width > maxDim || height > maxDim) {
    const ratio = Math.min(maxDim / width, maxDim / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return file;
  ctx.drawImage(img, 0, 0, width, height);
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", quality));
  return blob ?? file;
}

/** Upload a file to the media bucket, record it in media_library, return public URL. */
export async function uploadMedia(file: File, folder = "general"): Promise<string> {
  const isImage = file.type.startsWith("image/");
  const body = isImage ? await compressImage(file) : file;
  const ext = isImage ? "jpg" : file.name.split(".").pop() || "bin";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, body, {
    contentType: isImage ? "image/jpeg" : file.type,
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from("media").getPublicUrl(path);
  const url = data.publicUrl;
  await sb.from("media_library").insert({
    url,
    file_name: file.name,
    file_type: file.type,
    file_size: (body as Blob).size,
    folder,
  });
  return url;
}

/** Write an audit log entry for the current user. */
export async function logAction(action: string, module: string, details: Record<string, unknown> = {}) {
  try {
    const { data } = await supabase.auth.getUser();
    if (!data.user) return;
    await sb.from("audit_logs").insert({
      user_id: data.user.id,
      user_email: data.user.email,
      action,
      module,
      details,
    });
  } catch {
    /* non-fatal */
  }
}

/** Convert rows to CSV string. */
export function toCSV(rows: Record<string, unknown>[]): string {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const escape = (v: unknown) => {
    if (v === null || v === undefined) return "";
    const s = typeof v === "object" ? JSON.stringify(v) : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))].join("\n");
}

export function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
