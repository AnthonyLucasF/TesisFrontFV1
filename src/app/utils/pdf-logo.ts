// src/app/utils/pdf-logo.ts
export async function loadBase64Logo(): Promise<string> {
  const response = await fetch('assets/img/logo.png');
  const blob = await response.blob();

  return await new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(blob);
  });
}
