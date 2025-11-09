export const uploadToCloudinary = async (imageUri: string) => {
  const data = new FormData();
  data.append("file", {
    uri: imageUri,
    type: "image/jpeg",
    name: "upload.jpg",
  } as any);

  data.append("upload_preset", "mobile_upload"); 
  data.append("cloud_name", "dimxrq8bs"); 

  const res = await fetch("https://api.cloudinary.com/v1_1/dimxrq8bs/image/upload", {
    method: "POST",
    body: data,
  });

  const json = await res.json();
  return json.secure_url;
};
