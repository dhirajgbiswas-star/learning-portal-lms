/**
 * File storage adapter.
 * STORAGE_PROVIDER: "local" | "s3" | "firebase"
 */

export interface PresignResult {
  uploadUrl: string;
  publicUrl: string;
  provider: string;
}

export function storageProvider(): string {
  return process.env.STORAGE_PROVIDER || "local";
}

export async function getUploadUrl(
  key: string,
  contentType: string
): Promise<PresignResult> {
  const provider = storageProvider();

  if (provider === "s3") {
    // --- Enable after installing the AWS SDK packages ----------------------
    // const { S3Client, PutObjectCommand } = await import("@aws-sdk/client-s3");
    // const { getSignedUrl } = await import("@aws-sdk/s3-request-presigner");
    // const client = new S3Client({ region: process.env.AWS_REGION });
    // const bucket = process.env.AWS_S3_BUCKET!;
    // const command = new PutObjectCommand({ Bucket: bucket, Key: key, ContentType: contentType });
    // const uploadUrl = await getSignedUrl(client, command, { expiresIn: 900 });
    // const publicUrl = `https://${bucket}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;
    // return { uploadUrl, publicUrl, provider };
    throw new Error(
      "S3 storage selected but @aws-sdk packages are not installed. See src/lib/storage.ts."
    );
  }

  // Local/dev fallback: no real upload, just echo a placeholder path.
  void contentType;
  return {
    uploadUrl: "",
    publicUrl: `/uploads/${key}`,
    provider: "local",
  };
}
