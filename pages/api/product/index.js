import Product from "@/models/product";
import dbConnect from "@/utils/dbconnect";

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  switch (method) {
    case "GET":
      try {
        const products = await Product.find({});
        res.status(200).json({ success: true, data: products });
      } catch (error) {
        console.error("GET /api/product error:", error);
        res.status(400).json({ success: false, message: error.message });
      }
      break;

    case "POST":
      try {
        console.log("REQ BODY:", req.body); 
        const newProduct = await Product.create(req.body);
        res.status(201).json({ success: true, data: newProduct });
      } catch (error) {
        console.error("POST /api/product error:", error);
        res.status(400).json({ success: false, message: error.message });
      }
      break;

    default:
      res.setHeader("Allow", ["GET", "POST"]);
      res.status(405).end(`Method ${method} Not Allowed`);
      break;
  }
}
