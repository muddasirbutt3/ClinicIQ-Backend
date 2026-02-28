import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/temp");
  },
  filename: (req, file, cb) => {
    const prefix = Date.now();
    const filename = `${prefix}-${file.originalname.replace(" ", "")}`;
    cb(null, filename);
  },
});

const upload = multer({ storage });

export default upload;
