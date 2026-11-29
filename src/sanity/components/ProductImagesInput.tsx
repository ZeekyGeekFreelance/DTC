import { Button, Card, Text } from "@sanity/ui";
import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { insert, setIfMissing, useClient, type ArrayOfObjectsInputProps } from "sanity";

type UploadStatus = "pending" | "uploading" | "completed" | "failed";

type UploadItem = {
  id: string;
  name: string;
  status: UploadStatus;
  error: string;
};

function createArrayKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 24);
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

function getProgressValue(status: UploadStatus): number {
  if (status === "completed" || status === "failed") return 100;
  if (status === "uploading") return 65;
  return 0;
}

function getStatusLabel(status: UploadStatus): string {
  if (status === "completed") return "Completed";
  if (status === "uploading") return "Uploading...";
  if (status === "failed") return "Failed";
  return "Pending";
}

function getStatusColors(status: UploadStatus) {
  if (status === "completed") {
    return { text: "#0f5132", background: "#d1e7dd", border: "#a3cfbb", bar: "#198754" };
  }
  if (status === "failed") {
    return { text: "#842029", background: "#f8d7da", border: "#f1aeb5", bar: "#dc3545" };
  }
  if (status === "uploading") {
    return { text: "#084298", background: "#cfe2ff", border: "#9ec5fe", bar: "#0d6efd" };
  }
  return { text: "#3c3f44", background: "#eef1f4", border: "#d5dbe1", bar: "#8d99a6" };
}

