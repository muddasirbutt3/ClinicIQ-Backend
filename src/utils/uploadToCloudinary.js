import cloudinary from "../config/cloudinary.config.js";
import fs from "fs";

async function uploadToCloudinary(localPath) {
  try {
    const result = await cloudinary.uploader.upload(localPath, {
      // upload_preset,
      // public_id,
      // folder,
    });
    fs.unlinkSync(localPath);
    return { data: result, success: true };
  } catch (err) {
    fs.unlinkSync(localPath);
    console.log(err);
    return { data: null, success: false };
  }
}
export default uploadToCloudinary;
