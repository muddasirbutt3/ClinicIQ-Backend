import cloudinary from "../config/cloudinary.config.js";


async function deleteSingle(publicID) {
  try {
    const result = await cloudinary.uploader.destroy(publicID);
    return { data: result, success: true };
  } catch (err) {
    console.log(err);
    return { data: null, success: false };
  }
}
async function deleteMultiple(publicIDs) {
  try {
    const result = await cloudinary.api.delete_resources(publicIDs); // Array []
    return { data: result, success: true };
  } catch (err) {
    console.log(err);
    return { data: null, success: false };
  }
}
export { deleteSingle, deleteMultiple };