export function ProductImagesInput(props: ArrayOfObjectsInputProps) {
  const { onChange, readOnly, renderDefault } = props;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const client = useClient({ apiVersion: "2025-01-01" });

  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [errorText, setErrorText] = useState("");
  const [uploadItems, setUploadItems] = useState<UploadItem[]>([]);

  const processFiles = async (selectedFiles: File[]) => {
    if (selectedFiles.length === 0 || readOnly || isUploading) return;

    const imageFiles = selectedFiles.filter((file) => file.type.startsWith("image/"));
    if (imageFiles.length === 0) {
      setErrorText("No image files were selected.");
      return;
    }

    const nextUploadItems: UploadItem[] = imageFiles.map((file) => ({
      id: createArrayKey(),
      name: file.name,
      status: "pending",
      error: "",
    }));

    setUploadItems(nextUploadItems);
    setIsUploading(true);
    setErrorText("");
    setStatusText(`Uploading ${imageFiles.length} image(s)...`);

    try {
      const galleryItems: Array<{
        _type: "image";
        _key: string;
        asset: { _type: "reference"; _ref: string };
      }> = [];

      for (let index = 0; index < imageFiles.length; index += 1) {
        const file = imageFiles[index];
        const uploadId = nextUploadItems[index].id;

        setUploadItems((current) =>
          current.map((item) =>
            item.id === uploadId ? { ...item, status: "uploading", error: "" } : item,
          ),
        );

        try {
          const uploadedAsset = await client.assets.upload("image", file, {
            filename: file.name,
          });

          galleryItems.push({
            _type: "image",
            _key: createArrayKey(),
            asset: {
              _type: "reference",
              _ref: uploadedAsset._id,
            },
          });

          setUploadItems((current) =>
            current.map((item) =>
              item.id === uploadId ? { ...item, status: "completed" } : item,
            ),
          );
        } catch (uploadError) {
          const message = uploadError instanceof Error ? uploadError.message : "Upload failed.";
          setUploadItems((current) =>
            current.map((item) =>
              item.id === uploadId ? { ...item, status: "failed", error: message } : item,
            ),
          );
        }
      }

      if (galleryItems.length > 0) {
        onChange([setIfMissing([]), insert(galleryItems, "after", [-1])]);
      }

      const failedCount = imageFiles.length - galleryItems.length;
      setStatusText(
        failedCount > 0
          ? `Added ${galleryItems.length} image(s). ${failedCount} failed.`
          : `Added ${galleryItems.length} image(s) to product gallery.`,
      );
    } catch (error) {
      setErrorText(error instanceof Error ? error.message : "Failed to upload one or more images.");
      setStatusText("");
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    event.target.value = "";
    await processFiles(selectedFiles);
  };

  const handleDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(event.dataTransfer.files || []);
    await processFiles(droppedFiles);
  };

  const completedCount = uploadItems.filter((item) => item.status === "completed").length;
  const failedCount = uploadItems.filter((item) => item.status === "failed").length;
  const resolvedCount = completedCount + failedCount;
  const uploadingCount = uploadItems.filter((item) => item.status === "uploading").length;
  const overallProgress = uploadItems.length > 0 ? Math.round((resolvedCount / uploadItems.length) * 100) : 0;

  return (
    <div style={{ display: "grid", gap: "12px" }}>
      {renderDefault(props)}

      <Card
        padding={3}
        radius={2}
        border
        tone={isDragging ? "primary" : "default"}
        onDragOver={(e: DragEvent<HTMLDivElement>) => {
          e.preventDefault();
          if (!readOnly && !isUploading) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <div style={{ display: "grid", gap: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
            <Text size={1} weight="semibold">Bulk Upload</Text>
            <Button
              text={isUploading ? "Uploading..." : "Upload multiple images"}
              tone="primary"
              disabled={readOnly || isUploading}
              onClick={() => fileInputRef.current?.click()}
            />
          </div>

          <Text size={1} muted>
            Select or drag-and-drop multiple files in one go. They will be appended to the product images list.
          </Text>

          {statusText && <Text size={1}>{statusText}</Text>}
          {errorText && <Text size={1} style={{ color: "#dc3545" }}>{errorText}</Text>}

          {uploadItems.length > 0 && (
            <div style={{ display: "grid", gap: "10px" }}>
              <div
                style={{
                  display: "grid",
                  gap: "8px",
                  padding: "10px",
                  borderRadius: "8px",
                  background: "rgba(128, 128, 128, 0.08)",
                  border: "1px solid rgba(128, 128, 128, 0.16)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <Text size={1} weight="semibold">Upload Progress</Text>
                  <Text size={1}>
                    {resolvedCount} / {uploadItems.length} done
                  </Text>
                </div>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <Text size={1} muted>Completed: {completedCount}</Text>
                  <Text size={1} muted>Uploading: {uploadingCount}</Text>
                  <Text size={1} muted>Failed: {failedCount}</Text>
                </div>
                <div style={{ height: "10px", borderRadius: "999px", background: "rgba(17, 24, 39, 0.2)", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${overallProgress}%`,
                      height: "100%",
                      borderRadius: "999px",
                      background: "#2563eb",
                      transition: "width 0.25s ease",
                    }}
                  />
                </div>
                <Text size={1} muted>{overallProgress}% overall</Text>
              </div>

              <div style={{ display: "grid", gap: "8px", maxHeight: "280px", overflowY: "auto", paddingRight: "4px" }}>
                {uploadItems.map((item) => {
                  const progress = getProgressValue(item.status);
                  const label = getStatusLabel(item.status);
                  const colors = getStatusColors(item.status);

                  return (
                    <div
                      key={item.id}
                      style={{
                        display: "grid",
                        gap: "6px",
                        padding: "8px",
                        borderRadius: "8px",
                        border: "1px solid rgba(128, 128, 128, 0.2)",
                        background: "rgba(128, 128, 128, 0.04)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px", flexWrap: "wrap" }}>
                        <Text
                          size={1}
                          style={{
                            flex: "1 1 220px",
                            minWidth: 0,
                            overflowWrap: "anywhere",
                            wordBreak: "break-word",
                          }}
                          title={item.name}
                        >
                          {item.name}
                        </Text>
                        <span
                          style={{
                            padding: "2px 8px",
                            borderRadius: "999px",
                            border: `1px solid ${colors.border}`,
                            background: colors.background,
                            color: colors.text,
                            fontSize: "11px",
                            fontWeight: 700,
                            lineHeight: 1.2,
                            flexShrink: 0,
                            marginLeft: "auto",
                          }}
                        >
                          {label}
                        </span>
                      </div>
                      <div style={{ height: "8px", borderRadius: "999px", background: "rgba(17, 24, 39, 0.16)", overflow: "hidden" }}>
                        <div
                          style={{
                            width: `${progress}%`,
                            height: "100%",
                            borderRadius: "999px",
                            background: colors.bar,
                            transition: "width 0.25s ease",
                          }}
                        />
                      </div>
                      {item.error && (
                        <Text size={1} style={item.status === "failed" ? { color: "#dc3545" } : undefined}>
                          {item.error}
                        </Text>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelection}
          style={{ display: "none" }}
          disabled={readOnly || isUploading}
        />
      </Card>
    </div>
  );
}
