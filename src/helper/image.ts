import multer, { StorageEngine } from "multer";
import { Request } from "express";


// Define storage engine
const storage: StorageEngine = multer.diskStorage({
  destination: function (req: Request, file: Express.Multer.File, cb) {
    if (file.fieldname === "image") {
      cb(null, "./Uploads/");
    }else if (file.fieldname === "jobImage") {
      cb(null, "./Uploads/");
    }else if (file.fieldname === "inventoryImage") {
      cb(null, "./Uploads/");
    }else {
      cb(new Error("Invalid field name"), "");
    }
  },
  filename: function (req: Request, file: Express.Multer.File, cb) {
    if (file.fieldname === "image") {
      const filename = file.originalname.split(" ").join("-");
      cb(null, filename);
    }else if (file.fieldname === "jobImage") {
      const filename = file.originalname.split(" ").join("-");
      cb(null, filename);
    }else if (file.fieldname === "inventoryImage") {
      const filename = file.originalname.split(" ").join("-");
      cb(null, filename);
    }else {
      cb(new Error("Invalid field name"), "");
    }
  },
});


const userImage = multer({ storage }).single("image");
const jobImages = multer({ storage }).fields([{ name: "jobImage", maxCount: 25 }])
const inventoryImages = multer({ storage }).fields([{ name: "inventoryImage", maxCount: 15 }])

export { userImage , jobImages , inventoryImages};
