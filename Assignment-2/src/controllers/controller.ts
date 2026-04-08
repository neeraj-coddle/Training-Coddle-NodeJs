import { Request, Response } from "express";
import db from "../config/db.ts";

export const MyName = (req: Request, res: Response) => {
  console.log("My name is Neeraj");
  res.send("Output printed in console");
};

export const AllBooks = (req: Request, res: Response) => {

  const query = "SELECT * FROM books";

  db.query(query, (err: any, result: any) => {

    if (err) {
      console.error("Error fetching data:", err);
      return res.status(500).json({
        success: false,
        message: "Database error"
      });
    }

    res.status(200).json({
      success: true,
      data: result
    });

  });

};